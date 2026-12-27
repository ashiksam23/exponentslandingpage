#!/usr/bin/env node
/**
 * Postbuild: prerender every route (head tags, JSON-LD AND the full body), then write sitemap.xml,
 * llms.txt and llms-full.txt. No dependencies. Runs after both Vite builds (see package.json "build"):
 *
 *   vite build                                              -> dist/ (client)
 *   vite build --ssr entry-server.tsx --outDir dist-ssr     -> dist-ssr/entry-server.js
 *   node scripts/postbuild.mjs                              -> this script
 *
 * Sources of truth:
 *   seo/routes.json   titles, descriptions, kinds, content paths, dates, breadcrumbs
 *   content/*.json    page copy (read through route.content), validated by content/index.ts
 *   dist-ssr          render(path) for the body; PROOF_BY_ID, ENGAGEMENT, FAQ_ITEMS, ARTICLE_FAQS, SITE_CONFIG
 * The client updates the same head tags on navigation via lib/seo.ts.
 *
 * Output: '/' -> dist/index.html, '/blog' -> dist/blog.html, '/blog/x' -> dist/blog/x.html,
 *         notfound -> dist/404.html (noindex). Vercel `cleanUrls` serves these at extensionless
 *         paths, and dist/404.html is served with a real 404 status (no catch-all rewrite).
 *
 * Each page also gets <link rel="modulepreload"> for its own chunks (template + copy), found through Vite's
 * manifest, so they download next to the main bundle instead of after it.
 *
 * The build FAILS if: the seo markers or #root are missing; a Page has no route; an indexable route has
 * no dateModified; a route's content file is missing; a route's chunk is not in the manifest; a price string
 * appears in any output; a scheduled article appears anywhere in dist/.
 *
 * Caching note (vercel.json): /assets/(.*) is cached immutable for a year. That covers Vite's hashed
 * bundles AND the blog cover images in public/assets/blog, which are NOT hashed (name-width.webp, name.jpg). They rarely change;
 * if one does, give it a new filename rather than overwriting it.
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const ssrEntry = resolve(root, 'dist-ssr/entry-server.js');
const SITE = 'https://www.exponentos.com';
const START = '<!--seo:start-->';
const END = '<!--seo:end-->';
const ROOT_EMPTY = '<div id="root"></div>';
const DEFAULT_IMAGE = '/og-image.png';
const DEFAULT_IMAGE_ALT = 'ExponentOS: The person who runs your system is leaving. We take the seat.';
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const fail = (msg) => {
  console.error(`[postbuild] ERROR: ${msg}`);
  process.exit(1);
};

/* ------------------------------------------------------------------ inputs */

const templatePath = resolve(dist, 'index.html');
if (!existsSync(templatePath)) fail('dist/index.html not found. Run vite build first.');
const template = readFileSync(templatePath, 'utf8');
const startIdx = template.indexOf(START);
const endIdx = template.indexOf(END);
if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) fail(`markers ${START} / ${END} missing in dist/index.html`);
if (!template.includes(ROOT_EMPTY)) fail(`${ROOT_EMPTY} missing in dist/index.html`);

if (!existsSync(ssrEntry)) fail('dist-ssr/entry-server.js not found. Run vite build --ssr entry-server.tsx --outDir dist-ssr.');
const ssr = await import(pathToFileURL(ssrEntry).href);
const { render, PROOF_BY_ID, ENGAGEMENT, FAQ_ITEMS, ARTICLE_FAQS, SITE_CONFIG, PAGE_TO_PATH, ARTICLE_ROUTES } = ssr;
const { INDUSTRY_LINKS, SOLUTION_LINKS, RESOURCE_LINKS } = ssr;

// Markdown articles (content/articles) add their own routes; scheduled ones get no HTML and stay out of every index.
const allRoutes = [...JSON.parse(readFileSync(resolve(root, 'seo/routes.json'), 'utf8')), ...ARTICLE_ROUTES];
const routes = allRoutes.filter((r) => !r.scheduled);
const scheduledRoutes = allRoutes.filter((r) => r.scheduled);
const routeByPage = Object.fromEntries(allRoutes.map((r) => [r.page, r]));
const isIndexable = (r) => r.page !== 'notfound';

/* ------------------------------------------------------------------ validation */

for (const page of Object.keys(PAGE_TO_PATH)) {
  const r = routeByPage[page];
  if (!r) fail(`page "${page}" has no entry in seo/routes.json`);
  if (r.path !== PAGE_TO_PATH[page]) fail(`seo/routes.json path for "${page}" (${r.path}) != PAGE_TO_PATH (${PAGE_TO_PATH[page]})`);
}
const NEEDS_CONTENT = new Set(['home', 'industry', 'solution', 'service', 'tool']);
const content = {};
for (const r of routes) {
  if (!r.title || !r.description) fail(`route ${r.path} needs a title and description`);
  if (!r.kind) fail(`route ${r.path} needs a kind`);
  if (!isIndexable(r)) continue;
  // SERP display limits: keep titles <= 60 and descriptions <= 160 characters.
  if (r.title.length > 60) fail(`route ${r.path}: title is ${r.title.length} chars (max 60)`);
  if (r.description.length > 160) fail(`route ${r.path}: description is ${r.description.length} chars (max 160)`);
  if (!r.dateModified || !ISO_DATE.test(r.dateModified)) fail(`indexable route ${r.path} needs dateModified (YYYY-MM-DD)`);
  if (r.datePublished && !ISO_DATE.test(r.datePublished)) fail(`route ${r.path} datePublished must be YYYY-MM-DD`);
  if (NEEDS_CONTENT.has(r.kind) && !r.content) fail(`route ${r.path} (kind ${r.kind}) needs a content file`);
  if (r.content) {
    const file = resolve(root, r.content);
    if (!existsSync(file)) fail(`route ${r.path}: content file ${r.content} not found`);
    content[r.page] = JSON.parse(readFileSync(file, 'utf8'));
  }
}

/* ------------------------------------------------------------------ helpers */

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const abs = (p) => (p.startsWith('http') ? p : SITE + (p === '/' ? '/' : p));
const urlFor = (route) => (route.path === '/' ? `${SITE}/` : SITE + route.path);
const urlForPage = (page) => urlFor(routeByPage[page]);
const headline = (title) => title.replace(/ \| ExponentOS$/, '');
const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const ORG_ID = `${SITE}/#organization`;
const COUNTRY = { IN: 'India', US: 'United States' };
const areaServed = (codes = ['IN', 'US']) => codes.map((c) => ({ '@type': 'Country', name: COUNTRY[c] }));

const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'ExponentOS',
  url: `${SITE}/`,
  logo: `${SITE}/logo.png`,
  description: SITE_CONFIG.entity,
  areaServed: areaServed(),
  knowsAbout: [
    'AI agents for accounting firms',
    'CA firm automation',
    'GST reconciliation',
    'TDS reconciliation',
    'virtual CFO reporting',
    'WhatsApp AI agents',
    'human-in-the-loop AI',
  ],
  // No sameAs and no contactPoint until confirmed (constants.ts FOUNDER TO CONFIRM).
};

const faqPage = (items) =>
  items && items.length
    ? {
        '@type': 'FAQPage',
        mainEntity: items.map((q) => ({
          '@type': 'Question',
          name: q.question,
          acceptedAnswer: { '@type': 'Answer', text: q.answer },
        })),
      }
    : null;

const breadcrumbList = (route) => {
  const crumbs = route.breadcrumb ?? [];
  if (crumbs.length < 2) return null;
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => {
      const isLast = i === crumbs.length - 1;
      const item = isLast ? urlFor(route) : c.path ? abs(c.path) : undefined; // "Resources" has no page
      return { '@type': 'ListItem', position: i + 1, name: c.name, ...(item ? { item } : {}) };
    }),
  };
};

const serviceNode = (route, c, extra = {}) => ({
  '@type': 'Service',
  '@id': `${urlFor(route)}#service`,
  name: c.service.name,
  serviceType: c.service.serviceType,
  description: c.definition,
  url: urlFor(route),
  provider: { '@id': ORG_ID },
  areaServed: areaServed(c.service.areaServed),
  audience: { '@type': 'BusinessAudience', audienceType: c.service.audience },
  ...extra,
});

/** Child pages of a hub, for ItemList. */
function hubChildren(route) {
  if (route.page === 'blog') return routes.filter((r) => r.kind === 'blogpost').map((r) => r.page);
  return content[route.page]?.items ?? [];
}

function structuredData(route) {
  const graph = [];
  const c = content[route.page];
  const bc = breadcrumbList(route);
  switch (route.kind) {
    case 'home':
      graph.push(
        organization,
        { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'ExponentOS', publisher: { '@id': ORG_ID } },
        {
          '@type': 'ProfessionalService',
          '@id': `${SITE}/#service`,
          name: 'ExponentOS',
          description: `${SITE_CONFIG.entity} ${SITE_CONFIG.how}`,
          url: `${SITE}/`,
          image: abs(DEFAULT_IMAGE),
          serviceType: 'AI agent implementation',
          areaServed: areaServed(),
          provider: { '@id': ORG_ID },
          // No offers: there is no public price list (pricing is in a written proposal after the free check).
        },
        faqPage(FAQ_ITEMS)
      );
      break;
    case 'industry':
    case 'solution':
      graph.push(organization, serviceNode(route, c), faqPage(c.faq), bc);
      break;
    case 'service':
      graph.push(
        organization,
        serviceNode(route, c, {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Engagement model',
            itemListElement: ENGAGEMENT.steps.map((s, i) => ({
              '@type': 'Offer',
              position: i + 1,
              itemOffered: { '@type': 'Service', name: s.name, description: s.summary },
              // No price fields: pricing is in a written proposal after the free check.
            })),
          },
        }),
        faqPage(c.faq),
        bc
      );
      break;
    case 'hub': {
      const children = hubChildren(route);
      graph.push({
        '@type': 'CollectionPage',
        '@id': `${urlFor(route)}#page`,
        name: headline(route.title),
        description: route.description,
        url: urlFor(route),
        isPartOf: { '@id': `${SITE}/#website` },
        dateModified: route.dateModified,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: children.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: urlForPage(p) })),
        },
      });
      if (c?.faq) graph.push(faqPage(c.faq));
      graph.push(bc);
      break;
    }
    case 'tool':
      graph.push(
        organization,
        {
          '@type': 'WebApplication',
          '@id': `${urlFor(route)}#app`,
          name: route.breadcrumb.at(-1).name,
          description: c.definition,
          url: urlFor(route),
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Any (runs in the browser)',
          isAccessibleForFree: true,
          dateModified: route.dateModified,
          provider: { '@id': ORG_ID },
        },
        faqPage(c.faq),
        bc
      );
      break;
    case 'blogpost':
    case 'article':
      graph.push({
        '@type': route.kind === 'blogpost' ? 'BlogPosting' : 'Article',
        headline: headline(route.title),
        description: route.description,
        image: abs(route.image ?? DEFAULT_IMAGE),
        ...(route.datePublished ? { datePublished: route.datePublished } : {}),
        dateModified: route.dateModified,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@type': 'WebPage', '@id': urlFor(route) },
      });
      graph.unshift(organization);
      graph.push(faqPage(ARTICLE_FAQS[route.page]), bc);
      break;
    default:
      break;
  }
  const nodes = graph.filter(Boolean);
  if (!nodes.length) return '';
  return jsonLd({ '@context': 'https://schema.org', '@graph': nodes });
}

function headTags(route) {
  const url = urlFor(route);
  const image = abs(route.image ?? DEFAULT_IMAGE);
  const desc = route.description ?? '';
  const alt = route.image ? headline(route.title) : DEFAULT_IMAGE_ALT;
  const lines = [`<title>${esc(route.title)}</title>`, `<meta name="description" content="${esc(desc)}" />`];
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
  lines.push(`<meta property="og:image:alt" content="${esc(alt)}" />`, '<meta property="og:site_name" content="ExponentOS" />');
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
  if (isIndexable(route)) lines.push(`<link rel="alternate" type="text/plain" title="llms.txt" href="${SITE}/llms.txt" />`);
  const ld = structuredData(route);
  if (ld) lines.push(ld);
  return lines.map((l) => `  ${l}`).join('\n');
}

const outFile = (route) => {
  if (route.page === 'notfound') return '404.html';
  if (route.path === '/') return 'index.html';
  return `${route.path.replace(/^\//, '')}.html`;
};

/** Price guard: nothing that looks like a price may ship (CLAUDE.md "no prices anywhere"). */
const PRICE = [/\$\s?\d[\d,.]*\s*(\/\s?mo\b|per month|a month)/i, /from \$\d/i, /\$550/, /\$3,?000/, /"priceCurrency"/, /"lowPrice"/];
const guardPrices = (where, text) => {
  for (const re of PRICE) if (re.test(text)) fail(`${where}: price-like text matched ${re}`);
};

/* ------------------------------------------------------------------ route chunks */

const manifestPath = resolve(dist, '.vite/manifest.json');
if (!existsSync(manifestPath)) fail('dist/.vite/manifest.json not found (build.manifest in vite.config.ts).');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
rmSync(dirname(manifestPath), { recursive: true });

/** Component module per page, for pages that do not share a template (PAGE_LOADERS in lib/router.ts). */
const PAGE_MODULE = {
  customers: 'components/pages/Customers.tsx',
  'how-we-work': 'components/pages/HowWeWork.tsx',
  blog: 'components/pages/Blog.tsx',
  blueprint: 'components/pages/BlogPost.tsx',
  'post-sovereignty': 'components/pages/PostSovereignty.tsx',
  'post-cos': 'components/pages/PostCoS.tsx',
  'cockpit-rule': 'components/pages/CockpitRule.tsx',
  'handover-check': 'components/pages/HandoverCheck.tsx',
  privacy: 'components/pages/Legal.tsx',
  terms: 'components/pages/Legal.tsx',
  notfound: 'components/pages/NotFound.tsx',
};
const KIND_MODULE = {
  hub: 'components/templates/HubPage.tsx',
  industry: 'components/templates/IndustryPage.tsx',
  solution: 'components/templates/SolutionPage.tsx',
};

/** Manifest keys of the modules this route loads after the main bundle. */
function routeModules(route) {
  if (route.page === 'home') return []; // in the main bundle
  if (route.page.startsWith('art-')) return ['components/pages/Article.tsx', `virtual:article/${route.page.slice(4)}`];
  const component = PAGE_MODULE[route.page] ?? KIND_MODULE[route.kind];
  if (!component) fail(`no component module known for route ${route.path}: add it to PAGE_MODULE in scripts/postbuild.mjs`);
  // Landing pages load their copy as a separate chunk; hubs and customer stories bundle it with the component.
  const hasCopyChunk = route.kind === 'industry' || route.kind === 'solution' || route.page === 'how-we-work';
  return hasCopyChunk ? [component, route.content] : [component];
}

function preloadTags(route) {
  const files = new Set();
  const add = (key) => {
    const chunk = manifest[key];
    if (!chunk) fail(`route ${route.path}: "${key}" is not a chunk in the Vite manifest`);
    if (chunk.isEntry || files.has(chunk.file)) return; // the entry is already a <script> on the page
    files.add(chunk.file);
    (chunk.imports ?? []).forEach(add);
  };
  routeModules(route).forEach(add);
  return [...files].map((f) => `  <link rel="modulepreload" crossorigin href="/${f}">\n`).join('');
}

/* ------------------------------------------------------------------ pages */

const written = [];
for (const route of routes) {
  let body;
  try {
    body = render(route.path);
  } catch (e) {
    fail(`render(${route.path}) threw: ${e && e.stack ? e.stack : e}`);
  }
  if (isIndexable(route) && !/<h1[\s>]/.test(body)) fail(`render(${route.path}) produced no <h1>`);
  let html = template.slice(0, startIdx) + START + '\n' + headTags(route) + '\n  ' + template.slice(endIdx);
  // data-page: index.tsx hydrates only when it matches the URL's page (else it renders fresh).
  html = html.replace(ROOT_EMPTY, `<div id="root" data-page="${esc(route.page)}">${body}</div>`);
  html = html.replace('</head>', () => `${preloadTags(route)}</head>`);
  guardPrices(outFile(route), html);
  const file = resolve(dist, outFile(route));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  written.push(`dist/${outFile(route)}  (${route.path})`);
}

/* ------------------------------------------------------------------ sitemap */

const indexable = routes.filter(isIndexable);
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  indexable
    .map((r) => `  <url>\n    <loc>${esc(urlFor(r))}</loc>\n    <lastmod>${r.dateModified}</lastmod>\n  </url>`)
    .join('\n') +
  '\n</urlset>\n';
writeFileSync(resolve(dist, 'sitemap.xml'), sitemap);
written.push(`dist/sitemap.xml  (${indexable.length} URLs)`);

/* ------------------------------------------------------------------ llms.txt */

const describe = (page) => {
  const c = content[page];
  return (c && c.definition) || routeByPage[page].description;
};
const linkLine = (label, page) => `- [${label}](${urlForPage(page)}): ${describe(page)}`;
const EVIDENCE_LINE = 'Every metric on this site carries a label: Measured, Self-reported, Shipped or Client-reported.';
const PRICING_LINE = 'The first check is free; pricing is in a written proposal after it. No public price list.';

// Articles that are also Resources links are listed once.
const blogPosts = routes.filter((r) => r.kind === 'blogpost' && !RESOURCE_LINKS.some((l) => l.page === r.page));
const llms = [
  '# ExponentOS',
  '',
  `> ${SITE_CONFIG.entity}`,
  '',
  SITE_CONFIG.how,
  '',
  EVIDENCE_LINE,
  '',
  '## Industries',
  '',
  ...INDUSTRY_LINKS.map((l) => linkLine(l.label, l.page)),
  '',
  '## Solutions',
  '',
  ...SOLUTION_LINKS.map((l) => linkLine(l.label, l.page)),
  '',
  '## How we work',
  '',
  linkLine('How we work: Free check, Map & install, Run', 'how-we-work'),
  '',
  '## Customer stories',
  '',
  linkLine('Customer stories', 'customers'),
  '',
  '## Resources',
  '',
  ...RESOURCE_LINKS.map((l) => `- [${l.label}](${urlForPage(l.page)}): ${routeByPage[l.page].description}`),
  ...blogPosts.map((r) => `- [${headline(r.title)}](${urlFor(r)}): ${r.description}`),
  '',
  PRICING_LINE,
  '',
].join('\n');

/* ------------------------------------------------------------------ llms-full.txt */

const mdTable = (t) =>
  [
    `Table: ${t.caption}`,
    '',
    `| ${t.columns.join(' | ')} |`,
    `| ${t.columns.map(() => '---').join(' | ')} |`,
    ...t.rows.map((r) => `| ${r.map((c) => String(c).replace(/\|/g, '\\|')).join(' | ')} |`),
  ].join('\n');

const proofLine = (id) => {
  const p = PROOF_BY_ID[id];
  if (!p) return null;
  return `- [${p.label}] ${p.text}${p.caveat ? ` (${p.caveat}.)` : ''}`;
};

const faqBlock = (items) =>
  items && items.length
    ? ['## FAQ', '', ...items.flatMap((q) => [`Q: ${q.question}`, `A: ${q.answer}`, ''])].join('\n')
    : '';

function landingMarkdown(route, c) {
  const out = [`# ${c.h1}`, '', `URL: ${urlFor(route)}`, `Updated: ${c.updated}`, '', c.definition, ''];
  if (c.lede) out.push(c.lede, '');
  if (c.atAGlance) {
    out.push(`- For: ${c.atAGlance.for}`, `- The problem: ${c.atAGlance.problem}`, `- What we install: ${c.atAGlance.install}`, '');
  }
  const proofIds = [...(c.heroProofIds ?? [])];
  const addProof = (id) => id && !proofIds.includes(id) && proofIds.push(id);
  if (route.page === 'how-we-work') {
    out.push('## The three stages', '');
    ENGAGEMENT.steps.forEach((s, i) => {
      out.push(`${i + 1}. ${s.name}: ${s.summary}`);
      out.push(`   - What happens: ${s.whatHappens.join(' ')}`);
      out.push(`   - What you get: ${s.youGet.join('; ')}.`);
      out.push(`   - What you decide: ${s.youDecide}`);
    });
    out.push('', ENGAGEMENT.pricingNote, '');
  }
  for (const s of c.sections) {
    out.push(`## ${s.heading}`, '');
    for (const p of s.body ?? []) out.push(p, '');
    (s.bullets ?? []).forEach((b, i) => {
      const marker = s.ordered ? `${i + 1}.` : '-';
      const link = b.link ? ` (${b.link.label}: ${urlForPage(b.link.page)})` : '';
      out.push(`${marker} ${b.title ? `${b.title}: ` : ''}${b.text}${link}`);
      addProof(b.proofId);
    });
    if (s.bullets?.length) out.push('');
    if (s.table) out.push(mdTable(s.table), '');
    (s.proofIds ?? []).forEach(addProof);
  }
  if (c.worksWith) out.push(`## ${c.worksWith.title}`, '', c.worksWith.items.join(', ') + '.', c.worksWith.note, '');
  const proof = proofIds.map(proofLine).filter(Boolean);
  if (proof.length) out.push('## Proof', '', ...proof, '');
  const faq = faqBlock(c.faq);
  if (faq) out.push(faq);
  return out.join('\n');
}

function hubMarkdown(route, h) {
  const out = [`# ${h.h1}`, '', `URL: ${urlFor(route)}`, `Updated: ${h.updated}`, '', h.definition, ''];
  for (const p of h.intro ?? []) out.push(p, '');
  for (const p of h.items) out.push(`- ${content[p]?.h1 ?? headline(routeByPage[p].title)}: ${urlForPage(p)}`);
  if (h.extraCard) out.push(`- ${h.extraCard.title}: ${h.extraCard.body} ${urlForPage(h.extraCard.page)}`);
  out.push('');
  const faq = faqBlock(h.faq);
  if (faq) out.push(faq);
  return out.join('\n');
}

function toolMarkdown(route, c) {
  const out = [`# ${c.h1}`, '', `URL: ${urlFor(route)}`, `Updated: ${c.updated}`, '', c.definition, '', '## The questions', ''];
  c.questions.forEach((q, i) => {
    out.push(`${i + 1}. ${q.question}`, `   - Risk if not: ${q.risk}`, `   - What to do: ${q.fix}`);
    if (q.gone?.fix) out.push(`   - If the person has already gone: ${q.gone.fix}`);
  });
  out.push('', faqBlock(c.faq));
  return out.join('\n');
}

const MARKDOWN = { hub: hubMarkdown, tool: toolMarkdown };

const homeRoute = routeByPage.home;
const fullParts = [
  [
    '# ExponentOS',
    '',
    `URL: ${urlFor(homeRoute)}`,
    `Updated: ${homeRoute.dateModified}`,
    '',
    SITE_CONFIG.entity,
    '',
    SITE_CONFIG.how,
    '',
    EVIDENCE_LINE,
    PRICING_LINE,
    '',
    faqBlock(FAQ_ITEMS),
  ].join('\n'),
];
for (const r of indexable) {
  const c = content[r.page];
  if (!c || r.kind === 'home') continue;
  fullParts.push((MARKDOWN[r.kind] ?? landingMarkdown)(r, c));
}
const llmsFull = fullParts.join('\n\n---\n\n') + '\n';

guardPrices('llms.txt', llms);
guardPrices('llms-full.txt', llmsFull);
writeFileSync(resolve(dist, 'llms.txt'), llms);
writeFileSync(resolve(dist, 'llms-full.txt'), llmsFull);
written.push('dist/llms.txt', 'dist/llms-full.txt');

/* ------------------------------------------------------------------ scheduled articles stay private */

const textFiles = readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && /\.(js|json|css|html|txt|xml|map)$/.test(f.name))
  .map((f) => resolve(f.parentPath ?? f.path, f.name));
for (const file of textFiles) {
  const text = readFileSync(file, 'utf8');
  for (const r of scheduledRoutes) {
    const leaked = [r.path.split('/').pop(), r.title, r.description].find((s) => text.includes(s));
    if (leaked) fail(`${file} contains the scheduled article ${r.path} (due ${r.datePublished}): "${leaked}"`);
  }
}

if (scheduledRoutes.length) written.push(...scheduledRoutes.map((r) => `(scheduled, not written) ${r.path}  ${r.datePublished}`));
console.log('[postbuild] wrote:\n  ' + written.join('\n  '));
