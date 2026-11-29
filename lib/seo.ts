/**
 * Client-side head updates on navigation. The same data (seo/routes.json) is prerendered
 * into each route's HTML by scripts/postbuild.mjs, so crawlers see it without JS.
 */
import routes from '../seo/routes.json';
import type { Page } from '../types';

export interface SeoRoute {
  page: Page;
  path: string;
  title: string;
  description?: string;
  ogType?: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  breadcrumb?: string[];
}

export const SITE_URL = 'https://exponentos.com';
export const DEFAULT_OG_IMAGE = '/og-image.png';
export const SEO_ROUTES = routes as SeoRoute[];

const absolute = (p: string) => (p.startsWith('http') ? p : SITE_URL + (p === '/' ? '/' : p));

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

export function getSeoRoute(page: Page): SeoRoute | undefined {
  return SEO_ROUTES.find((r) => r.page === page);
}

export function applySeo(page: Page): void {
  if (typeof document === 'undefined') return;
  const route = getSeoRoute(page) ?? getSeoRoute('home');
  if (!route) return;

  const url = absolute(route.path);
  const image = absolute(route.image ?? DEFAULT_OG_IMAGE);
  const description = route.description ?? '';

  document.title = route.title;
  upsertMeta('name', 'description', description);
  upsertCanonical(url);
  upsertMeta('property', 'og:url', url);
  upsertMeta('property', 'og:title', route.title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:type', route.ogType ?? 'website');
  upsertMeta('property', 'og:image', image);
  upsertMeta('name', 'twitter:title', route.title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', image);

  const robots = document.head.querySelector('meta[name="robots"]');
  if (page === 'notfound') {
    upsertMeta('name', 'robots', 'noindex');
  } else if (robots) {
    robots.remove();
  }
}
