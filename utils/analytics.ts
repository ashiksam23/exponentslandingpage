/**
 * Analytics. Synchronous, never throws.
 * Forwards to Vercel Analytics (@vercel/analytics) or Plausible (window.plausible) when present.
 * Logs to the console in development only.
 */

import { track as vercelTrack } from '@vercel/analytics';

type AnalyticsEventProperties = Record<string, unknown>;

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
