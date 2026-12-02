// Popup UI: detects the Claude project in the active tab, starts a sync in the
// background service worker, and mirrors the sync status stored in
// chrome.storage.local (so closing/reopening the popup never loses progress).

const PROJECT_URL_RE =
  /^https:\/\/claude\.ai\/project\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;
const STATE_KEY = 'syncState';
const STALE_AFTER_MS = 3 * 60 * 1000; // a "running" state older than this was interrupted

const els = {
  project: document.getElementById('project'),
  button: document.getElementById('syncBtn'),
  status: document.getElementById('status'),
  spinner: document.getElementById('spinner'),
  statusText: document.getElementById('statusText'),
  docLink: document.getElementById('docLink'),
};

let activeTab = null;
let projectId = null;

init();

async function init() {
  [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const match = activeTab?.url?.match(PROJECT_URL_RE);

  if (match) {
    projectId = match[1].toLowerCase();
    els.project.innerHTML = '';
    els.project.append('Project: ');
    const code = document.createElement('code');
    code.textContent = projectId;
    els.project.append(code);
  } else {
    els.project.textContent =
      'Open a Claude project page (claude.ai/project/…) in this tab, then click the extension again.';
  }

  const { [STATE_KEY]: state } = await chrome.storage.local.get(STATE_KEY);
  render(state);

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes[STATE_KEY]) render(changes[STATE_KEY].newValue);
  });

  els.button.addEventListener('click', startSync);
  els.docLink.addEventListener('click', (e) => {
    e.preventDefault();
    chrome.tabs.create({ url: els.docLink.href });
  });
}

async function startSync() {
  if (!projectId || !activeTab) return;
  els.button.disabled = true;
  render({ status: 'running', projectId, message: 'Starting…', updatedAt: Date.now() });

  try {
    const res = await chrome.runtime.sendMessage({
      type: 'START_SYNC',
      tabId: activeTab.id,
      projectId,
    });
    if (!res?.ok) throw new Error(res?.error || 'Could not start sync.');
  } catch (err) {
    render({ status: 'error', projectId, message: err.message, updatedAt: Date.now() });
  }
}

function render(state) {
  const isRunning =
    state?.status === 'running' && Date.now() - (state.updatedAt || 0) < STALE_AFTER_MS;
  const forThisProject = state && state.projectId === projectId;

  els.button.disabled = !projectId || isRunning;
  els.button.textContent = isRunning ? 'Syncing…' : 'Sync Project to Google Docs';

  if (!state) {
    els.status.hidden = true;
    els.docLink.hidden = true;
    return;
  }

  els.status.hidden = false;
  els.status.className = isRunning ? '' : state.status === 'running' ? 'error' : state.status;
  els.spinner.hidden = !isRunning;

  let text = state.message || '';
  if (state.status === 'running' && !isRunning) text = 'The previous sync was interrupted. Try again.';
  if (!forThisProject && state.projectId) text += ` (project ${state.projectId.slice(0, 8)}…)`;
  els.statusText.textContent = text;

  const showLink = state.status === 'success' && state.docUrl;
  els.docLink.hidden = !showLink;
  if (showLink) els.docLink.href = state.docUrl;
}
