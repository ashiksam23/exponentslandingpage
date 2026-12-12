/**
 * Analytics. Synchronous, never throws.
 * Forwards to Vercel Analytics (@vercel/analytics) or Plausible (window.plausible) when present.
 * Logs to the console in development only.
 */

import { track as vercelTrack } from '@vercel/analytics';

type AnalyticsEventProperties = Record<string, unknown>;

/**
 * First-party counter (Cloudflare Worker `exponentos-metrics`): page views and booking clicks, so we can see
 * which pages lead to calls (Vercel custom events need a Pro plan). Sends path, button and referrer host only:
 * no cookies, no identifiers; the Worker never stores IP addresses. Live site only.
 */
const COUNTER_URL = 'https://exponentos-metrics.exponentos-metrics.workers.dev/e';

function sendCount(t: 'pv' | 'cta', label?: string): void {
  try {
    if (!/^(www\.)?exponentos\.com$/.test(window.location.hostname) || !navigator.sendBeacon) return;
    const body = JSON.stringify({
      t,
      p: window.location.pathname,
      l: label,
      r: t === 'pv' ? document.referrer || undefined : undefined,
    });
    navigator.sendBeacon(COUNTER_URL, new Blob([body], { type: 'text/plain' }));
  } catch {
    /* counting must never break the page */
  }
}

let mailtoListener = false;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, unknown> }) => void;
  }
}

class AnalyticsService {
  private static instance: AnalyticsService;
  private isDev: boolean;

  private constructor() {
    this.isDev = !!import.meta.env.DEV;
  }

  public static getInstance(): AnalyticsService {
    if (!AnalyticsService.instance) {
      AnalyticsService.instance = new AnalyticsService();
    }
    return AnalyticsService.instance;
  }

  /**
   * Track an event.
   * @param eventName snake_case event name, e.g. 'cta_click'
   */
  public track(eventName: string, properties?: AnalyticsEventProperties): void {
    try {
      if (this.isDev) {
        console.log(`[analytics] ${eventName}`, properties ?? {});
      }
      if (typeof window === 'undefined') return;
      if (eventName === 'page_view') {
        sendCount('pv');
        if (!mailtoListener) {
          mailtoListener = true;
          // Email links count as a contact click too.
          document.addEventListener('click', (e) => {
            const a = (e.target as Element | null)?.closest?.('a[href^="mailto:"]');
            if (a) sendCount('cta', 'email');
          });
        }
      } else if (eventName === 'cta_click') {
        sendCount('cta', String(properties?.source ?? 'cta'));
      }
      // Page views are tracked automatically by inject(); only forward custom events.
      // (Custom events need a Vercel Pro plan; on Hobby this call is a harmless no-op.)
      if (eventName !== 'page_view') {
        vercelTrack(eventName, properties as Record<string, string | number | boolean | null> | undefined);
      }
      if (typeof window.plausible === 'function') {
        window.plausible(eventName, properties ? { props: properties } : undefined);
      }
    } catch {
      /* analytics must never break the page */
    }
  }

  /** Track a page view. */
  public pageView(pagePath: string): void {
    this.track('page_view', { path: pagePath });
  }
}

export const Analytics = AnalyticsService.getInstance();

/** Convenience function form of Analytics.track. */
export const track = (event: string, props?: AnalyticsEventProperties): void => Analytics.track(event, props);
