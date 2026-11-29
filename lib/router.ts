/**
 * Minimal path router. No React Router.
 *
 * - navigate(page, {hash})  pushState + 'exponent:navigate' event
 * - useCurrentPage()        hook that re-renders on navigate / back / forward
 * - scrollToSection(id)     smooth-scroll on home, otherwise navigate home with a hash
 * - PAGE_LOADERS / prefetch lazy chunk loaders, shared with App.tsx's React.lazy
 *
 * Adding a page: add it to the Page union (types.ts), ROUTES + PAGE_TO_PATH + PAGE_LOADERS here,
 * an entry in seo/routes.json, and a lazy import in App.tsx.
 */
import { useEffect, useState } from 'react';
import type { Page } from '../types';

export const NAVIGATE_EVENT = 'exponent:navigate';

export const ROUTES: Record<string, Page> = {
  '/': 'home',
  '/blueprint': 'blueprint',
  '/playbooks': 'casestudies',
  '/case-studies': 'casestudies', // legacy; Vercel 301s this to /playbooks
  '/blog': 'blog',
  '/blog/operational-sovereignty': 'post-sovereignty',
  '/blog/ai-chief-of-staff': 'post-cos',
  '/cockpit-rule': 'cockpit-rule',
};

export const PAGE_TO_PATH: Record<Page, string> = {
  home: '/',
  blueprint: '/blueprint',
  casestudies: '/playbooks',
  blog: '/blog',
  'post-sovereignty': '/blog/operational-sovereignty',
  'post-cos': '/blog/ai-chief-of-staff',
  'cockpit-rule': '/cockpit-rule',
  notfound: '/404',
};

export function getPageFromPath(pathname: string): Page {
  let p = pathname || '/';
  if (p.length > 1 && p.endsWith('/')) p = p.replace(/\/+$/, '') || '/';
  if (p.endsWith('.html')) p = p.slice(0, -5) || '/';
  if (p === '/index') p = '/';
  return ROUTES[p] ?? 'notfound';
}

function currentPage(): Page {
  if (typeof window === 'undefined') return 'home';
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

export function useCurrentPage(): Page {
  const [page, setPage] = useState<Page>(currentPage);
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

export const PAGE_LOADERS = {
  blueprint: () => import('../components/pages/BlogPost'),
  casestudies: () => import('../components/pages/CaseStudies'),
  blog: () => import('../components/pages/Blog'),
  'post-sovereignty': () => import('../components/pages/PostSovereignty'),
  'post-cos': () => import('../components/pages/PostCoS'),
  'cockpit-rule': () => import('../components/pages/CockpitRule'),
  notfound: () => import('../components/pages/NotFound'),
} satisfies Record<Exclude<Page, 'home'>, Loader>;

const prefetched = new Set<Page>();

/** Warm a page's chunk (on hover / focus). Safe to call repeatedly. */
export function prefetch(page: Page): void {
  if (page === 'home' || prefetched.has(page)) return;
  prefetched.add(page);
  PAGE_LOADERS[page]().catch(() => prefetched.delete(page));
}
