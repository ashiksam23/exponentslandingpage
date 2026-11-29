#!/usr/bin/env node
/**
 * Postbuild: prerender per-route <head> tags + JSON-LD into static HTML files and write sitemap.xml.
 * No dependencies. Runs after `vite build` (see package.json "build").
 *
 * Source of truth: seo/routes.json (titles, descriptions, dates) and content/faq.json (FAQPage).
 * The client updates the same tags on navigation via lib/seo.ts.
 *
 * Output: '/' -> dist/index.html, '/blog' -> dist/blog.html, '/blog/x' -> dist/blog/x.html,
 *         notfound -> dist/404.html (noindex). Vercel `cleanUrls` serves these at extensionless
 *         paths, and dist/404.html is served with a real 404 status (no catch-all rewrite).
 *
 * Caching note (vercel.json): /assets/(.*) is cached immutable for a year. That covers Vite's hashed
 * bundles AND the blog cover images in public/assets/blog, which are NOT hashed. They rarely change;
 * if one does, give it a new filename rather than overwriting it.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const SITE = 'https://exponentos.com';
const START = '<!--seo:start-->';
const END = '<!--seo:end-->';
const DEFAULT_IMAGE = '/og-image.png';
const BUILD_DATE = new Date().toISOString().slice(0, 10);

const fail = (msg) => {
  console.error(`[postbuild] ERROR: ${msg}`);
  process.exit(1);
};

const templatePath = resolve(dist, 'index.html');
if (!existsSync(templatePath)) fail('dist/index.html not found. Run vite build first.');
const template = readFileSync(templatePath, 'utf8');
const startIdx = template.indexOf(START);
const endIdx = template.indexOf(END);
if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) fail(`markers ${START} / ${END} missing in dist/index.html`);

const routes = JSON.parse(readFileSync(resolve(root, 'seo/routes.json'), 'utf8'));
const faq = JSON.parse(readFileSync(resolve(root, 'content/faq.json'), 'utf8'));

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const abs = (p) => (p.startsWith('http') ? p : SITE + (p === '/' ? '/' : p));
const urlFor = (route) => (route.path === '/' ? `${SITE}/` : SITE + route.path);
const headline = (title) => title.replace(/ \| ExponentOS$/, '');
const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const ORG_ID = `${SITE}/#organization`;
const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'ExponentOS',
  url: `${SITE}/`,
  logo: `${SITE}/logo.png`,
  // No sameAs until social profiles are confirmed (see constants.ts FOUNDER TO CONFIRM).
};

const breadcrumbList = (route) => {
  const names = route.breadcrumb ?? [];
  if (names.length < 2) return null;
  const items = names.map((name, i) => {
    const isLast = i === names.length - 1;
    let item;
    if (i === 0) item = `${SITE}/`;
    else if (isLast) item = urlFor(route);
    else if (name === 'Blog') item = `${SITE}/blog`;
    else item = undefined; // "Resources" has no page of its own
    return { '@type': 'ListItem', position: i + 1, name, ...(item ? { item } : {}) };
  });
  return { '@type': 'BreadcrumbList', itemListElement: items };
};

function structuredData(route) {
  const graph = [];
  if (route.page === 'home') {
    graph.push(
      organization,
      { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'ExponentOS', publisher: { '@id': ORG_ID } },
      {
        '@type': 'ProfessionalService',
        name: 'ExponentOS',
        slogan: "Stop being your company's admin department.",
        description: route.description,
        url: `${SITE}/`,
        image: abs(DEFAULT_IMAGE),
        provider: { '@id': ORG_ID },
        // Prices mirror PRICING_TIERS in constants.ts. Keep in sync.
        offers: { '@type': 'AggregateOffer', priceCurrency: 'USD', lowPrice: 550, highPrice: 3000, offerCount: 4 },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((q) => ({
          '@type': 'Question',
          name: q.question,
          acceptedAnswer: { '@type': 'Answer', text: q.answer },
        })),
      }
    );
  } else if (route.ogType === 'article') {
    graph.push({
      '@type': 'BlogPosting',
      headline: headline(route.title),
      description: route.description,
      image: abs(route.image ?? DEFAULT_IMAGE),
      ...(route.datePublished ? { datePublished: route.datePublished } : {}),
      dateModified: route.dateModified ?? route.datePublished,
      author: { '@type': 'Organization', name: 'ExponentOS', url: `${SITE}/` },
      publisher: { '@type': 'Organization', name: 'ExponentOS', logo: { '@type': 'ImageObject', url: `${SITE}/logo.png` } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': urlFor(route) },
    });
    const bc = breadcrumbList(route);
    if (bc) graph.push(bc);
  } else if (route.page === 'blog' || route.page === 'casestudies') {
    const bc = breadcrumbList(route);
    if (bc) graph.push(bc);
  }
  if (!graph.length) return '';
  return jsonLd({ '@context': 'https://schema.org', '@graph': graph });
}

function headTags(route) {
  const url = urlFor(route);
  const image = abs(route.image ?? DEFAULT_IMAGE);
  const desc = route.description ?? '';
  const alt = route.image ? headline(route.title) : "ExponentOS: Stop being your company's admin department.";
  const lines = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(desc)}" />`,
  ];
  if (route.page === 'notfound') lines.push('<meta name="robots" content="noindex" />');
  else lines.push(`<link rel="canonical" href="${esc(url)}" />`);
  lines.push(
    `<meta property="og:type" content="${esc(route.ogType ?? 'website')}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`
  );
  if (!route.image) {
    lines.push('<meta property="og:image:width" content="1200" />', '<meta property="og:image:height" content="630" />');
  }
  lines.push(
    `<meta property="og:image:alt" content="${esc(alt)}" />`,
    '<meta property="og:site_name" content="ExponentOS" />'
  );
  if (route.ogType === 'article') {
    if (route.datePublished) lines.push(`<meta property="article:published_time" content="${esc(route.datePublished)}" />`);
    if (route.dateModified) lines.push(`<meta property="article:modified_time" content="${esc(route.dateModified)}" />`);
  }
  lines.push(
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(desc)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`
  );
  const ld = structuredData(route);
  if (ld) lines.push(ld);
  return lines.map((l) => `  ${l}`).join('\n');
}

const outFile = (route) => {
  if (route.page === 'notfound') return '404.html';
  if (route.path === '/') return 'index.html';
  return `${route.path.replace(/^\//, '')}.html`;
};

const written = [];
for (const route of routes) {
  if (route.path === '/case-studies') continue; // legacy, redirected by vercel.json
  const html =
    template.slice(0, startIdx) + START + '\n' + headTags(route) + '\n  ' + template.slice(endIdx);
  const file = resolve(dist, outFile(route));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  written.push(`dist/${outFile(route)}  (${route.path})`);
}

const indexable = routes.filter((r) => r.page !== 'notfound' && r.path !== '/case-studies');
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  indexable
    .map(
      (r) =>
        `  <url>\n    <loc>${esc(urlFor(r))}</loc>\n    <lastmod>${r.dateModified ?? r.datePublished ?? BUILD_DATE}</lastmod>\n  </url>`
    )
    .join('\n') +
  '\n</urlset>\n';
writeFileSync(resolve(dist, 'sitemap.xml'), sitemap);
written.push(`dist/sitemap.xml  (${indexable.length} URLs)`);

console.log('[postbuild] wrote:\n  ' + written.join('\n  '));
