/**
 * Markdown articles (content/articles/<slug>.md), each published at /blog/<slug> on its datePublished.
 *
 * - Front matter: slug, title, seoTitle (<= 60 incl. " | ExponentOS"), description (<= 160), eyebrow, lede,
 *   datePublished (YYYY-MM-DD), dateModified?, related: [page keys].
 * - Body: a small Markdown subset: ## / ### headings, paragraphs, "- " and "1. " lists, **bold**, [text](/path),
 *   pipe tables, {{proof:<id>}} on its own line, a :::takeaways ... ::: box, and a final "## FAQ" section of
 *   "### Question?" items. HTML comments (<!-- ... -->) are dropped (writers keep LinkedIn copy and sources there).
 * - Scheduling: an article is live when datePublished <= the build date (__BUILD_DATE__), or on preview builds.
 *   A daily job (exponentos-seo-agent/publish_scheduled.sh) rebuilds the site the morning an article is due.
 * - Validated at module load, so a bad article fails the build: slugs, dates, lengths, proof ids, links, prices.
 */
import type { ArticlePageKey, Page } from '../../types';
import { getPageFromPath } from '../../lib/router';
import { PROOF_BY_ID } from '../index';
import { ARTICLE_SLUGS } from './slugs';

export type Inline = string;
export type Block =
  | { t: 'h2'; id: string; text: Inline }
  | { t: 'h3'; text: Inline }
  | { t: 'p'; text: Inline }
  | { t: 'ul' | 'ol'; items: Inline[] }
  | { t: 'table'; head: Inline[]; rows: Inline[][] }
  | { t: 'proof'; id: string }
  | { t: 'takeaways'; items: Inline[] };

export interface Article {
  page: ArticlePageKey;
  slug: string;
  path: string;
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  lede: string;
  datePublished: string;
  dateModified: string;
  related: Page[];
  blocks: Block[];
  faq: { q: Inline; a: Inline[] }[];
  readTime: string;
  live: boolean;
}

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const PRICE = [/\$\s?\d/, /\bUSD\s?\d/i, /₹\s?\d/, /\bINR\s?\d/i, /\bfrom \$/i, /\/mo\b/, /48 hours/i];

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

/** Internal link targets used in an inline string. */
const linksIn = (s: string) => [...s.matchAll(/\[(.+?)\]\((.+?)\)/g)].map((m) => m[2]);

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

const RAW = import.meta.glob('./*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function load(): Article[] {
  const files = Object.keys(RAW).map((k) => k.replace('./', '').replace(/\.md$/, ''));
  for (const s of ARTICLE_SLUGS) if (!files.includes(s)) fail(`${s}.md`, 'listed in slugs.ts but the file is missing');
  for (const f of files) if (!(ARTICLE_SLUGS as readonly string[]).includes(f)) fail(`${f}.md`, 'file is not listed in slugs.ts');

  const list = files.map((slug): Article => {
    const where = `${slug}.md`;
    const [fm, body] = parseFrontMatter(RAW[`./${slug}.md`], where);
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
      live: __SHOW_SCHEDULED__ || fm.datePublished <= __BUILD_DATE__,
    };
  });

  // Cross-checks: proof ids, related pages, links (never to an article published later), prices.
  const byPath = new Map(list.map((a) => [a.path, a]));
  for (const a of list) {
    const where = `${a.slug}.md`;
    for (const p of a.related) if (getPageFromPath(pathOfPage(p)) === 'notfound') fail(where, `related page "${p}" does not exist`);
    const inlines: string[] = [];
    for (const b of a.blocks) {
      if (b.t === 'proof' && !PROOF_BY_ID[b.id]) fail(where, `unknown proof id "${b.id}"`);
      if ('text' in b) inlines.push(b.text);
      if ('items' in b) inlines.push(...b.items);
      if ('rows' in b) inlines.push(...b.head, ...b.rows.flat());
    }
    for (const f of a.faq) inlines.push(f.q, ...f.a);
    for (const href of inlines.flatMap(linksIn)) {
      if (/^https?:/.test(href)) continue;
      const path = href.split('#')[0];
      if (getPageFromPath(path) === 'notfound') fail(where, `link to unknown page "${href}"`);
      const target = byPath.get(path);
      if (target && target.datePublished > a.datePublished) fail(where, `links to ${path}, which publishes later (${target.datePublished})`);
    }
    const text = JSON.stringify(a);
    for (const re of PRICE) if (re.test(text)) fail(where, `price-like text matched ${re}`);
  }
  return list.sort((x, y) => (x.datePublished < y.datePublished ? 1 : -1));
}

// Lazy import of PAGE_TO_PATH would be circular through the router's type-only import; resolve paths here.
import { PAGE_TO_PATH } from '../../lib/router';
function pathOfPage(p: Page): string {
  return PAGE_TO_PATH[p] ?? '/__missing__';
}

/** Every article, newest first (including scheduled ones). */
export const ARTICLES: Article[] = load();
/** Articles live in this build, newest first. */
export const LIVE_ARTICLES: Article[] = ARTICLES.filter((a) => a.live);
export const ARTICLE_BY_PAGE = Object.fromEntries(ARTICLES.map((a) => [a.page, a])) as Record<ArticlePageKey, Article>;

/** SEO routes for postbuild and lib/seo.ts. Scheduled articles carry `scheduled: true` (no HTML, not indexed). */
export const ARTICLE_ROUTES = ARTICLES.map((a) => ({
  page: a.page as Page,
  path: a.path,
  title: a.seoTitle,
  description: a.description,
  ogType: 'article',
  kind: 'blogpost' as const,
  datePublished: a.datePublished,
  dateModified: a.dateModified,
  breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: plain(a.title) }],
  ...(a.live ? {} : { scheduled: true }),
}));

/** FAQ as plain text, for FAQPage JSON-LD. */
export const ARTICLE_FAQ_TEXT: Record<string, { question: string; answer: string }[]> = Object.fromEntries(
  LIVE_ARTICLES.filter((a) => a.faq.length).map((a) => [a.page, a.faq.map((f) => ({ question: plain(f.q), answer: plain(f.a.join(' ')) }))])
);
