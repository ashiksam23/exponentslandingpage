/**
 * Analytics. Synchronous, never throws.
 * Forwards to Vercel Analytics (window.va) or Plausible (window.plausible) when present.
 * Logs to the console in development only.
 */

type AnalyticsEventProperties = Record<string, unknown>;

declare global {
  interface Window {
    va?: (event: string, payload?: Record<string, unknown>) => void;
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
      if (typeof window.va === 'function') {
        window.va('event', { name: eventName, data: properties });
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
