// Injected on demand into the claude.ai tab by background.js.
//
// Why a content script? Requests made from here are same-origin with claude.ai,
// so the user's existing session cookies (and Cloudflare clearance) are used
// exactly as the web app uses them. No cookies are ever read or copied out.
//
// NOTE: These are Claude's *internal, undocumented* web endpoints. They can
// change without notice; every path lives in ENDPOINTS so fixes stay local.

(() => {
  if (window.__claudeProjectSyncLoaded) return;
  window.__claudeProjectSyncLoaded = true;

  const PORT_NAME = 'claude-project-sync';
  const ROOT_PARENT_UUID = '00000000-0000-4000-8000-000000000000';
  const CONCURRENCY = 3;
  const MAX_RETRIES = 4;

  const ENDPOINTS = {
    organizations: () => '/api/organizations',
    project: (org, pid) => `/api/organizations/${org}/projects/${pid}`,
    projectConversations: (org, pid) => `/api/organizations/${org}/projects/${pid}/conversations`,
    allConversations: (org) => `/api/organizations/${org}/chat_conversations`,
    conversation: (org, cid) =>
      `/api/organizations/${org}/chat_conversations/${cid}` +
      '?tree=True&rendering_mode=messages&render_all_tools=true',
  };

  chrome.runtime.onConnect.addListener((port) => {
    if (port.name !== PORT_NAME) return;

    let disconnected = false;
    port.onDisconnect.addListener(() => { disconnected = true; });
    const post = (msg) => {
      if (disconnected) return;
      try { port.postMessage(msg); } catch { disconnected = true; }
    };

    port.onMessage.addListener(async (msg) => {
      if (msg?.type !== 'COLLECT') return;
      try {
        const data = await collectProject(msg.projectId, {
          progress: (text) => post({ type: 'progress', text }),
          isCancelled: () => disconnected,
        });
        post({ type: 'result', data });
      } catch (err) {
        post({ type: 'error', message: err?.message || String(err) });
      }
    });
  });

  // ---------------------------------------------------------------------------

  async function collectProject(projectId, { progress, isCancelled }) {
    progress('Locating project in your Claude organizations…');
    const { orgId, project } = await resolveOrgAndProject(projectId);

    progress(`Listing chats in “${project.name || 'project'}”…`);
    const summaries = await listProjectConversations(orgId, projectId);
    summaries.sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)));

    let done = 0;
    const chats = await mapWithConcurrency(summaries, CONCURRENCY, async (summary) => {
      if (isCancelled()) throw new Error('Sync cancelled.');
      const chat = {
        uuid: summary.uuid,
        name: summary.name,
        created_at: summary.created_at,
        updated_at: summary.updated_at,
        messages: [],
      };
      try {
        const convo = await apiGet(ENDPOINTS.conversation(orgId, summary.uuid));
        chat.name = convo.name || chat.name;
        chat.messages = extractActiveBranch(convo).map(normalizeMessage);
      } catch (err) {
        // One broken chat should not sink the whole export.
        chat.error = err.message;
      }
      done += 1;
      progress(`Fetched ${done} of ${summaries.length} chats…`);
      return chat;
    });

    return {
      project: {
        uuid: projectId,
        name: project.name,
        description: project.description,
        prompt_template: project.prompt_template,
      },
      chats,
      syncedAt: new Date().toISOString(),
    };
  }

  async function resolveOrgAndProject(projectId) {
    const candidates = [];
    const cookieOrg = readCookie('lastActiveOrg');
    if (cookieOrg) candidates.push(cookieOrg);

    try {
      const orgs = asArray(await apiGet(ENDPOINTS.organizations()));
      for (const org of orgs) {
        if (org?.uuid && !candidates.includes(org.uuid)) candidates.push(org.uuid);
      }
    } catch (err) {
      if (!candidates.length) throw err;
    }

    for (const orgId of candidates) {
      try {
        const project = await apiGet(ENDPOINTS.project(orgId, projectId));
        return { orgId, project };
      } catch (err) {
        if (err.status === 403 || err.status === 404) continue;
        throw err;
      }
    }
    throw new Error('This project was not found in any Claude organization you belong to.');
  }

  async function listProjectConversations(orgId, projectId) {
    try {
      return asArray(await apiGet(ENDPOINTS.projectConversations(orgId, projectId)));
    } catch (err) {
      if (err.status !== 404) throw err;
    }
    // Fallback: list every conversation and filter by project.
    const all = asArray(await apiGet(ENDPOINTS.allConversations(orgId)));
    return all.filter((c) => (c.project_uuid ?? c.project?.uuid) === projectId);
  }

  // With tree=True the API returns every edit/retry branch. Walk back from the
  // current leaf so the export matches what the user actually sees.
  function extractActiveBranch(convo) {
    const messages = Array.isArray(convo.chat_messages) ? convo.chat_messages : [];
    const byId = new Map(messages.map((m) => [m.uuid, m]));
    const leaf = byId.get(convo.current_leaf_message_uuid);

    if (leaf) {
      const branch = [];
      const seen = new Set();
      for (let m = leaf; m && !seen.has(m.uuid); m = byId.get(m.parent_message_uuid)) {
        seen.add(m.uuid);
        branch.push(m);
        if (m.parent_message_uuid === ROOT_PARENT_UUID) break;
      }
      return branch.reverse();
    }
    return [...messages].sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  }

  function normalizeMessage(m) {
    let text = '';
    if (Array.isArray(m.content) && m.content.length) {
      const parts = [];
      for (const block of m.content) {
        if (block?.type === 'text' && block.text) parts.push(block.text);
        else if (block?.type === 'tool_use' && block.name) parts.push(`> *Used tool: ${block.name}*`);
        // thinking / tool_result blocks are intentionally omitted.
      }
      text = parts.join('\n\n');
    } else {
      text = m.text || '';
    }

    const attachments = [
      ...(m.attachments || []),
      ...(m.files || []),
      ...(m.files_v2 || []),
    ]
      .map((a) => a?.file_name)
      .filter(Boolean);

    return {
      role: m.sender === 'human' ? 'user' : 'assistant',
      text,
      attachments: [...new Set(attachments)],
      created_at: m.created_at,
    };
  }

  // ---------------------------------------------------------------------------

  async function apiGet(path, attempt = 0) {
    const res = await fetch(location.origin + path, {
      credentials: 'include',
      headers: { Accept: 'application/json' },
    });

    if ((res.status === 429 || res.status >= 500) && attempt < MAX_RETRIES) {
      const retryAfter = Number(res.headers.get('retry-after'));
      await sleep(retryAfter > 0 ? retryAfter * 1000 : 1000 * 2 ** attempt);
      return apiGet(path, attempt + 1);
    }
    if (res.status === 401) {
      const err = new Error('You are not logged in to claude.ai in this tab.');
      err.status = 401;
      throw err;
    }
    if (!res.ok) {
      const err = new Error(`Claude API returned ${res.status} for ${path.split('?')[0]}`);
      err.status = res.status;
      throw err;
    }
    return res.json();
  }

  async function mapWithConcurrency(items, limit, fn) {
    const results = new Array(items.length);
    let next = 0;
    const worker = async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await fn(items[i], i);
      }
    };
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
    return results;
  }

  function asArray(value) {
    if (Array.isArray(value)) return value;
    return value?.data ?? value?.conversations ?? value?.results ?? [];
  }

  function readCookie(name) {
    const hit = document.cookie.split('; ').find((c) => c.startsWith(name + '='));
    return hit ? decodeURIComponent(hit.slice(name.length + 1)) : null;
  }

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }
})();
