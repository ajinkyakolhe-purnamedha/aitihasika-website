// 1) compileProjectMarkdown: project data -> one Markdown string.
// 2) markdownToDocs: Markdown -> { text, requests } for the Google Docs API.
//
// The Docs API has no "insert Markdown" call, so we insert the plain text once
// and then apply real Docs formatting (headings, bold, links, code, lists) via
// style requests computed against UTF-16 indices (the same unit JS strings use).

// ---------------------------------------------------------------------------
// 1. Compile
// ---------------------------------------------------------------------------

export function compileProjectMarkdown({ project, chats, syncedAt }) {
  const out = [];
  const count = `${chats.length} chat${chats.length === 1 ? '' : 's'}`;

  out.push(`# ${oneLine(project.name) || 'Untitled project'}`, '');
  out.push(`*Claude project \`${project.uuid}\` · ${count} · last synced ${formatDate(syncedAt)}*`);
  if (project.description?.trim()) out.push('', project.description.trim());
  if (project.prompt_template?.trim()) {
    out.push('', '## Project instructions', '', normalizeBody(project.prompt_template));
  }

  for (const chat of chats) {
    out.push('', '---', '', `# ${oneLine(chat.name) || 'Untitled chat'}`, '');
    out.push(
      `*Created ${formatDate(chat.created_at)} · Updated ${formatDate(chat.updated_at)} · ` +
        `[Open in Claude](https://claude.ai/chat/${chat.uuid})*`,
    );

    if (chat.error) {
      out.push('', `> Could not fetch this chat: ${chat.error}`);
      continue;
    }
    if (!chat.messages.length) {
      out.push('', '*(No messages)*');
      continue;
    }
    for (const msg of chat.messages) {
      out.push('', msg.role === 'user' ? '### User' : '### Claude', '');
      if (msg.attachments?.length) out.push(`*Attachments: ${msg.attachments.join(', ')}*`, '');
      out.push(normalizeBody(msg.text) || '*(empty message)*');
    }
  }
  return out.join('\n') + '\n';
}

// Demote headings inside message bodies (# -> ####) so they nest under the
// chat/role headings, and close any unterminated code fence so it can't
// swallow the rest of the document.
function normalizeBody(text) {
  const lines = String(text || '').replace(/\r\n?/g, '\n').trim().split('\n');
  let fence = null;
  const out = lines.map((line) => {
    const f = line.match(FENCE_RE);
    if (f) {
      if (!fence) fence = f[1][0];
      else if (f[1][0] === fence) fence = null;
      return line;
    }
    if (fence) return line;
    const h = line.match(/^(#{1,6})(\s)/);
    return h ? '#'.repeat(Math.min(6, h[1].length + 3)) + line.slice(h[1].length) : line;
  });
  if (fence) out.push(fence.repeat(3));
  return out.join('\n');
}

function oneLine(s) {
  return String(s || '').replace(/\s+/g, ' ').trim();
}

function formatDate(iso) {
  if (!iso) return 'unknown';
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? String(iso)
    : d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}

// ---------------------------------------------------------------------------
// 2. Markdown -> Google Docs requests
// ---------------------------------------------------------------------------

const FENCE_RE = /^\s*(`{3,}|~{3,})/;
const HEADING_RE = /^(#{1,6})\s+(.*?)\s*#*\s*$/;
const HR_RE = /^\s*([-*_])(\s*\1){2,}\s*$/;
const BULLET_RE = /^(\s*)[-*+]\s+(.*)$/;
const ORDERED_RE = /^(\s*)\d+[.)]\s+(.*)$/;
const QUOTE_RE = /^\s*>\s?(.*)$/;
const TABLE_RE = /^\s*\|.*\|\s*$/;
const INLINE_RE =
  /`([^`\n]+)`|\*\*([^*\n]+?)\*\*|__([^_\n]+?)__|\[([^\]\n]+)\]\(([^)\s]+)\)|(?<![*\w])\*(?!\s)([^*\n]+?)\*(?![*\w])/g;

const MONO = { weightedFontFamily: { fontFamily: 'Roboto Mono' } };
const rgb = (red, green, blue) => ({ color: { rgbColor: { red, green, blue } } });
const CODE_BG = rgb(0.95, 0.95, 0.95);
const RULE_COLOR = rgb(0.8, 0.8, 0.8);
const ROLE_COLORS = { User: rgb(0.1, 0.45, 0.91), Claude: rgb(0.76, 0.37, 0.24) };

/**
 * @param {string} markdown
 * @returns {{ text: string, requests: object[] }}
 *   text: plain text to insert at index 1.
 *   requests: formatting requests to run AFTER the insert, in order.
 */
export function markdownToDocs(markdown) {
  const START = 1; // body content starts at index 1
  const lines = sanitize(markdown).split('\n');

  let text = '';
  const paraStyles = [];
  const textStyles = [];
  const bullets = [];
  let list = null; // { start, end, preset, indents: number[] }

  const pos = () => START + text.length;

  const closeList = () => {
    if (list) bullets.push(list);
    list = null;
  };

  const addParagraph = (content, { inline = true, prefix = '' } = {}) => {
    const parsed = inline ? parseInline(content) : { plain: content, styles: [] };
    const start = pos();
    const contentStart = start + prefix.length;
    text += prefix + parsed.plain + '\n';
    for (const s of parsed.styles) {
      textStyles.push({ range: range(contentStart + s.start, contentStart + s.end), ...s.style });
    }
    return { start, end: pos(), contentStart, contentEnd: pos() - 1 };
  };

  let inCode = false;
  let fenceChar = null;
  // Markdown blank lines are separators, not content: emit at most one empty
  // paragraph, and none right after a heading/rule (Docs adds spacing there).
  let suppressBlank = true;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // --- fenced code -------------------------------------------------------
    const fence = line.match(FENCE_RE);
    if (fence && (!inCode || fence[1][0] === fenceChar)) {
      closeList();
      inCode = !inCode;
      fenceChar = inCode ? fence[1][0] : null;
      continue;
    }
    if (inCode || TABLE_RE.test(line)) {
      closeList();
      const p = addParagraph(line, { inline: false });
      if (p.contentEnd > p.contentStart) {
        textStyles.push({ range: range(p.contentStart, p.contentEnd), style: MONO, fields: 'weightedFontFamily' });
      }
      paraStyles.push({
        range: range(p.start, p.end),
        style: { shading: { backgroundColor: CODE_BG }, spaceAbove: { magnitude: 0, unit: 'PT' }, spaceBelow: { magnitude: 0, unit: 'PT' } },
        fields: 'shading.backgroundColor,spaceAbove,spaceBelow',
      });
      continue;
    }

    // --- blank line (kept out of lists so numbering doesn't restart) -------
    if (!line.trim()) {
      if (list) {
        const next = lines.slice(i + 1).find((l) => l.trim());
        if (next && (BULLET_RE.test(next) || ORDERED_RE.test(next))) continue;
      }
      closeList();
      if (!suppressBlank) addParagraph('', { inline: false });
      suppressBlank = true;
      continue;
    }
    suppressBlank = false;

    // --- headings ----------------------------------------------------------
    const h = line.match(HEADING_RE);
    if (h) {
      closeList();
      const level = h[1].length;
      const p = addParagraph(h[2]);
      paraStyles.push({ range: range(p.start, p.end), style: { namedStyleType: `HEADING_${level}` }, fields: 'namedStyleType' });
      const color = level === 3 && ROLE_COLORS[h[2].trim()];
      if (color) {
        textStyles.push({ range: range(p.contentStart, p.contentEnd), style: { foregroundColor: color }, fields: 'foregroundColor' });
      }
      suppressBlank = true;
      continue;
    }

    // --- horizontal rule ---------------------------------------------------
    if (HR_RE.test(line)) {
      closeList();
      const p = addParagraph('', { inline: false });
      paraStyles.push({
        range: range(p.start, p.end),
        style: {
          borderBottom: {
            color: RULE_COLOR,
            width: { magnitude: 1, unit: 'PT' },
            padding: { magnitude: 2, unit: 'PT' },
            dashStyle: 'SOLID',
          },
        },
        fields: 'borderBottom',
      });
      suppressBlank = true;
      continue;
    }

    // --- lists (nesting via leading tabs, which createParagraphBullets eats) -
    const li = line.match(BULLET_RE) || line.match(ORDERED_RE);
    if (li) {
      const indent = li[1].replace(/\t/g, '    ').length;
      const preset = BULLET_RE.test(line) ? 'BULLET_DISC_CIRCLE_SQUARE' : 'NUMBERED_DECIMAL_ALPHA_ROMAN';
      if (list && indent === 0 && list.preset !== preset) closeList();
      if (!list) list = { start: pos(), end: pos(), preset, indents: [] };

      const stack = list.indents;
      while (stack.length && stack[stack.length - 1] > indent) stack.pop();
      if (!stack.length || stack[stack.length - 1] < indent) stack.push(indent);
      const level = Math.min(stack.length - 1, 8);

      const p = addParagraph(li[2], { prefix: '\t'.repeat(level) });
      list.end = p.end;
      continue;
    }

    closeList();

    // --- blockquote --------------------------------------------------------
    const q = line.match(QUOTE_RE);
    if (q) {
      const p = addParagraph(q[1]);
      paraStyles.push({
        range: range(p.start, p.end),
        style: {
          indentStart: { magnitude: 18, unit: 'PT' },
          indentFirstLine: { magnitude: 18, unit: 'PT' },
          borderLeft: { color: RULE_COLOR, width: { magnitude: 2, unit: 'PT' }, padding: { magnitude: 6, unit: 'PT' }, dashStyle: 'SOLID' },
        },
        fields: 'indentStart,indentFirstLine,borderLeft',
      });
      if (p.contentEnd > p.contentStart) {
        textStyles.push({ range: range(p.contentStart, p.contentEnd), style: { italic: true }, fields: 'italic' });
      }
      continue;
    }

    // --- normal paragraph --------------------------------------------------
    addParagraph(line);
  }
  closeList();

  const requests = [
    ...paraStyles.map(({ range, style, fields }) => ({ updateParagraphStyle: { range, paragraphStyle: style, fields } })),
    ...textStyles
      .filter(({ range }) => range.endIndex > range.startIndex)
      .map(({ range, style, fields }) => ({ updateTextStyle: { range, textStyle: style, fields } })),
    // Bullets LAST and in reverse document order: createParagraphBullets strips
    // the leading tabs, which shifts every index after it. Going backwards
    // means no later request ever points at a shifted index.
    ...bullets
      .reverse()
      .map((b) => ({
        createParagraphBullets: { range: range(b.start, b.end - 1), bulletPreset: b.preset },
      })),
  ];

  return { text, requests };
}

/** Requests that wipe leftover formatting from the freshly inserted range. */
export function resetFormattingRequests(textLength) {
  const r = range(1, 1 + textLength);
  return [
    { deleteParagraphBullets: { range: r } },
    {
      updateParagraphStyle: {
        range: r,
        paragraphStyle: { namedStyleType: 'NORMAL_TEXT' },
        fields:
          'namedStyleType,indentStart,indentFirstLine,shading,borderBottom,borderLeft,spaceAbove,spaceBelow',
      },
    },
    {
      updateTextStyle: {
        range: r,
        textStyle: {},
        fields: 'bold,italic,underline,strikethrough,weightedFontFamily,foregroundColor,backgroundColor,link',
      },
    },
  ];
}

function parseInline(src) {
  let plain = '';
  const styles = [];
  let last = 0;

  // Bold/italic/link text is parsed recursively so nested `code`, links, etc.
  // inside it keep their own formatting.
  const pushNested = (inner, outer) => {
    const base = plain.length;
    const nested = parseInline(inner);
    plain += nested.plain;
    for (const s of nested.styles) styles.push({ ...s, start: base + s.start, end: base + s.end });
    if (outer) styles.push({ start: base, end: plain.length, style: outer });
  };

  for (const m of src.matchAll(INLINE_RE)) {
    plain += src.slice(last, m.index);
    const [, code, bold1, bold2, linkText, linkUrl, italic] = m;

    if (code !== undefined) {
      const start = plain.length;
      plain += code;
      styles.push({ start, end: plain.length, style: { style: { ...MONO, backgroundColor: CODE_BG }, fields: 'weightedFontFamily,backgroundColor' } });
    } else if (bold1 !== undefined || bold2 !== undefined) {
      pushNested(bold1 ?? bold2, { style: { bold: true }, fields: 'bold' });
    } else if (linkText !== undefined) {
      const ok = /^(https?:|mailto:)/i.test(linkUrl);
      pushNested(linkText, ok ? { style: { link: { url: linkUrl } }, fields: 'link' } : null);
    } else if (italic !== undefined) {
      pushNested(italic, { style: { italic: true }, fields: 'italic' });
    }
    last = m.index + m[0].length;
  }
  plain += src.slice(last);
  return { plain, styles };
}

// The Docs API rejects most C0 control characters and lone surrogates.
function sanitize(markdown) {
  let s = String(markdown).replace(/\r\n?/g, '\n');
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  return typeof s.toWellFormed === 'function' ? s.toWellFormed() : s;
}

function range(startIndex, endIndex) {
  return { startIndex, endIndex };
}
