/**
 * Minimal path router. No React Router.
 *
 * - navigate(page, {hash})  pushState + 'exponent:navigate' event
 * - useCurrentPage()        hook that re-renders on navigate / back / forward
 * - scrollToSection(id)     smooth-scroll on home, otherwise navigate home with a hash
 * - PAGE_LOADERS / prefetch lazy chunk loaders, shared with App.tsx's React.lazy
 *
 * Adding a page: add it to the Page union (types.ts), ROUTES + PAGE_TO_PATH + PAGE_LOADERS here,
 * an entry in seo/routes.json, and a case in lib/renderPage.tsx (+ lazy/eager components in App.tsx and
 * entry-server.tsx). Industry / solution pages need only a content JSON (registered in
 * content/index.ts and content/loaders.ts): they share the IndustryPage / SolutionPage template chunks.
 */
import { useEffect, useState } from 'react';
import { ARTICLE_LOADERS, ROUTED_SLUGS } from 'virtual:articles';
import type { ArticlePageKey, IndustryPageKey, Page, SolutionPageKey } from '../types';
import { LANDING_LOADERS } from '../content/loaders';

const ARTICLE_PATHS = Object.fromEntries(ROUTED_SLUGS.map((s) => [`art-${s}`, `/blog/${s}`])) as Record<ArticlePageKey, string>;
export const isArticlePage = (p: string): p is ArticlePageKey => p.startsWith('art-');

export const NAVIGATE_EVENT = 'exponent:navigate';

export const PAGE_TO_PATH: Record<Page, string> = {
  home: '/',
  industries: '/industries',
  'ind-accounting': '/industries/accounting-firms',
  'ind-ca-india': '/industries/ca-firms-india',
  'ind-professional-services': '/industries/professional-services',
  solutions: '/solutions',
  'sol-ops-seat': '/solutions/operations-seat',
  'sol-audit': '/solutions/audit-compliance-automation',
  'sol-whatsapp': '/solutions/whatsapp-ai-desk',
  'sol-cos': '/solutions/ai-chief-of-staff',
  'sol-vcfo': '/solutions/virtual-cfo-reporting',
  'sol-review': '/solutions/independent-ai-review',
  'sol-knowledge': '/solutions/expert-knowledge-capture',
  'how-we-work': '/how-we-work',
  customers: '/customer-stories',
  ...ARTICLE_PATHS,
  blueprint: '/blueprint',
  blog: '/blog',
  'post-sovereignty': '/blog/operational-sovereignty',
  'post-cos': '/blog/ai-chief-of-staff',
  'cockpit-rule': '/cockpit-rule',
  'handover-check': '/handover-risk-check',
  privacy: '/privacy',
  terms: '/terms',
  notfound: '/404',
};

/** path -> Page. vercel.json 301s /playbooks to /solutions and /case-studies to /customers. */
export const ROUTES: Record<string, Page> = {
  ...Object.fromEntries(
    (Object.entries(PAGE_TO_PATH) as [Page, string][]).filter(([p]) => p !== 'notfound').map(([p, path]) => [path, p])
  ),
  '/playbooks': 'solutions',
  '/case-studies': 'customers',
};

export function getPageFromPath(pathname: string): Page {
  let p = pathname || '/';
  if (p.length > 1 && p.endsWith('/')) p = p.replace(/\/+$/, '') || '/';
  if (p.endsWith('.html')) p = p.slice(0, -5) || '/';
  if (p === '/index') p = '/';
  return ROUTES[p] ?? 'notfound';
}

/** Set by entry-server.tsx before renderToString (synchronous, so a module variable is safe). */
let serverPage: Page | null = null;
export function setServerPage(page: Page | null): void {
  serverPage = page;
}

function currentPage(): Page {
  if (typeof window === 'undefined') return serverPage ?? 'home';
  return getPageFromPath(window.location.pathname);
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export function navigate(page: Page, opts?: { hash?: string }): void {
  const hash = opts?.hash ? '#' + opts.hash.replace(/^#/, '') : '';
  const url = PAGE_TO_PATH[page] + hash;
  if (window.location.pathname + window.location.hash !== url) {
    window.history.pushState({}, '', url);
  }
  window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT, { detail: { page, hash: opts?.hash } }));
}

/** Server-safe: pass the prerendered page on the server; on the client the URL decides. */
export function useCurrentPage(initialPage?: Page): Page {
  const [page, setPage] = useState<Page>(() =>
    typeof window === 'undefined' ? initialPage ?? currentPage() : currentPage()
  );
  useEffect(() => {
    const update = () => setPage(currentPage());
    window.addEventListener('popstate', update);
    window.addEventListener(NAVIGATE_EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(NAVIGATE_EVENT, update);
    };
  }, []);
  return page;
}

export function scrollToSection(id: string): void {
  const cleanId = id.replace(/^#/, '');
  if (currentPage() === 'home') {
    const el = document.getElementById(cleanId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      window.history.replaceState({}, '', '/#' + cleanId);
      return;
    }
  }
  navigate('home', { hash: cleanId });
}

type Loader = () => Promise<unknown>;

// Template + this page's own copy, fetched in parallel.
export const loadIndustry = (page: IndustryPageKey) =>
  Promise.all([import('../components/templates/IndustryPage'), LANDING_LOADERS[page]()]);
export const loadSolution = (page: SolutionPageKey) =>
  Promise.all([import('../components/templates/SolutionPage'), LANDING_LOADERS[page]()]);
export const loadHowWeWork = () => Promise.all([import('../components/pages/HowWeWork'), LANDING_LOADERS['how-we-work']()]);
export const loadArticle = (page: ArticlePageKey) => Promise.all([import('../components/pages/Article'), ARTICLE_LOADERS[page]!()]);
const loadHub = () => import('../components/templates/HubPage');

export const PAGE_LOADERS = {
  industries: loadHub,
  solutions: loadHub,
  'ind-accounting': () => loadIndustry('ind-accounting'),
  'ind-ca-india': () => loadIndustry('ind-ca-india'),
  'ind-professional-services': () => loadIndustry('ind-professional-services'),
  'sol-ops-seat': () => loadSolution('sol-ops-seat'),
  'sol-audit': () => loadSolution('sol-audit'),
  'sol-whatsapp': () => loadSolution('sol-whatsapp'),
  'sol-cos': () => loadSolution('sol-cos'),
  'sol-vcfo': () => loadSolution('sol-vcfo'),
  'sol-review': () => loadSolution('sol-review'),
  'sol-knowledge': () => loadSolution('sol-knowledge'),
  'how-we-work': loadHowWeWork,
  customers: () => import('../components/pages/Customers'),
  ...(Object.fromEntries(ROUTED_SLUGS.map((s) => [`art-${s}`, () => loadArticle(`art-${s}`)])) as Record<ArticlePageKey, Loader>),
  blueprint: () => import('../components/pages/BlogPost'),
  blog: () => import('../components/pages/Blog'),
  'post-sovereignty': () => import('../components/pages/PostSovereignty'),
  'post-cos': () => import('../components/pages/PostCoS'),
  'cockpit-rule': () => import('../components/pages/CockpitRule'),
  'handover-check': () => import('../components/pages/HandoverCheck'),
  privacy: () => import('../components/pages/Legal'),
  terms: () => import('../components/pages/Legal'),
  notfound: () => import('../components/pages/NotFound'),
} satisfies Record<Exclude<Page, 'home'>, Loader>;

const prefetched = new Set<Page>();

/** Warm a page's chunk (on hover / focus). Safe to call repeatedly. */
export function prefetch(page: Page): void {
  if (page === 'home' || prefetched.has(page)) return;
  prefetched.add(page);
  PAGE_LOADERS[page]().catch(() => prefetched.delete(page));
}
