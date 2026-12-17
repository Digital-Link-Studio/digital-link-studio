// Builds the Machine (Markdown) versions of the site, after `astro build`.
//
// For every page in dist/ it writes a Markdown twin next to it
// (growth-audit.html → growth-audit.md), made from the page's <main> content.
// It also writes two guides for AI assistants, following https://llmstxt.org:
//   llms.txt       an index of the site with a link to each Markdown page
//   llms-full.txt  the full text of every page in one file
//
// The Markdown comes from the built HTML, so the page people see and the page
// agents read can never drift apart. No dependencies: a small tag reader below
// covers the HTML this site produces (headings, paragraphs, lists, links,
// quotes, figures, FAQ details). Text hidden from screen readers
// (aria-hidden="true") is skipped; text hidden only visually is kept.
//
// Run by `npm run build`. Run on its own with `node scripts/build-agent-files.mjs`.

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  CONTACT_EMAIL,
  BOOKING_URL,
  footerPages,
  absoluteUrl,
  markdownHref,
} from '../src/data/site.ts';

const distDir = fileURLToPath(new URL('../dist/', import.meta.url));

/* -------------------------------------------------------------------------- */
/* 1. Read HTML into a small tree                                             */
/* -------------------------------------------------------------------------- */

const VOID_TAGS = new Set(['area', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const SKIP_TAGS = new Set(['script', 'style', 'svg', 'template', 'noscript', 'button']);

/** Turns &amp; &#39; &#x2019; and friends back into characters */
const decodeEntities = (text) =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === '#') {
      const point = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return String.fromCodePoint(point);
    }
    const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…', copy: '©' };
    return named[code.toLowerCase()] ?? match;
  });

const parseAttributes = (source) => {
  const attributes = {};
  for (const [, name, , doubleQuoted, singleQuoted, bare] of source.matchAll(/([^\s=/]+)(\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    attributes[name.toLowerCase()] = decodeEntities(doubleQuoted ?? singleQuoted ?? bare ?? '');
  }
  return attributes;
};

/** Parses an HTML fragment into { tag, attributes, children } nodes and text strings */
const parseHtml = (html) => {
  const root = { tag: 'root', attributes: {}, children: [] };
  const stack = [root];
  const tokens = html.matchAll(/<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>|([^<]+)/g);

  for (const [token, closing, rawTag, rawAttributes, selfClosing, text] of tokens) {
    const parent = stack[stack.length - 1];
    if (text !== undefined) {
      parent.children.push(decodeEntities(text));
    } else if (token.startsWith('<!--')) {
      continue;
    } else if (closing) {
      const tag = rawTag.toLowerCase();
      const index = stack.findLastIndex((node) => node.tag === tag);
      if (index > 0) stack.length = index;
    } else {
      const node = { tag: rawTag.toLowerCase(), attributes: parseAttributes(rawAttributes), children: [] };
      parent.children.push(node);
      if (!VOID_TAGS.has(node.tag) && !selfClosing) stack.push(node);
    }
  }
  return root;
};

/* -------------------------------------------------------------------------- */
/* 2. Write the tree as Markdown                                              */
/* -------------------------------------------------------------------------- */

const BLOCK_TAGS = new Set([
  'address', 'article', 'aside', 'blockquote', 'details', 'div', 'dl', 'figcaption', 'figure',
  'footer', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'li', 'main', 'nav', 'ol',
  'p', 'section', 'summary', 'table', 'ul',
]);

const isHidden = (node) =>
  typeof node !== 'string' &&
  (SKIP_TAGS.has(node.tag) || node.attributes['aria-hidden'] === 'true' || 'hidden' in node.attributes);
const isBlock = (node) => typeof node !== 'string' && BLOCK_TAGS.has(node.tag);
const collapse = (text) => text.replace(/\s+/g, ' ').trim();

/** Links in the Markdown are absolute, so they work wherever the file is read */
const resolveHref = (href, pageUrl) => {
  if (!href) return '';
  if (/^(https?:|mailto:|tel:)/.test(href)) return href;
  if (href.startsWith('#')) return `${pageUrl}${href}`;
  return absoluteUrl(href);
};

/** Inline content: text, links, emphasis, image descriptions */
const renderInline = (node, context) => {
  if (typeof node === 'string') return node;
  if (isHidden(node)) return '';
  const inner = () => node.children.map((child) => renderInline(child, context)).join('');

  switch (node.tag) {
    case 'br':
      return '\n';
    case 'img':
      return node.attributes.alt ? node.attributes.alt : '';
    case 'strong':
    case 'b': {
      const text = collapse(inner());
      return text ? `**${text}**` : '';
    }
    case 'em':
    case 'i': {
      const text = collapse(inner());
      return text ? `*${text}*` : '';
    }
    case 'a': {
      const text = collapse(inner());
      const href = resolveHref(node.attributes.href, context.pageUrl);
      return text && href ? `[${text}](${href})` : text;
    }
    default:
      return inner();
  }
};

const inlineText = (node, context) => collapse(node.children.map((child) => renderInline(child, context)).join(''));

/** Indents every line after the first, for content that continues a list item */
const indent = (text, spaces) => text.replace(/\n(?!\n)/g, `\n${' '.repeat(spaces)}`);

/** Block content: returns a list of Markdown blocks */
const renderBlocks = (node, context) => {
  const blocks = [];
  let inlineBuffer = [];

  const flush = () => {
    const text = collapse(inlineBuffer.join(''));
    if (text) blocks.push(text);
    inlineBuffer = [];
  };

  for (const child of node.children) {
    if (typeof child === 'string' || !isBlock(child)) {
      inlineBuffer.push(renderInline(child, context));
      continue;
    }
    flush();
    if (isHidden(child)) continue;
    blocks.push(...renderBlock(child, context));
  }
  flush();
  return blocks;
};

const renderBlock = (node, context) => {
  const { tag } = node;

  if (/^h[1-6]$/.test(tag)) {
    const text = inlineText(node, context);
    if (!text) return [];
    // Inside a list item a heading reads better as bold text
    return [context.inList ? `**${text}**` : `${'#'.repeat(Number(tag[1]))} ${text}`];
  }

  if (tag === 'p' || tag === 'summary') {
    const text = inlineText(node, context);
    return text ? [text] : [];
  }

  if (tag === 'hr') return ['---'];

  if (tag === 'ul' || tag === 'ol') {
    const items = node.children.filter((child) => typeof child !== 'string' && child.tag === 'li' && !isHidden(child));
    const lines = items.map((item, index) => {
      const marker = tag === 'ol' ? `${index + 1}. ` : '- ';
      const parts = renderBlocks(item, { ...context, inList: true });
      return { text: marker + indent(parts.join('\n\n'), marker.length), multiBlock: parts.length > 1 };
    });
    // Items with several paragraphs need blank lines between them to stay separate
    const separator = lines.some((line) => line.multiBlock) ? '\n\n' : '\n';
    return lines.length ? [lines.map((line) => line.text).join(separator)] : [];
  }

  if (tag === 'blockquote') {
    const inner = renderBlocks(node, context).join('\n\n');
    return inner ? [inner.replace(/^/gm, '> ').replace(/^> $/gm, '>')] : [];
  }

  if (tag === 'figcaption') {
    // Name, role and similar parts sit in separate elements: join them with commas
    const parts = node.children
      .map((child) => collapse(typeof child === 'string' ? child : renderInline(child, context)))
      .filter(Boolean);
    return parts.length ? [parts.join(', ')] : [];
  }

  if (tag === 'details') {
    const summary = node.children.find((child) => typeof child !== 'string' && child.tag === 'summary');
    const rest = { ...node, children: node.children.filter((child) => child !== summary) };
    const question = summary ? inlineText(summary, context) : '';
    return [...(question ? [`### ${question}`] : []), ...renderBlocks(rest, context)];
  }

  return renderBlocks(node, context);
};

/* -------------------------------------------------------------------------- */
/* 3. Build the files                                                         */
/* -------------------------------------------------------------------------- */

const readMeta = (html, pattern) => decodeEntities(html.match(pattern)?.[1] ?? '').trim();

const pageToMarkdown = (html, page) => {
  const pageUrl = absoluteUrl(page.href);
  const title = readMeta(html, /<title>([^<]*)<\/title>/i);
  const description = readMeta(html, /<meta name="description" content="([^"]*)"/i);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  if (!main) throw new Error(`No <main> element in ${page.href}`);

  const body = renderBlocks(parseHtml(main), { pageUrl, inList: false }).join('\n\n');

  return [
    `<!-- ${title} -->`,
    `> ${description}`,
    `>`,
    `> Web page: ${pageUrl}`,
    '',
    body,
    '',
    '---',
    '',
    `${SITE_NAME}. Contact: ${CONTACT_EMAIL}. Book a Live Growth Snapshot: ${BOOKING_URL}`,
    '',
  ].join('\n');
};

const builtFiles = new Set(await readdir(distDir));
const fullText = [];

for (const page of footerPages) {
  if (!builtFiles.has(page.href)) throw new Error(`Expected dist/${page.href}; is the page list in src/data/site.ts up to date?`);
  const html = await readFile(join(distDir, page.href), 'utf8');
  const markdown = pageToMarkdown(html, page);
  await writeFile(join(distDir, markdownHref(page.href)), markdown);
  fullText.push(`# ${page.navLabel}\n\nSource: ${absoluteUrl(page.href)}\n\n${markdown}`);
}

const llmsIndex = [
  `# ${SITE_NAME}`,
  '',
  // Approved site copy only: the tagline and the homepage kicker
  `> ${SITE_TAGLINE} Growth compounds when one team owns the strategy, the execution, and the roadmap.`,
  '',
  `Each page below is the Markdown version of a page on ${SITE_URL}. The first step for new clients is the Live Growth Snapshot, booked at ${BOOKING_URL}. Contact: ${CONTACT_EMAIL}.`,
  '',
  '## Pages',
  '',
  ...footerPages.map((page) => `- [${page.navLabel}](${absoluteUrl(markdownHref(page.href))}): ${page.summary}`),
  '',
  '## Optional',
  '',
  `- [Full text of every page](${absoluteUrl('llms-full.txt')}): all pages above in one file`,
  '',
].join('\n');

await writeFile(join(distDir, 'llms.txt'), llmsIndex);
await writeFile(join(distDir, 'llms-full.txt'), `${fullText.join('\n\n')}`);

console.log(`Agent files: ${footerPages.length} Markdown pages, llms.txt and llms-full.txt written to dist/`);
