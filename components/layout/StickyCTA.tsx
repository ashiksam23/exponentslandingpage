import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../../constants';
import { useCurrentPage } from '../../lib/router';
import { usePresence } from '../../lib/usePresence';
import { CtaLink } from '../ui/CtaLink';

const STORAGE_KEY = 'stickyCtaDismissed';
/** Home: hide while any of these is on screen. */
const HOME_BLOCKERS = ['hero', 'engagement', 'final-cta'];
/** Other pages: hide while the footer CTA band is on screen. */
const PAGE_BLOCKERS = ['final-cta'];
/** Risk check: also hide while someone is answering it or reading their result (the result has its own CTA). */
const RISK_CHECK_BLOCKERS = ['risk-check', 'final-cta'];
const SCROLL_THRESHOLD = 600;
const LOOKUP_TIMEOUT_MS = 1000;

function readDismissed(): boolean {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export const StickyCTA: React.FC = () => {
  const currentPage = useCurrentPage();
  const [dismissed, setDismissed] = useState<boolean>(readDismissed);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    if (dismissed || currentPage === 'notfound') return;

    const isHome = currentPage === 'home';
    const ids = isHome ? HOME_BLOCKERS : currentPage === 'handover-check' ? RISK_CHECK_BLOCKERS : PAGE_BLOCKERS;
    const intersecting = new Map<string, boolean>();
    let pastThreshold = isHome; // home uses #hero instead of a scroll threshold
    let heroFound = !isHome;
    let cancelled = false;

    const recompute = () => {
      if (cancelled) return;
      const blocked = ids.some((id) => intersecting.get(id));
      // On home, stay hidden until #hero has been found and observed.
      setVisible(heroFound && pastThreshold && !blocked);
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) intersecting.set(entry.target.id, entry.isIntersecting);
      recompute();
    });

    // Elements may mount late (lazy pages, Suspense): poll for up to 1s.
    const observed = new Set<string>();
    const start = performance.now();
    let pollFrame = 0;
    const lookup = () => {
      for (const id of ids) {
        if (observed.has(id)) continue;
        const el = document.getElementById(id);
        if (el) {
          observed.add(id);
          if (id === 'hero') {
            heroFound = true;
            intersecting.set(id, true); // assume visible until the first callback says otherwise
          }
          observer.observe(el);
        }
      }
      if (observed.size < ids.length && performance.now() - start < LOOKUP_TIMEOUT_MS) {
        pollFrame = window.requestAnimationFrame(lookup);
      } else if (isHome && !heroFound) {
        // No hero on this render: fall back to the scroll threshold.
        heroFound = true;
        pastThreshold = window.scrollY > SCROLL_THRESHOLD;
        attachScroll();
        recompute();
      }
    };

    let scrollFrame = 0;
    let scrollAttached = false;
    const onScroll = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        pastThreshold = window.scrollY > SCROLL_THRESHOLD;
        recompute();
      });
    };
    function attachScroll() {
      if (scrollAttached) return;
      scrollAttached = true;
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (!isHome) {
      pastThreshold = window.scrollY > SCROLL_THRESHOLD;
      attachScroll();
    }
    lookup();
    recompute();

    return () => {
      cancelled = true;
      observer.disconnect();
      window.cancelAnimationFrame(pollFrame);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      if (scrollAttached) window.removeEventListener('scroll', onScroll);
    };
  }, [currentPage, dismissed]);

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* storage unavailable: dismiss for this page view only */
    }
    setDismissed(true);
  };

  const { present, props: presence } = usePresence(visible && !dismissed, { durationMs: 250, offsetY: 12 });

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 md:justify-end md:px-6 print:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      {present && (
        <aside
          {...presence}
          aria-label="Book a call"
          className="pointer-events-auto flex items-center gap-3 rounded-full border border-line bg-surface/90 py-1.5 pl-4 pr-1.5 shadow-xl shadow-black/10 backdrop-blur-md dark:shadow-black/40"
        >
          <p className="whitespace-nowrap text-small text-fg">
            Is your admin leaving?
            <span className="hidden text-muted sm:inline"> · Free 20-minute check</span>
          </p>
          <CtaLink source="sticky" size="sm" className="rounded-full">
            {SITE_CONFIG.ctaShort}
          </CtaLink>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors duration-fast ease-premium hover:bg-surface-2 hover:text-fg"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </aside>
      )}
    </div>
  );
};
