/**
 * Client-side head updates on navigation. The same data (seo/routes.json) is prerendered
 * into each route's HTML by scripts/postbuild.mjs, so crawlers see it without JS.
 */
import routes from '../seo/routes.json';
import type { Page } from '../types';
import { getPageFromPath } from './router';
import { LIVE_ARTICLES } from 'virtual:articles';
import { articleRoute } from '../content/articles/parse';

export type SeoKind = 'home' | 'hub' | 'industry' | 'solution' | 'service' | 'article' | 'blogpost' | 'tool' | 'page';

export interface SeoBreadcrumb {
  name: string;
  /** Omit for a crumb with no page of its own (e.g. 'Resources'). The last crumb is the page itself. */
  path?: string;
}

export interface SeoRoute {
  page: Page;
  path: string;
  title: string;
  description: string;
  ogType?: string;
  /** Drives the JSON-LD graph in scripts/postbuild.mjs. */
  kind: SeoKind;
  /** Content JSON for postbuild (JSON-LD, llms-full.txt), e.g. 'content/industries/ca-firms-india.json'. */
  content?: string;
  image?: string;
  datePublished?: string;
  /** Required on every indexable route (postbuild fails without it). Sitemap lastmod. */
  dateModified?: string;
  breadcrumb?: SeoBreadcrumb[];
  /** Postbuild only: Markdown article dated after this build. No HTML is written and it is not indexed. */
  scheduled?: boolean;
}

export const SITE_URL = 'https://www.exponentos.com';
export const DEFAULT_OG_IMAGE = '/og-image.png';
export const SEO_ROUTES = [...(routes as SeoRoute[]), ...LIVE_ARTICLES.map(articleRoute)];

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

/** PageHeader breadcrumbs for a routed page, from seo/routes.json. */
export function breadcrumbsFor(page: Page): { label: string; to?: Page }[] {
  const crumbs = getSeoRoute(page)?.breadcrumb ?? [];
  return crumbs.map((c, i) => ({
    label: c.name,
    to: c.path && i < crumbs.length - 1 ? getPageFromPath(c.path) : undefined,
  }));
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
