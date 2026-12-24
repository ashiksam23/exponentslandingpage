/**
 * Markdown article parser. Pure (no Vite globals, no registry imports), because it runs at BUILD time in two
 * places: scripts/vite-content.ts (turns published articles into client modules) and content/articles/index.ts
 * (the validated registry used by the prerender). The browser never receives Markdown: it would carry the
 * writers' HTML comments with it.
 */
import type { ArticlePageKey, Page } from '../../types';

export type Inline = string;
export type Block =
  | { t: 'h2'; id: string; text: Inline }
  | { t: 'h3'; text: Inline }
  | { t: 'p'; text: Inline }
  | { t: 'ul' | 'ol'; items: Inline[] }
  | { t: 'table'; head: Inline[]; rows: Inline[][] }
  | { t: 'proof'; id: string }
  | { t: 'takeaways'; items: Inline[] };

/** What lists and head tags need. Every published article's meta is in the main bundle. */
export interface ArticleMeta {
  page: ArticlePageKey;
  path: string;
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  datePublished: string;
  dateModified: string;
  readTime: string;
}

/** The whole article. Each published one is its own chunk, loaded with its page. */
export interface Article extends ArticleMeta {
  slug: string;
  lede: string;
  related: Page[];
  blocks: Block[];
  faq: { q: Inline; a: Inline[] }[];
}

const ISO = /^\d{4}-\d{2}-\d{2}$/;
function fail(where: string, msg: string): never {
  throw new Error(`[articles] ${where}: ${msg}`);
}

const slugify = (s: string) =>
  plain(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Inline markup to plain text (JSON-LD, llms.txt, ids). */
export const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[(.+?)\]\((.+?)\)/g, '$1');

function parseFrontMatter(raw: string, where: string): [Record<string, string>, string] {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) fail(where, 'missing front matter');
  const fm: Record<string, string> = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2].trim().replace(/^"(.*)"$/, '$1');
  }
  return [fm, m[2]];
}

function parseBody(md: string, where: string): { blocks: Block[]; faq: Article['faq'] } {
  const lines = md.replace(/<!--[\s\S]*?-->/g, '').split('\n');
  const blocks: Block[] = [];
  const faq: Article['faq'] = [];
  let inFaq = false;
  let para: string[] = [];
  const flush = () => {
    if (!para.length) return;
    const text = para.join(' ').trim();
    para = [];
    if (!text) return;
    if (inFaq) {
      if (!faq.length) fail(where, 'FAQ text before the first ### question');
      faq[faq.length - 1].a.push(text);
    } else blocks.push({ t: 'p', text });
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trimEnd();
    if (!line.trim()) {
      flush();
      continue;
    }
    if (line.startsWith('## ')) {
      flush();
      const text = line.slice(3).trim();
      if (/^(faq|frequently asked questions)$/i.test(text)) inFaq = true;
      else if (inFaq) fail(where, 'the FAQ must be the last section');
      else blocks.push({ t: 'h2', id: slugify(text), text });
      continue;
    }
    if (line.startsWith('### ')) {
      flush();
      const text = line.slice(4).trim();
      if (inFaq) faq.push({ q: text, a: [] });
      else blocks.push({ t: 'h3', text });
      continue;
    }
    if (inFaq) {
      para.push(line.trim());
      continue;
    }
    const proof = line.trim().match(/^\{\{proof:([\w-]+)\}\}$/);
    if (proof) {
      flush();
      blocks.push({ t: 'proof', id: proof[1] });
      continue;
    }
    if (line.trim() === ':::takeaways') {
      flush();
      const items: string[] = [];
      for (i++; i < lines.length && lines[i].trim() !== ':::'; i++) {
        const li = lines[i].trim();
        if (li.startsWith('- ')) items.push(li.slice(2).trim());
        else if (li) fail(where, `unexpected line in takeaways: "${li}"`);
      }
      if (i >= lines.length) fail(where, 'unclosed :::takeaways');
      blocks.push({ t: 'takeaways', items });
      continue;
    }
    const ul = line.match(/^\s*[-*] (.*)$/);
    const ol = line.match(/^\s*\d+[.)] (.*)$/);
    if (ul || ol) {
      flush();
      const t = ul ? 'ul' : 'ol';
      const last = blocks[blocks.length - 1];
      const item = (ul ?? ol)![1].trim();
      if (last && last.t === t && lines[i - 1]?.trim()) last.items.push(item);
      else blocks.push({ t, items: [item] });
      continue;
    }
    if (line.trim().startsWith('|')) {
      flush();
      const rows: string[][] = [];
      for (; i < lines.length && lines[i].trim().startsWith('|'); i++) {
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
        rows.push(cells);
      }
      i--;
      const [head, ...body] = rows;
      if (!head || !body.length) fail(where, 'a table needs a header row and at least one row');
      for (const r of body) if (r.length !== head.length) fail(where, `table row has ${r.length} cells, header has ${head.length}`);
      blocks.push({ t: 'table', head, rows: body });
      continue;
    }
    if (line.startsWith('# ')) fail(where, 'no H1 in the body (the title is the H1)');
    if (/<[a-z][\s\S]*>/i.test(line)) fail(where, `HTML is not allowed: "${line.slice(0, 60)}"`);
    para.push(line.trim());
  }
  flush();
  return { blocks, faq };
}

const fmtWords = (blocks: Block[], faq: Article['faq']) => {
  const text = [
    ...blocks.map((b) => ('text' in b ? b.text : 'items' in b ? b.items.join(' ') : 'rows' in b ? b.rows.flat().join(' ') : '')),
    ...faq.map((f) => f.q + ' ' + f.a.join(' ')),
  ].join(' ');
  return text.split(/\s+/).filter(Boolean).length;
};

/** Parse one content/articles/<slug>.md. Throws on bad front matter or unsupported Markdown. */
export function parseArticle(slug: string, raw: string): Article {
  const where = `${slug}.md`;
  const [fm, body] = parseFrontMatter(raw, where);
  for (const k of ['slug', 'title', 'seoTitle', 'description', 'eyebrow', 'lede', 'datePublished'])
    if (!fm[k]) fail(where, `front matter needs "${k}"`);
  if (fm.slug !== slug) fail(where, `slug "${fm.slug}" must match the file name`);
  if (!ISO.test(fm.datePublished)) fail(where, 'datePublished must be YYYY-MM-DD');
  const dateModified = fm.dateModified || fm.datePublished;
  if (!ISO.test(dateModified)) fail(where, 'dateModified must be YYYY-MM-DD');
  if (fm.seoTitle.length > 60) fail(where, `seoTitle is ${fm.seoTitle.length} chars (max 60)`);
  if (fm.description.length > 160) fail(where, `description is ${fm.description.length} chars (max 160)`);
  const related = (fm.related ?? '')
    .replace(/^\[|\]$/g, '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean) as Page[];
  const { blocks, faq } = parseBody(body, where);
  if (!blocks.some((b) => b.t === 'h2')) fail(where, 'needs at least one ## section');
  const words = fmtWords(blocks, faq);
  return {
    page: `art-${slug}` as ArticlePageKey,
    slug,
    path: `/blog/${slug}`,
    title: fm.title,
    seoTitle: fm.seoTitle,
    description: fm.description,
    eyebrow: fm.eyebrow,
    lede: fm.lede,
    datePublished: fm.datePublished,
    dateModified,
    related,
    blocks,
    faq,
    readTime: `${Math.max(1, Math.round(words / 220))} min read`,
  };
}

/** Sort order for every list: newest first. */
export const byNewest = (x: ArticleMeta, y: ArticleMeta) => (x.datePublished < y.datePublished ? 1 : -1);

export const articleMeta = (a: Article): ArticleMeta => ({
  page: a.page,
  path: a.path,
  title: a.title,
  seoTitle: a.seoTitle,
  description: a.description,
  eyebrow: a.eyebrow,
  datePublished: a.datePublished,
  dateModified: a.dateModified,
  readTime: a.readTime,
});

/** SEO route for an article, in the shape of a seo/routes.json entry. */
export const articleRoute = (a: ArticleMeta) => ({
  page: a.page as Page,
  path: a.path,
  title: a.seoTitle,
  description: a.description,
  ogType: 'article',
  kind: 'blogpost' as const,
  datePublished: a.datePublished,
  dateModified: a.dateModified,
  breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: plain(a.title) }],
});
