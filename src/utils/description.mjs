// SPDX-License-Identifier: Apache-2.0
// Licensed to the Ed-Fi Alliance under one or more agreements.
// The Ed-Fi Alliance licenses this file to you under the Apache License, Version 2.0.
// See the LICENSE and NOTICES files in the project root for more information.

// Version configuration shared by the docs plugins and the description generator.
export const odsApiVersions = {
  5.4: {
    banner: 'unmaintained',
    badge: true,
    path: '5.4',
    className: 'unmaintained',
  },
  6.2: {
    banner: 'unmaintained',
    badge: true,
    path: '6.2',
    className: 'unmaintained',
  },
  7.1: {
    banner: 'unmaintained',
    badge: true,
    path: '7.1',
    className: 'unmaintained',
  },
  7.2: { banner: 'unmaintained', badge: true, path: '7.2' },
  7.3: { banner: 'none', badge: true },
  8: {
    banner: 'none',
    badge: true,
    path: '8',
  },
};

export const dataStandardVersions = {
  6: { banner: 'none', badge: true },
  5: {
    banner: 'none',
    badge: true,
    path: '5',
    className: 'active',
  },
  4: {
    banner: 'unmaintained',
    badge: true,
    path: '4',
    className: 'unmaintained',
  },
  3: {
    banner: 'unmaintained',
    badge: true,
    path: '3',
    className: 'unmaintained',
  },
};

// ---- Meta-description generation ----
// Fills `description` front matter when an author has not set one. Explicit
// front-matter descriptions are never changed. See docusaurus.config.js

// `markdown.parseFrontMatter`.
const DESC_MAX = 160;
const DESC_MIN = 50;
// Versions shown with the "unmaintained" banner are labeled in generated descriptions.
const unmaintainedOf = (versions) =>
  Object.keys(versions).filter((v) => versions[v].banner === 'unmaintained');
const UNMAINTAINED = {
  odsApi: unmaintainedOf(odsApiVersions),
  dataStandard: unmaintainedOf(dataStandardVersions),
};
const LIFECYCLE =
  /\b(deprecated|historical|no longer (?:actively )?(?:support(?:s|ed)?|maintain(?:s|ed)?|recommend(?:s|ed)?|available|developed|offered)|end[- ]of[- ](?:support|life)|out of support|retired|discontinu(?:ed|ation)|maintenance mode|early[- ]access|unmaintained|archived|sunset(?:ted)?|phasing out|obsolete|outdated|out[- ]of[- ]date|not (?:been )?(?:actively )?maintained|for historical reference|should not be (?:considered|relied on|used))\b/i;
const CURRENCY_CLAIM =
  /\b(current version|currently supported|latest version|most recent version|the latest|the current)\b/i;
const GENERIC_TITLE =
  /^(overview|introduction|contents|readme|index|key entities|purpose|entities.*|model diagrams?|model reference|change ?log|appendix|summary|details)$/i;

export function cleanInline(text) {
  return text
    .replace(/<[^>]+>/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\[[^\]]*\]/g, '$1')
    .replace(/(\*\*|__)(.+?)\1/g, '$2')
    .replace(/(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])/g, '$1')
    .replace(/(?<!\w)_(?!\s)(.+?)(?<!\s)_(?!\w)/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\{#[\w-]+\}/g, '')
    .replace(/\\([\\`*_{}[\]()#+\-.!|<>])/g, '$1')
    .replace(/\\/g, '') // never emit a lone backslash (breaks mdx-loader front-matter serialization)
    .replace(
      new RegExp('[' + String.fromCharCode(0x2028, 0x2029) + ']', 'g'),
      ' ',
    )
    .replace(/\s+/g, ' ')
    .trim();
}
const joinLines = (lines) =>
  cleanInline(lines.map((l) => l.replace(/\\+$/, '')).join(' '));
export const sentencesOf = (t) =>
  t.split(/(?<=[.!?])\s+(?=["“(]?[A-Z0-9])/).filter(Boolean);

export function fit(sentences, max = DESC_MAX) {
  let out = '';
  for (const s of sentences) {
    const next = out ? `${out} ${s}` : s;
    if (next.length > max) break;
    out = next;
  }
  if (!out && sentences.length) {
    const cut = sentences[0].slice(0, max - 1);
    out = `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–—-]+$/, '')}…`;
  }
  return out;
}

/** Split Markdown into lead blocks: {kind: 'prose'|'admonition', text}, stopping at the first H2. */
export function scanBlocks(content) {
  const lines = content.split(/\r?\n/);
  const blocks = [];
  let inCode = false,
    fence = '',
    inImport = false,
    inList = false;
  let para = [],
    admon = null,
    inLead = true;
  const flush = () => {
    if (para.length)
      blocks.push({ kind: 'prose', text: joinLines(para), inLead });
    para = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trim();
    const f = line.match(/^(`{3,}|~{3,})/);
    if (f) {
      flush();
      if (!inCode) {
        inCode = true;
        fence = f[1];
      } else if (line.startsWith(fence)) inCode = false;
      continue;
    }
    if (inCode) continue;
    if (admon) {
      if (/^:::\s*$/.test(line)) {
        blocks.push({
          kind: 'admonition',
          type: admon.type,
          text: joinLines(admon.lines),
          inLead,
        });
        admon = null;
      } else if (line && !/^(#|!\[|\||<)/.test(line))
        admon.lines.push(line.replace(/^([-*+]|\d+\.)\s+/, ''));
      continue;
    }
    const am = line.match(/^:::\s*([a-z]+)/i);
    if (am) {
      flush();
      admon = { type: am[1].toLowerCase(), lines: [] };
      continue;
    }
    if (inImport) {
      if (/;\s*$|from\s+['"]/.test(line) || !line) inImport = false;
      continue;
    }
    if (!para.length && /^(import|export)\s/.test(line)) {
      if (!/;\s*$|from\s+['"]/.test(line)) inImport = true;
      continue;
    }
    if (!line) {
      flush();
      if (inList) {
        const nxt = lines[i + 1] || '';
        if (!/^\s+\S/.test(nxt) && !/^\s*([-*+]|\d+\.)\s/.test(nxt))
          inList = false;
      }
      continue;
    }
    if (/^#{2,6}\s/.test(line)) {
      flush();
      inLead = false;
      inList = false;
      continue;
    }
    if (/^#\s/.test(line)) {
      flush();
      continue;
    }
    if (/^([-*+]|\d+\.)\s/.test(line)) {
      flush();
      inList = true;
      continue;
    }
    if (inList) continue; // list item continuation
    if (/^\s{2,}\S/.test(raw) && !para.length) continue; // indented/nested block
    if (/^(!\[|\||<\/?[A-Za-z!]|>|\{|-{3,}$|\[[^\]]*\]:\s|\$\$)/.test(line)) {
      flush();
      continue;
    }
    para.push(line);
  }
  flush();
  if (admon)
    blocks.push({
      kind: 'admonition',
      type: admon.type,
      text: joinLines(admon.lines),
      inLead,
    });
  return blocks;
}

const DANGLING =
  /(,|;|'s|’s|\b(?:and|or|the|a|an|to|of|for|with|from|in|by|on|at|as|is|are|that|which|such as|including))$/i;
/** Returns normalized paragraph text if it can serve as a description, otherwise null. */
export function usableProse(t) {
  if (!t || t.length < DESC_MIN) return null;
  if (!/^["“(]?[A-Z0-9]/.test(t)) return null; // fragment (starts lowercase or with punctuation)
  if (
    /^(also )?see\b|^(note|tip|warning|important|caution|todo)\b[:\s]/i.test(t)
  )
    return null;
  if (/^["“][^"”]+["”]\s*[-–—]\s*\S+$/.test(t)) return null; // epigraph quotation with attribution
  if (
    /^(first published|published|updated|last updated|version|date|status|author)s?\s*:/i.test(
      t,
    )
  )
    return null; // metadata line
  if (/[.!?:)"”'…]$/.test(t)) return t;
  if (DANGLING.test(t)) return null; // runs into a list or code block mid-sentence
  return `${t}.`; // complete clause that only lacks a final period
}

export function versionContext(filePath) {
  const p = (filePath || '').replace(/\\/g, '/');
  let m = p.match(/odsApi_versioned_docs\/version-([^/]+)\//);
  if (m) {
    const v = m[1];
    return {
      product: v === '8' ? 'Ed-Fi API v8' : `Ed-Fi ODS/API ${v}`,
      unmaintained: UNMAINTAINED.odsApi.includes(v),
      path: p,
    };
  }
  m = p.match(/dataStandard_versioned_docs\/version-([^/]+)\//);
  if (m)
    return {
      product: `Ed-Fi Data Standard v${m[1]}`,
      unmaintained: UNMAINTAINED.dataStandard.includes(m[1]),
      path: p,
    };
  let product = 'Ed-Fi technical documentation';
  if (/\/?blog\//.test(p)) product = 'Ed-Fi Alliance developer blog';
  else if (/docs\/getting-started\/community-tools\//.test(p))
    product = 'Ed-Fi Community Tools documentation';
  else if (/docs\/getting-started\//.test(p))
    product = 'Ed-Fi Getting Started documentation';
  else if (/docs\/partners\//.test(p))
    product = 'Ed-Fi partner program documentation';
  else if (/docs\/community\//.test(p))
    product = 'Ed-Fi community documentation';
  else if (/docs\/reference\//.test(p))
    product = 'Ed-Fi technical reference documentation';
  return { product, unmaintained: false, path: p };
}

export const humanize = (s) =>
  s
    .replace(/^\d+-/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b(api|ods|sis|udm|uml|sea|esa|lms|tpdm|epp|amt|rls)\b/gi, (w) =>
      w.toUpperCase(),
    )
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();

export function fallbackDescription(content, frontMatter, ctx) {
  const h1 = (content.match(/^#\s+(.+)$/m) || [])[1];
  let title = cleanInline(
    frontMatter.title || h1 || frontMatter.sidebar_label || '',
  );
  const parts = ctx.path.split('/');
  const file = (parts[parts.length - 1] || '').replace(/\.mdx?$/, '');
  const dir = parts[parts.length - 2] || '';
  if (!title) title = humanize(/^(readme|index)$/i.test(file) ? dir : file);
  if (GENERIC_TITLE.test(title) && dir && !/^version-/.test(dir))
    title = `${humanize(dir)} – ${title}`;
  let type = 'documentation page';
  if (/model-diagrams/i.test(ctx.path)) type = 'model diagrams';
  else if (/entities|descriptors/i.test(file))
    type = 'entity, reference, and descriptor definitions';
  else if (/model-reference/i.test(ctx.path)) type = 'model reference';
  else if (/change-?log/i.test(file)) type = 'change log';
  else if (/^(readme|index)$/i.test(file)) type = 'section overview';
  else if (/technical-articles/i.test(ctx.path)) type = 'technical article';
  else if (/how-to/i.test(ctx.path)) type = 'how-to guide';
  if (/(^|\/)blog\//.test(ctx.path)) type = 'blog post';
  // Avoid "Model Diagrams – model diagrams": drop the type when the title already says it.
  const typeWord = (
    type.split(/[ ,]+/).find((w) => w.length > 4) || ''
  ).replace(/s$/, '');
  if (typeWord && title.toLowerCase().includes(typeWord.toLowerCase()))
    type = '';
  if (title.length > 80)
    title = `${title.slice(0, 79).replace(/\s+\S*$/, '')}…`;
  const head = ctx.unmaintained
    ? `${ctx.product} (no longer maintained): `
    : '';
  const typed = type ? ` – ${type}` : '';
  const where =
    type === 'blog post'
      ? ` – post on the ${ctx.product}.`
      : `${typed} in the ${ctx.product}.`;
  const tail = ctx.unmaintained ? `${title}${typed}.` : `${title}${where}`;
  return fit([`${head}${tail}`]);
}

export function generateDescription({ content, frontMatter, filePath }) {
  const ctx = versionContext(filePath);
  const blocks = scanBlocks(content);
  // 1. Lifecycle status stated in the page lead (admonitions or prose before the first H2).
  const lead = blocks.filter((b) => b.inLead);
  let status = '';
  for (const b of lead) {
    const s = sentencesOf(b.text).find(
      (x) => LIFECYCLE.test(x) && x.length >= 20,
    );
    if (s) {
      status = s;
      break;
    }
  }
  // A status stated only in the page title (e.g. "... – End of Support Notice") must still surface.
  const h1 = cleanInline(
    frontMatter.title || (content.match(/^#\s+(.+)$/m) || [])[1] || '',
  );
  if (!status && LIFECYCLE.test(h1)) status = /[.!?]$/.test(h1) ? h1 : `${h1}.`;
  // 2. First meaningful prose paragraph (lead first, then the rest of the page).
  const prose = blocks
    .map((b) => (b.kind === 'prose' ? usableProse(b.text) : null))
    .find(Boolean);
  let body = prose ? sentencesOf(prose) : [];
  if (ctx.unmaintained) body = body.filter((s) => !CURRENCY_CLAIM.test(s)); // never label historical pages as current
  if (body.length > 1 && /:$/.test(body[body.length - 1]))
    body = body.slice(0, -1);
  if (body.length === 1 && /:$/.test(body[0])) body = [];
  let out = '';
  const prefix = ctx.unmaintained
    ? `${ctx.product} (no longer maintained): `
    : '';
  if (status) body = [status, ...body.filter((s) => s !== status)]; // status sentence always leads
  if (body.length) {
    out = fit([prefix + body[0], ...body.slice(1)]);
    if (out.length < DESC_MIN && !status) out = '';
  }
  if (!out) out = fallbackDescription(content, frontMatter, ctx);
  return out || undefined;
}
