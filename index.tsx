import './index.css';
import '@fontsource-variable/inter';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { PAGE_LOADERS, getPageFromPath } from './lib/router';
import { inject } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

async function boot(root: HTMLElement) {
  const page = getPageFromPath(window.location.pathname);
  // Prerendered HTML for a different page (e.g. a host serving index.html for an unknown path): render fresh.
  if (root.hasChildNodes() && root.dataset.page !== page) {
    root.textContent = '';
  }
  if (root.hasChildNodes()) {
    // Prerendered by scripts/postbuild.mjs: load this route's chunk first, then hydrate. If the lazy page
    // still suspends for a tick, React keeps the server HTML inside <Suspense> until it resolves.
    const loader = (PAGE_LOADERS as Record<string, (() => Promise<unknown>) | undefined>)[page];
    try {
      await loader?.();
    } catch {
      /* chunk failed: hydrate anyway; Suspense keeps the server HTML */
    }
    ReactDOM.hydrateRoot(root, app);
  } else {
    // Dev server (no prerender).
    ReactDOM.createRoot(root).render(app);
  }
}

void boot(rootElement);

// Vercel Web Analytics (page views, incl. client-side navigation) and Speed Insights (real-user Core Web Vitals).
// Both no-op in development.
inject();
injectSpeedInsights();
