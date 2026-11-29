import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/layout/Header';
import { StickyCTA } from './components/layout/StickyCTA';
import { Footer } from './components/sections/Footer';
import { Home } from './components/pages/Home';
import { PAGE_LOADERS, navigate, prefersReducedMotion, useCurrentPage } from './lib/router';
import { applySeo } from './lib/seo';
import { Analytics } from './utils/analytics';

// Route-level code splitting: every non-home page is its own chunk (loaders shared with prefetch()).
const BlogPost = lazy(() => PAGE_LOADERS.blueprint().then((m) => ({ default: m.BlogPost })));
const CaseStudies = lazy(() => PAGE_LOADERS.casestudies().then((m) => ({ default: m.CaseStudies })));
const Blog = lazy(() => PAGE_LOADERS.blog().then((m) => ({ default: m.Blog })));
const PostSovereignty = lazy(() => PAGE_LOADERS['post-sovereignty']().then((m) => ({ default: m.PostSovereignty })));
const PostCoS = lazy(() => PAGE_LOADERS['post-cos']().then((m) => ({ default: m.PostCoS })));
const CockpitRule = lazy(() => PAGE_LOADERS['cockpit-rule']().then((m) => ({ default: m.CockpitRule })));
const NotFound = lazy(() => PAGE_LOADERS.notfound().then((m) => ({ default: m.NotFound })));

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

function App() {
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document === 'undefined' ? true : document.documentElement.classList.contains('dark')
  );
  const currentPage = useCurrentPage();
  const isFirstRender = useRef(true);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('theme', next ? 'dark' : 'light');
      } catch {
        /* storage unavailable */
      }
      return next;
    });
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

  let page: React.ReactNode;
  switch (currentPage) {
    case 'home':
      page = <Home />;
      break;
    case 'blueprint':
      page = <BlogPost onNavigate={navigate} />;
      break;
    case 'casestudies':
      page = <CaseStudies onNavigate={navigate} />;
      break;
    case 'blog':
      page = <Blog onNavigate={navigate} />;
      break;
    case 'post-sovereignty':
      page = <PostSovereignty onNavigate={navigate} />;
      break;
    case 'post-cos':
      page = <PostCoS onNavigate={navigate} />;
      break;
    case 'cockpit-rule':
      page = <CockpitRule onNavigate={navigate} />;
      break;
    default:
      page = <NotFound />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header
        isDark={isDark}
        toggleTheme={toggleTheme}
        onNavigate={navigate}
        currentPage={currentPage}
      />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-screen" />}>{page}</Suspense>
      </main>
      <Footer />
      <StickyCTA />
    </MotionConfig>
  );
}

export default App;
