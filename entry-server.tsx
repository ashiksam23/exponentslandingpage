/**
 * SSR entry for the build-time prerender (not a runtime server). Built by
 * `vite build --ssr entry-server.tsx --outDir dist-ssr` and imported by scripts/postbuild.mjs, which
 * injects render(path) into each route's HTML so crawlers that don't run JS (GPTBot, ClaudeBot,
 * PerplexityBot) see the full body.
 *
 * Every page is imported EAGERLY here: renderToString cannot resolve React.lazy. Page copy comes from the
 * validated registries (the client loads the same files as one chunk per page).
 * Also re-exports the validated content registries so postbuild builds JSON-LD / llms.txt from the same
 * data the pages render.
 */
import React from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './App';
import { getPageFromPath, setServerPage } from './lib/router';
import { makeRenderPage } from './lib/renderPage';
import { Home } from './components/pages/Home';
import { BlogPost, FAQ as BLUEPRINT_FAQ } from './components/pages/BlogPost';
import { Blog } from './components/pages/Blog';
import { PostSovereignty, FAQ as SOVEREIGNTY_FAQ } from './components/pages/PostSovereignty';
import { PostCoS, FAQ as COS_FAQ } from './components/pages/PostCoS';
import { CockpitRule } from './components/pages/CockpitRule';
import { HandoverCheck } from './components/pages/HandoverCheck';
import { NotFound } from './components/pages/NotFound';
import { HowWeWork } from './components/pages/HowWeWork';
import { Customers } from './components/pages/Customers';
import { Article } from './components/pages/Article';
import { ARTICLE_FAQ_TEXT, LIVE_ARTICLE_BY_PAGE } from './content/articles';
import { CONTENT_BY_PAGE } from './content';
import { Legal } from './components/pages/Legal';
import { IndustryPage } from './components/templates/IndustryPage';
import { SolutionPage } from './components/templates/SolutionPage';
import { HubPage } from './components/templates/HubPage';

const eagerRenderPage = makeRenderPage({
  Home,
  BlogPost,
  Blog,
  PostSovereignty,
  PostCoS,
  CockpitRule,
  HandoverCheck,
  NotFound,
  Legal,
  HowWeWork: () => <HowWeWork content={CONTENT_BY_PAGE['how-we-work']} />,
  Customers,
  Article: ({ page }) => {
    const article = LIVE_ARTICLE_BY_PAGE[page];
    return article ? <Article article={article} /> : <NotFound />;
  },
  IndustryPage: ({ page }) => <IndustryPage page={page} content={CONTENT_BY_PAGE[page]} />,
  SolutionPage: ({ page }) => <SolutionPage page={page} content={CONTENT_BY_PAGE[page]} />,
  HubPage,
});

/** Render the app body for a URL path ('/404' renders the not-found page). */
export function render(path: string): string {
  const page = path === '/404' ? 'notfound' : getPageFromPath(path);
  setServerPage(page);
  try {
    return renderToString(<App initialPage={page} renderPage={eagerRenderPage} />);
  } finally {
    setServerPage(null);
  }
}

const toText = (node: React.ReactNode): string =>
  typeof node === 'string'
    ? node
    : renderToStaticMarkup(<>{node}</>)
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#x27;|&#39;/g, "'")
        .replace(/\s+/g, ' ')
        .trim();

/** FAQs shown on article pages (inline in their TSX), as plain text for FAQPage JSON-LD and llms-full.txt. */
export const ARTICLE_FAQS: Record<string, { question: string; answer: string }[]> = {
  ...Object.fromEntries(
  (
    [
      ['blueprint', BLUEPRINT_FAQ],
      ['post-sovereignty', SOVEREIGNTY_FAQ],
      ['post-cos', COS_FAQ],
    ] as [string, { q: string; a: React.ReactNode }[]][]
  ).map(([page, items]) => [page, items.map((i) => ({ question: i.q, answer: toText(i.a) }))])
  ),
  ...ARTICLE_FAQ_TEXT,
};

export { CONTENT_BY_PAGE, HUBS, PROOF, PROOF_BY_ID, ENGAGEMENT } from './content';
export { FAQ_ITEMS, SITE_CONFIG, INDUSTRY_LINKS, SOLUTION_LINKS, RESOURCE_LINKS } from './constants';
export { PAGE_TO_PATH } from './lib/router';
export { ARTICLE_ROUTES } from './content/articles';
