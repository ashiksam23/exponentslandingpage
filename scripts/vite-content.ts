/**
 * Vite plugin: content the browser needs, prepared at build time.
 *
 * - 'virtual:articles'        meta + lazy loaders for the PUBLISHED Markdown articles
 * - 'virtual:article/<slug>'  one published article, parsed (its own chunk)
 * - 'virtual:page-cards'      the few fields of each landing / hub page that link cards show
 *
 * Why not import the files: a raw .md in the bundle publishes scheduled articles early and exposes the writers'
 * HTML comments, and importing a page's JSON for its card pulls the whole page's copy into every other page.
 * Asking for a scheduled article fails the build.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { type Article, articleMeta, byNewest, parseArticle } from '../content/articles/parse';
import { proofIdsFor } from '../content/proofIds';
import type { HubContent, LandingContent, PageCardSource } from '../types';

const ARTICLES = 'virtual:articles';
const ARTICLE = 'virtual:article/';
const CARDS = 'virtual:page-cards';

export interface ContentPluginOptions {
  root: string;
  /** Is an article with this datePublished (YYYY-MM-DD) published in this build? */
  isLive: (datePublished: string) => boolean;
}

export function contentPlugin({ root, isLive }: ContentPluginOptions): Plugin {
  const articlesDir = resolve(root, 'content/articles');
  const articleFiles = () =>
    readdirSync(articlesDir)
      .filter((f) => f.endsWith('.md'))
      .map((f) => resolve(articlesDir, f));
  const parse = (file: string): Article => parseArticle(basename(file, '.md'), readFileSync(file, 'utf8'));

  const pageFiles = () => [
    ...['content/industries', 'content/solutions'].flatMap((dir) =>
      readdirSync(resolve(root, dir))
        .filter((f) => f.endsWith('.json'))
        .map((f) => resolve(root, dir, f))
    ),
    resolve(root, 'content/how-we-work.json'),
  ];
  const card = (file: string): [string, PageCardSource] => {
    const c = JSON.parse(readFileSync(file, 'utf8')) as LandingContent | HubContent;
    if (!('sections' in c)) return [c.page, { name: c.eyebrow, h1: c.h1, definition: c.definition }];
    return [c.page, { name: c.service.name, h1: c.h1, definition: c.definition, proofId: proofIdsFor(c)[0] }];
  };

  return {
    name: 'exponentos-content',
    resolveId(id) {
      if (id === ARTICLES || id === CARDS || id.startsWith(ARTICLE)) return '\0' + id;
    },
    load(resolved, options) {
      if (!resolved.startsWith('\0virtual:')) return;
      const id = resolved.slice(1);

      if (id === ARTICLES) {
        const files = articleFiles();
        files.forEach((f) => this.addWatchFile(f));
        const all = files.map(parse).sort(byNewest);
        const live = all.filter((a) => isLive(a.datePublished));
        // The prerender routes every article so links between scheduled ones can be checked. The browser only
        // learns the published slugs: any other /blog/<slug> is a 404 there.
        const slugs = (options?.ssr ? all : live).map((a) => a.slug);
        const loaders = live.map((a) => `${JSON.stringify(a.page)}: () => import(${JSON.stringify(ARTICLE + a.slug)})`);
        return [
          `export const ROUTED_SLUGS = ${JSON.stringify(slugs)};`,
          `export const LIVE_ARTICLES = ${JSON.stringify(live.map(articleMeta))};`,
          `export const ARTICLE_LOADERS = {${loaders.join(', ')}};`,
        ].join('\n');
      }

      if (id.startsWith(ARTICLE)) {
        const file = resolve(articlesDir, `${id.slice(ARTICLE.length)}.md`);
        this.addWatchFile(file);
        const article = parse(file);
        if (!isLive(article.datePublished)) this.error(`${article.slug} is scheduled for ${article.datePublished}`);
        return `export default ${JSON.stringify(article)};`;
      }

      if (id === CARDS) {
        const files = pageFiles();
        files.forEach((f) => this.addWatchFile(f));
        return `export const PAGE_CARDS = ${JSON.stringify(Object.fromEntries(files.map(card)))};`;
      }
    },
  };
}
