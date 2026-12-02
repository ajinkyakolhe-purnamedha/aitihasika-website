# Claude Project → Google Docs Sync (Chrome Extension, MV3)

Click **Sync Project to Google Docs** on any `https://claude.ai/project/{id}` page. The
extension exports every chat in that project into one formatted Google Doc named
`Claude_Project_Sync_{projectId}`, and overwrites that doc on every sync.

## Files

| File | Role |
|---|---|
| `manifest.json` | MV3 manifest: permissions, OAuth client and scopes |
| `popup.html` / `popup.js` | The UI. Detects the project ID and shows live status (you can close and reopen the popup while a sync runs) |
| `background.js` | Service worker. Handles Google OAuth, orchestration, Drive search, doc creation and overwriting via `batchUpdate` |
| `content.js` | Injected into the claude.ai tab on demand. Calls Claude's internal API with your existing session |
| `markdown.js` | Turns the chats into one Markdown string, then into Google Docs text plus formatting requests |

### How it works
1. The popup reads the active tab URL and extracts the project ID.
2. The background script gets a Google token with `chrome.identity.getAuthToken`. You see the consent screen the first time.
3. `content.js` runs inside claude.ai, so requests are same-origin and your session cookies apply
   automatically. The extension never reads or stores the cookies. It calls:
   - `GET /api/organizations` to find the org that contains the project (it tries the `lastActiveOrg` cookie first)
   - `GET /api/organizations/{org}/projects/{id}` for project metadata
   - `GET /api/organizations/{org}/projects/{id}/conversations` for the chat list
   - `GET /api/organizations/{org}/chat_conversations/{chatId}?tree=True…` for each chat. Requests run 3 at a time and retry on 429/5xx.
     Only the active branch is exported: the one you see after edits and retries.
4. The chats are compiled to Markdown (`# Chat Title`, `### User`, `### Claude`). Headings inside messages
   are demoted so they sit under these headings.
5. Drive is searched for `Claude_Project_Sync_{id}`. If the doc doesn't exist, it is created.
6. One atomic `documents.batchUpdate` deletes all existing text, inserts the new text and resets
   formatting. Further batches then apply real Docs styles: headings, bold, italic, links,
   monospace code blocks, bullet and numbered lists, quotes and rules. The doc shows formatting,
   not raw `#` and `**` characters.

> ⚠️ Claude's `/api/...` endpoints are **internal and undocumented**. They may change without notice.
> All the paths are in the `ENDPOINTS` object at the top of `content.js`.

---

## Setup

`chrome.identity.getAuthToken` needs an OAuth client of type **Chrome Extension**. That client is tied
to your extension's ID, so load the extension first to get the ID.

### 1. Load the unpacked extension (to get its ID)
1. Open `chrome://extensions` and turn on **Developer mode** (top right).
2. Click **Load unpacked** and select this `claude-project-sync-extension` folder.
3. Copy the **ID** shown on the card (32 letters, e.g. `abcdefghijklmnopabcdefghijklmnop`).

> **Keep the ID stable:** an unpacked extension's ID comes from its folder path. If you move the folder,
> the ID changes and OAuth stops working. To pin the ID, see [Optional: pin the extension ID](#optional-pin-the-extension-id).

### 2. Google Cloud project and APIs
1. Go to <https://console.cloud.google.com/>, and create or select a project.
2. Go to **APIs & Services → Library** and enable both:
   - **Google Drive API**
   - **Google Docs API**

### 3. OAuth consent screen
1. Go to **APIs & Services → OAuth consent screen** (newer consoles call it **Google Auth Platform → Branding / Audience**).
2. User type: **External**. Internal also works if you're on Google Workspace and only need your own org.
3. Fill in the app name and support email, and save.
4. **Data access / Scopes:** add `https://www.googleapis.com/auth/drive.file`.
5. **Audience / Test users:** add your own Google account. Leave the app in **Testing**; you don't need verification for personal use.

### 4. OAuth client ID
1. Go to **APIs & Services → Credentials → Create credentials → OAuth client ID**.
2. Application type: **Chrome Extension**.
3. **Item ID:** paste the extension ID from step 1.
4. Create it and copy the **Client ID** (`xxxxxxxx.apps.googleusercontent.com`).

### 5. Wire it up
1. In `manifest.json`, replace `YOUR_CLIENT_ID.apps.googleusercontent.com` with your Client ID.
2. Go back to `chrome://extensions` and click the **reload ↻** icon on the extension.

### 6. Use it
1. Log in to claude.ai and open a project: `https://claude.ai/project/<uuid>`.
2. Click the extension icon, then **Sync Project to Google Docs**.
3. Approve the Google consent screen the first time. While Testing, Google shows "Google hasn't verified this app". Click **Continue**.
4. When it finishes, click **Open Google Doc**. Sync again any time and the same doc is overwritten.

---

## Why only the `drive.file` scope?
`drive.file` gives access **only to files this extension created or opened**. That's all this
workflow needs: the extension creates the sync doc, so later searches find it and the Docs API can
edit it. `drive.file` is a non-sensitive scope, so there's no verification process and no access to
the rest of your Drive.

Trade-off: a doc you create by hand with the same name is **invisible** to the extension, which
creates its own. If you need that, add `https://www.googleapis.com/auth/drive` to `oauth2.scopes`
(a restricted scope) in both the manifest and the consent screen.

## Optional: pin the extension ID
1. Pack the extension once: `chrome://extensions` → **Pack extension** → select the folder. This creates a `.pem` key file.
2. Get the public key in base64:
   ```bash
   openssl rsa -in claude-project-sync-extension.pem -pubout -outform DER | base64 -w0
   ```
3. Add `"key": "<that base64 string>"` to `manifest.json`. The ID is now the same wherever the folder lives.
   Keep the `.pem` private and don't commit it.

## Troubleshooting
| Symptom | Fix |
|---|---|
| `OAuth2 request failed: … bad client id` | The client ID in the manifest is wrong, or the OAuth client's Item ID ≠ the current extension ID |
| `Google API 403: … has not been used in project … or it is disabled` | Enable the Drive API and Docs API (setup step 2) |
| `access_denied` / "app is blocked" | Add your account as a **Test user** |
| `You are not logged in to claude.ai` | Log in to claude.ai in that tab and retry |
| `Claude API returned 404 …` | The internal endpoint changed. Update `ENDPOINTS` in `content.js` |
| "too large for one Google Doc" | Google Docs caps out around 1M characters per document |
| Sync uses a different Google account than expected | `getAuthToken` uses the account signed in to **Chrome** (the profile), not just any account signed in to the web |

Debug logs: on `chrome://extensions`, click **service worker** on the extension card to see
background logs. The claude.ai tab's DevTools console shows the content-script requests.

Notes:
- `chrome.identity.getAuthToken` works in Google Chrome. It doesn't work in Chromium forks such as Brave or Edge.
- Message content blocks for thinking and tool results are skipped. A tool call appears as a one-line "Used tool: …" note.
  To change this, edit `normalizeMessage` in `content.js`.
