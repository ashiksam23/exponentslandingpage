/**
 * Markdown articles (content/articles/<slug>.md), each published at /blog/<slug> on its datePublished.
 *
 * BUILD / PRERENDER ONLY. This registry holds every article, scheduled ones included, so nothing the browser
 * loads may import it (import types and `plain` from ./parse, published articles from 'virtual:articles').
 * postbuild fails the build if a scheduled article reaches dist/.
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
import type { ArticlePageKey } from '../../types';
import { PAGE_TO_PATH, getPageFromPath } from '../../lib/router';
import { PROOF_BY_ID } from '../shared';
import { type Article, articleRoute, byNewest, parseArticle, plain } from './parse';
import { ARTICLE_SLUGS } from './slugs';

const PRICE = [/\$\s?\d/, /\bUSD\s?\d/i, /₹\s?\d/, /\bINR\s?\d/i, /\bfrom \$/i, /\/mo\b/, /48 hours/i];

function fail(where: string, msg: string): never {
  throw new Error(`[articles] ${where}: ${msg}`);
}

/** Internal link targets used in an inline string. */
const linksIn = (s: string) => [...s.matchAll(/\[(.+?)\]\((.+?)\)/g)].map((m) => m[2]);

const RAW = import.meta.glob('./*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function load(): Article[] {
  const files = Object.keys(RAW).map((k) => k.replace('./', '').replace(/\.md$/, ''));
  for (const s of ARTICLE_SLUGS) if (!files.includes(s)) fail(`${s}.md`, 'listed in slugs.ts but the file is missing');
  for (const f of files) if (!(ARTICLE_SLUGS as readonly string[]).includes(f)) fail(`${f}.md`, 'file is not listed in slugs.ts');

  const list = files.map((slug) => parseArticle(slug, RAW[`./${slug}.md`]));

  // Cross-checks: proof ids, related pages, links (never to an article published later), prices.
  const byPath = new Map(list.map((a) => [a.path, a]));
  for (const a of list) {
    const where = `${a.slug}.md`;
    for (const p of a.related) {
      const path = PAGE_TO_PATH[p] ?? '/__missing__';
      if (getPageFromPath(path) === 'notfound') fail(where, `related page "${p}" does not exist`);
      const target = byPath.get(path);
      if (target && target.datePublished > a.datePublished) fail(where, `relates to ${path}, which publishes later (${target.datePublished})`);
    }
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
  return list.sort(byNewest);
}

const isLive = (a: Article) => __SHOW_SCHEDULED__ || a.datePublished <= __BUILD_DATE__;

const ARTICLES: Article[] = load();
const LIVE_ARTICLES = ARTICLES.filter(isLive);

/** Articles live in this build, by page. */
export const LIVE_ARTICLE_BY_PAGE: Partial<Record<ArticlePageKey, Article>> = Object.fromEntries(
  LIVE_ARTICLES.map((a) => [a.page, a])
);

/** SEO routes for postbuild. Scheduled articles carry `scheduled: true` (no HTML, not indexed). */
export const ARTICLE_ROUTES = ARTICLES.map((a) => ({ ...articleRoute(a), ...(isLive(a) ? {} : { scheduled: true }) }));

/** FAQ as plain text, for FAQPage JSON-LD. */
export const ARTICLE_FAQ_TEXT: Record<string, { question: string; answer: string }[]> = Object.fromEntries(
  LIVE_ARTICLES.filter((a) => a.faq.length).map((a) => [a.page, a.faq.map((f) => ({ question: plain(f.q), answer: plain(f.a.join(' ')) }))])
);
