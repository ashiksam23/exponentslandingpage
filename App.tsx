import React, { Suspense, lazy, useCallback, useEffect, useRef } from 'react';
import { Header } from './components/layout/Header';
import { StickyCTA } from './components/layout/StickyCTA';
import { Footer } from './components/sections/Footer';
import { Home } from './components/pages/Home';
import type { Page } from './types';
import {
  PAGE_LOADERS,
  loadArticle,
  loadHowWeWork,
  loadIndustry,
  loadSolution,
  navigate,
  prefersReducedMotion,
  useCurrentPage,
} from './lib/router';
import { makeRenderPage, type RenderPage } from './lib/renderPage';
import { applySeo } from './lib/seo';
import { Analytics } from './utils/analytics';

/** One lazy component per page key, for templates whose copy is a separate chunk per page. */
function lazyPerPage<K extends Page>(load: (page: K) => Promise<React.ReactElement>): React.FC<{ page: K }> {
  const cache = new Map<K, React.LazyExoticComponent<React.FC>>();
  return ({ page }) => {
    let LazyPage = cache.get(page);
    if (!LazyPage) {
      LazyPage = lazy(() => load(page).then((element) => ({ default: () => element })));
      cache.set(page, LazyPage);
    }
    return <LazyPage />;
  };
}

// Route-level code splitting: every non-home page is its own chunk (loaders shared with prefetch()).
// Industry, solution and article pages share a template chunk each; their copy is one chunk per page.
const lazyRenderPage = makeRenderPage({
  Home,
  BlogPost: lazy(() => PAGE_LOADERS.blueprint().then((m) => ({ default: m.BlogPost }))),
  Blog: lazy(() => PAGE_LOADERS.blog().then((m) => ({ default: m.Blog }))),
  PostSovereignty: lazy(() => PAGE_LOADERS['post-sovereignty']().then((m) => ({ default: m.PostSovereignty }))),
  PostCoS: lazy(() => PAGE_LOADERS['post-cos']().then((m) => ({ default: m.PostCoS }))),
  CockpitRule: lazy(() => PAGE_LOADERS['cockpit-rule']().then((m) => ({ default: m.CockpitRule }))),
  HandoverCheck: lazy(() => PAGE_LOADERS['handover-check']().then((m) => ({ default: m.HandoverCheck }))),
  NotFound: lazy(() => PAGE_LOADERS.notfound().then((m) => ({ default: m.NotFound }))),
  Legal: lazy(() => PAGE_LOADERS.privacy().then((m) => ({ default: m.Legal }))),
  HowWeWork: lazy(() => loadHowWeWork().then(([m, content]) => ({ default: () => <m.HowWeWork content={content} /> }))),
  Customers: lazy(() => PAGE_LOADERS.customers().then((m) => ({ default: m.Customers }))),
  Article: lazyPerPage((page) => loadArticle(page).then(([m, article]) => <m.Article article={article.default} />)),
  IndustryPage: lazyPerPage((page) => loadIndustry(page).then(([m, content]) => <m.IndustryPage page={page} content={content} />)),
  SolutionPage: lazyPerPage((page) => loadSolution(page).then(([m, content]) => <m.SolutionPage page={page} content={content} />)),
  HubPage: lazy(() => PAGE_LOADERS.industries().then((m) => ({ default: m.HubPage }))),
});

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return;
  let frames = 0;
  const attempt = () => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    } else if (frames++ < 30) {
      requestAnimationFrame(attempt);
    }
  };
  attempt();
}

export interface AppProps {
  /** Server only: the page being prerendered (entry-server.tsx). */
  initialPage?: Page;
  /** Server only: an eager page switch. The client uses the lazy one. */
  renderPage?: RenderPage;
}

function App({ initialPage, renderPage = lazyRenderPage }: AppProps) {
  const currentPage = useCurrentPage(initialPage);
  const isFirstRender = useRef(true);

  // The theme lives on <html class="dark"> (set before paint by index.html). Nothing in render reads it,
  // so the prerendered markup matches the client on hydration.
  const toggleTheme = useCallback(() => {
    const next = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    applySeo(currentPage);
    Analytics.pageView(window.location.pathname);

    if (window.location.hash) {
      scrollToHash(window.location.hash);
    } else if (!isFirstRender.current) {
      window.scrollTo(0, 0);
    }

    if (!isFirstRender.current) {
      document.getElementById('main')?.focus({ preventScroll: true });
    }
    isFirstRender.current = false;
  }, [currentPage]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header toggleTheme={toggleTheme} onNavigate={navigate} currentPage={currentPage} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-screen" />}>{renderPage(currentPage)}</Suspense>
      </main>
      <Footer currentPage={currentPage} />
      <StickyCTA />
    </>
  );
}

export default App;
