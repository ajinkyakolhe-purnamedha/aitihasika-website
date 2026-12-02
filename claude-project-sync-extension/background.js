// Service worker: orchestrates a sync.
//   1. Google OAuth via chrome.identity (up front, so consent happens first).
//   2. Injects content.js into the claude.ai tab and collects project data.
//   3. Compiles Markdown, converts it to Docs text + formatting requests.
//   4. Finds or creates "Claude_Project_Sync_<projectId>" and overwrites it.
// Progress is written to chrome.storage.local so the popup can be closed and
// reopened at any time.

import { compileProjectMarkdown, markdownToDocs, resetFormattingRequests } from './markdown.js';

const STATE_KEY = 'syncState';
const PORT_NAME = 'claude-project-sync';
const DOC_PREFIX = 'Claude_Project_Sync_';
const DOCS_API = 'https://docs.googleapis.com/v1';
const DRIVE_API = 'https://www.googleapis.com/drive/v3';
const MAX_DOC_CHARS = 1_000_000; // Google Docs hard limit is ~1.02M characters
const STYLE_BATCH_SIZE = 400;
const PROJECT_ID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

let activeRun = null;

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type !== 'START_SYNC') return;
  if (activeRun) {
    sendResponse({ ok: false, error: 'A sync is already running.' });
    return;
  }
  activeRun = runSync(msg.tabId, msg.projectId).finally(() => { activeRun = null; });
  sendResponse({ ok: true });
});

// ---------------------------------------------------------------------------
// Orchestration
// ---------------------------------------------------------------------------

async function runSync(tabId, projectId) {
  const report = (message) => setState({ status: 'running', projectId, message });

  try {
    if (!PROJECT_ID_RE.test(projectId || '')) throw new Error('Invalid Claude project ID.');

    await report('Signing in to Google…');
    await getAuthToken({ interactive: true });

    const data = await collectFromClaudeTab(tabId, projectId, report);

    await report('Compiling Markdown…');
    const markdown = compileProjectMarkdown(data);
    const { text, requests } = markdownToDocs(markdown);
    if (text.length > MAX_DOC_CHARS) {
      throw new Error(
        `This project is too large for one Google Doc (${text.length.toLocaleString()} characters; limit ~1M).`,
      );
    }

    const title = DOC_PREFIX + projectId;
    await report('Searching Google Drive…');
    let docId = await findDocByName(title);
    if (!docId) {
      await report('Creating Google Doc…');
      docId = await createDoc(title);
    }

    await overwriteDoc(docId, text, requests, report);

    const n = data.chats.length;
    const failed = data.chats.filter((c) => c.error).length;
    await setState({
      status: 'success',
      projectId,
      docUrl: `https://docs.google.com/document/d/${docId}/edit`,
      message:
        `Synced ${n} chat${n === 1 ? '' : 's'} to Google Docs.` +
        (failed ? ` ${failed} chat${failed === 1 ? '' : 's'} could not be fetched (noted in the doc).` : ''),
    });
  } catch (err) {
    console.error('[Claude Project Sync]', err);
    await setState({ status: 'error', projectId, message: err?.message || String(err) });
  }
}

function setState(state) {
  return chrome.storage.local.set({ [STATE_KEY]: { ...state, updatedAt: Date.now() } });
}

// ---------------------------------------------------------------------------
// Claude (via content script)
// ---------------------------------------------------------------------------

async function collectFromClaudeTab(tabId, projectId, report) {
  const tab = await chrome.tabs.get(tabId).catch(() => null);
  if (!tab?.url?.startsWith('https://claude.ai/')) {
    throw new Error('The claude.ai tab was closed or navigated away.');
  }

  await report('Connecting to claude.ai…');
  await chrome.scripting.executeScript({ target: { tabId }, files: ['content.js'] });

  return new Promise((resolve, reject) => {
    const port = chrome.tabs.connect(tabId, { name: PORT_NAME });
    let settled = false;
    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      try { port.disconnect(); } catch { /* already closed */ }
      fn(value);
    };

    port.onMessage.addListener((msg) => {
      if (msg?.type === 'progress') report(msg.text);
      else if (msg?.type === 'result') finish(resolve, msg.data);
      else if (msg?.type === 'error') finish(reject, new Error(msg.message));
    });
    port.onDisconnect.addListener(() =>
      finish(reject, new Error('Lost connection to the claude.ai tab (was it closed or reloaded?).')),
    );
    port.postMessage({ type: 'COLLECT', projectId });
  });
}

// ---------------------------------------------------------------------------
// Google auth + fetch helper
// ---------------------------------------------------------------------------

async function getAuthToken({ interactive }) {
  const result = await chrome.identity.getAuthToken({ interactive });
  const token = typeof result === 'string' ? result : result?.token;
  if (!token) throw new Error('Google sign-in was cancelled or failed.');
  return token;
}

/**
 * Authenticated JSON fetch against Google APIs.
 * - 401: drops the cached token and retries once with a fresh one.
 * - 429/5xx: exponential backoff (only when `retry` is true; non-idempotent
 *   writes pass retry:false and are retried at a higher level instead).
 */
async function googleFetch(url, { method = 'GET', body, retry = true } = {}, attempt = 0, authRetried = false) {
  const token = await getAuthToken({ interactive: false }).catch(() => getAuthToken({ interactive: true }));
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401 && !authRetried) {
    await chrome.identity.removeCachedAuthToken({ token });
    return googleFetch(url, { method, body, retry }, attempt, true);
  }
  if (retry && (res.status === 429 || res.status >= 500) && attempt < 4) {
    await sleep(1000 * 2 ** attempt + Math.random() * 250);
    return googleFetch(url, { method, body, retry }, attempt + 1, authRetried);
  }
  if (!res.ok) {
    let detail = '';
    try { detail = (await res.json())?.error?.message || ''; } catch { /* non-JSON */ }
    const err = new Error(`Google API ${res.status}: ${detail || res.statusText}`);
    err.status = res.status;
    throw err;
  }
  return res.status === 204 ? null : res.json();
}

// ---------------------------------------------------------------------------
// Drive + Docs
// ---------------------------------------------------------------------------

async function findDocByName(name) {
  const escaped = name.replace(/['\\]/g, '\\$&');
  const params = new URLSearchParams({
    q: `name = '${escaped}' and mimeType = 'application/vnd.google-apps.document' and trashed = false`,
    fields: 'files(id,name,modifiedTime)',
    orderBy: 'modifiedTime desc',
    pageSize: '10',
    spaces: 'drive',
  });
  const res = await googleFetch(`${DRIVE_API}/files?${params}`);
  return res?.files?.[0]?.id ?? null;
}

async function createDoc(title) {
  const doc = await googleFetch(`${DOCS_API}/documents`, { method: 'POST', body: { title }, retry: false });
  return doc.documentId;
}

function batchUpdate(docId, requests, opts = {}) {
  return googleFetch(`${DOCS_API}/documents/${docId}:batchUpdate`, {
    method: 'POST',
    body: { requests },
    ...opts,
  });
}

/**
 * Step 1 (atomic): delete all existing body text, insert the new text, and
 * reset any formatting the new text inherited.
 * Step 2: apply formatting in chunks (idempotent, so safe to retry).
 */
async function overwriteDoc(docId, text, styleRequests, report) {
  await report('Replacing document contents…');

  for (let attempt = 0; ; attempt++) {
    try {
      // Re-read the end index on every attempt so a retry never deletes the
      // wrong range if a previous attempt actually committed.
      const doc = await googleFetch(`${DOCS_API}/documents/${docId}?fields=body.content(endIndex)`);
      const content = doc?.body?.content ?? [];
      const endIndex = content.length ? content[content.length - 1].endIndex : 1;

      const requests = [];
      // The final newline of the body can never be deleted, hence endIndex - 1.
      if (endIndex > 2) requests.push({ deleteContentRange: { range: { startIndex: 1, endIndex: endIndex - 1 } } });
      requests.push({ insertText: { location: { index: 1 }, text } });
      requests.push(...resetFormattingRequests(text.length));

      await batchUpdate(docId, requests, { retry: false });
      break;
    } catch (err) {
      const transient = err.status === 429 || err.status >= 500;
      if (!transient || attempt >= 2) throw err;
      await sleep(1500 * 2 ** attempt);
    }
  }

  const total = Math.ceil(styleRequests.length / STYLE_BATCH_SIZE);
  for (let i = 0; i < total; i++) {
    await report(`Formatting document… (${i + 1}/${total})`);
    await batchUpdate(docId, styleRequests.slice(i * STYLE_BATCH_SIZE, (i + 1) * STYLE_BATCH_SIZE));
  }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
