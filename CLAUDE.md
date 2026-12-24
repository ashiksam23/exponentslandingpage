# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Vite dev server (port 3000)
npm run build      # vite build + SSR build (dist-ssr) + scripts/postbuild.mjs (prerendered head + BODY, JSON-LD, sitemap, llms.txt)
npm run preview    # Preview the production build
npm run typecheck  # tsc --noEmit
npm run assets     # Regenerate favicon / icons / logo / og-image into public/ (resvg)
```

No test runner is configured. `npm run build` and `npm run typecheck` must pass before shipping.

## Hard rules

- **Social proof:** never invent customers, logos, testimonials, metrics, funding, team members or press.
  `TESTIMONIALS` and `LOGOS` in `constants.ts` stay empty until there is written permission; the UI hides
  empty arrays. No "All systems operational", fake live counters or projected stats.
- **No prices anywhere.** No tiers, no "from $", no guarantee, no "48 hours", no Pod Lead. The engagement model is
  Free check (a short call and a written risk list, no system access) -> Map & install (the App Manual, guard rails,
  replay in a copy) -> Run (managed monthly), from `content/engagement.json` (step ids stay diagnostic/build/run);
  the line is "Pricing is in a written proposal after the free check. Book a call." `content/index.ts` rejects price-like copy in
  content JSON and `postbuild.mjs` fails the build if price text or an Offer price reaches any HTML.
- **Proof lives ONLY in `content/proof.json`** (from exponentos-case-research/02-use-cases.md, use cases 1, 2, 3,
  4, 6, 7, 8). Pages reference proof by id; never restate a figure in copy. Every proof shows its evidence label
  (Measured / Self-reported / Shipped / Client-reported / Pilot; definitions in `content/evidence-labels.json`).
  No client, person or organisation names, no region finer than India / United States, no client money figures.
  Client consent for the anonymised case material was confirmed by the founder on 2026-12-12.
- **Copy lives in data**: `constants.ts` (SITE_CONFIG incl. the canonical `entity` and `how` sentences, nav,
  home section copy) and `content/*.json` (landing pages, hubs, FAQ, engagement, proof). `SITE_CONFIG.entity`
  is used word for word (hero, JSON-LD, llms.txt, footer); never paraphrase it. Items marked FOUNDER TO CONFIRM
  are unverified.
- **Every booking CTA uses `<CtaLink source="...">`** (`components/ui/CtaLink.tsx`): a real `<a>` to the
  calendar in a new tab (never popup-blocked), tracks `cta_click`. Don't add query params to the calendar URL.
  `Button` never navigates on its own.

## Positioning (decided by the founder)

Since 2026-12-12 the home page leads with the **operations seat**: when the one person who runs a business app
(Quickbase first, then Airtable, Smartsheet and similar no-code apps) is leaving, we take over the seat
(`/solutions/operations-seat`). Accounting, CA and CPA firms remain the deepest proof and keep their industry
pages. First call: 20 minutes, a straight yes or no. Category words are buyer words:
"custom AI agents", "AI agents for accounting firms", "AI automation for CA firms". "AI chief of staff" is the
executive-office use case (`/solutions/ai-chief-of-staff`), never the headline. Use both vocabularies where they
differ (CA firm / CPA firm; GST, TDS, Tally, Zoho Books / bookkeeping, QuickBooks, Xero). Only claim
integrations the engines read today (Tally, Zoho Books, ERP exports, bank PDFs, Excel, the inbox); other systems
"get a parser during the build". The keyword map per page lives in
`/Users/ashikthomas/code/exponentos-qa/seo/keyword-map.md`.

## Stack

React 18 + TypeScript + Vite 5, compiled Tailwind 3 (PostCSS), lucide-react, no animation library,
Inter Variable via `@fontsource-variable/inter`. Deployed on Vercel (`vercel.json`).

## Styling

`tailwind.config.js` + `index.css`. Colours are CSS variables holding RGB channels (so `/alpha` works),
defined for light on `:root` and dark on `.dark` (class strategy, set before paint by an inline script in
`index.html`, persisted in `localStorage.theme`).

Semantic tokens (use these, not raw hex): `bg`, `surface`, `surface-2`, `line`, `line-strong`, `fg`,
`muted`, `subtle`, `accent`, `accent-hover`, `accent-solid` (+ `accent-solid-hover`, white text on it),
`accent-fg` (red text, AA on both themes). The red accent is rare: CTAs, one highlight, one live dot.
Legacy `brand-*` colours remain in `tailwind.config.js` but no component uses them; don't add new uses
(safe to delete). Class names must be complete literals (compiled Tailwind purges concatenated classes).

Type scale: `text-stat` (hero figure only), `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-body-lg`, `text-body`, `text-small`,
`text-eyebrow`. Sentence case everywhere; only eyebrows are uppercase (`.eyebrow`: mono, 12px).
Radius: every `rounded*` is 2px (override, not extend); `rounded-full` for dots/pills only.
Widths: `max-w-content` 1200, `max-w-narrow` 768, `max-w-wide` 1400, `max-w-prose` 68ch.
Motion: `duration-fast|base|slow`, `ease-premium`, all CSS. Scroll-in: `<Reveal>`. Mount/unmount (menus, sticky CTA):
`usePresence()` (`lib/usePresence.ts`) + `[data-presence]` in `index.css`. Reduced motion is honoured globally (CSS).
Nothing above the fold may wait for JavaScript to become visible. The hero booking button must fit on an iPhone's first
screen (390x664 and 375x667): re-check after editing `HERO`.
Print: `index.css` prints unscrolled `Reveal` blocks and uses the light colours even from dark mode.
Utility classes: `.eyebrow`, `.container-site`, `.skip-link`.

## Routing (`lib/router.ts`)

Custom path router, no React Router. `Page` union lives in `types.ts`.
- `PAGE_TO_PATH` (Page -> path), `ROUTES` (derived, plus `/playbooks` and `/case-studies` -> solutions, which
  vercel.json 301s to /solutions), `getPageFromPath` (unknown -> `'notfound'`)
- `navigate(page, {hash?})`: pushState + `exponent:navigate` event; `useCurrentPage(initialPage?)` (server-safe)
- `scrollToSection(id)`: smooth scroll on home, otherwise navigate home with a hash
- `PAGE_LOADERS` + `prefetch(page)`: lazy chunk loaders. Industry pages share one chunk
  (`components/templates/IndustryPage`), solution pages share `SolutionPage`, the two hubs share `HubPage`,
  Markdown articles share `Article`. Each landing page's / article's copy is its own chunk, loaded with the template.
- `components/ui/Link.tsx`: `<Link to hash>` renders a real `<a href>`. Use it for every internal link.

Routes: `/` home · `/industries` hub · `/industries/{accounting-firms,ca-firms-india,professional-services}` ·
`/solutions` hub · `/solutions/{operations-seat,audit-compliance-automation,whatsapp-ai-desk,ai-chief-of-staff,
virtual-cfo-reporting,independent-ai-review,expert-knowledge-capture}` · `/how-we-work` · `/blog` (+ 2 posts) ·
`/handover-risk-check` · `/blueprint` · `/cockpit-rule` · `/privacy` · `/terms` (components/pages/Legal) · 404.

`lib/renderPage.tsx` holds the one page switch (`makeRenderPage(components)`). `App.tsx` feeds it lazy
components; `entry-server.tsx` feeds it eager ones. `App` accepts `initialPage` / `renderPage` (server only).

**Adding a landing page:** add the key to the right union in `types.ts` (`IndustryPageKey` / `SolutionPageKey`),
its path in `PAGE_TO_PATH` and loader in `PAGE_LOADERS`, a case in `lib/renderPage.tsx`, a content JSON
registered in `content/index.ts` (validation, prerender) and `content/loaders.ts` (browser), and a `seo/routes.json`
entry. **Any other page:** the same, plus lazy (App.tsx) and eager (entry-server.tsx) components and its module in
`PAGE_MODULE` (`scripts/postbuild.mjs`).

## What the browser may import (bundle size, privacy)

`content/index.ts` and `content/articles/index.ts` are BUILD ONLY: they hold every page's copy and every article,
scheduled ones included. Browser code uses:
- `content/shared.ts` (proof, engagement, evidence labels), `content/hubs.ts`, `content/proofIds.ts`
- `content/loaders.ts`: dynamic imports, one landing page each (a static import puts that copy back in the main bundle)
- `virtual:page-cards` and `virtual:articles`, generated by `scripts/vite-content.ts`. Published articles ship parsed,
  so writers' HTML comments never do; scheduled articles have no code, text or route in `dist/` (postbuild fails if so).
  Preview builds (`VERCEL_ENV=preview` or `SHOW_SCHEDULED=1`) include them on purpose.

## Content schema (`types.ts`, registry `content/index.ts`)

- `LandingContent` (industry / solution / how-we-work): `page, kind, eyebrow, h1, definition (40-60 words, first
  <p> after the H1), lede?, updated (YYYY-MM-DD), heroProofIds?, atAGlance? {for, problem, install},
  worksWith? {title, items, note}, sections[], faq[], related: Page[], cta? {title, body},
  service {name, serviceType, areaServed: ('IN'|'US')[], audience}`.
- `ContentSection`: `id, heading, body?: string[], bullets?: {title?, text, link? {page, label}, proofId?}[],
  ordered?, table? {caption, columns, rows (row[0] = row header)}, proofIds?`.
- `HubContent`: `page, eyebrow, h1, definition, updated, intro?, items: Page[], extraCard? {title, body, page}, faq?`.
- `content/index.ts` exports `CONTENT_BY_PAGE`, `HUBS`, `PROOF`, `PROOF_BY_ID`, `ENGAGEMENT`. JSON is checked with `satisfies Widen<T>` (typecheck) and validated at
  module load (pages, labels, proof ids, dates, table shapes, banned price copy), so a bad file fails the build.

- `HandoverCheckContent` (`content/handover-check.json`, page `handover-check`): ten `questions` (`id, name, question,
  risk, fix, priority: first|next, gone? {priority?, fix?}`). Answering yes = covered; `gone` replaces the advice when
  the person has already left. Answers never leave the browser: keep the inputs out of a `<form>` and never put an
  answer in an analytics event.

## Templates (`components/templates/`)

`IndustryPage`, `SolutionPage`, `HubPage` (+ `LandingLayout`: header with breadcrumbs from routes.json,
definition, updated date, CTAs) and `components/pages/HowWeWork.tsx` render only from content data. Blocks in
`templates/blocks/`: DefinitionLead, EvidenceBadge, EvidenceLegend, ProofItem, ProofList, ContentSectionBlock,
ContentTableBlock, FaqList (native details/summary: answers stay in the DOM), RelatedLinks, UpdatedDate,
EngagementSteps, CtaBand, WorksWith, AtAGlance, pageCard().

## SEO / GEO

- `seo/routes.json`: per route `page, path, title, description, ogType, kind
  (home|hub|industry|solution|service|article|blogpost|tool|page), content (JSON path), breadcrumb [{name, path?}],
  datePublished?, dateModified` (required on every indexable route; sitemap lastmod).
- `lib/seo.ts` `applySeo(page)` updates head tags on client navigation; `breadcrumbsFor(page)` feeds PageHeader.
  Pages should NOT manage their own head tags.
- **Body prerender:** `entry-server.tsx` exports `render(path)` (renderToString, eager pages) plus the content
  registries. `scripts/postbuild.mjs` imports `dist-ssr/entry-server.js`, writes each route's head tags, JSON-LD
  and body (`<div id="root" data-page>`) into `dist/<route>.html` (+ 404.html, noindex). `index.tsx` loads the
  route chunk and hydrates when `data-page` matches, else renders fresh (dev). Hydration rules: never read
  window/document/storage/matchMedia during render (effects only); ThemeToggle swaps icons with `dark:` classes;
  `Reveal` server-renders visible and only hides blocks below the viewport once hydrated (`data-reveal`).
  Each page's own chunks get `<link rel="modulepreload">` (from Vite's manifest, deleted after use).
- JSON-LD per kind: home = Organization + WebSite + ProfessionalService (no offers) + FAQPage (content/faq.json);
  industry/solution = Service + FAQPage + BreadcrumbList; how-we-work = Service with an OfferCatalog of the 3
  stages (no price fields); hubs = CollectionPage/ItemList + BreadcrumbList; posts = BlogPosting, blueprint and
  cockpit-rule = Article (FAQPage only when the page shows a FAQ: the article pages `export const FAQ`); tool
  (risk check) = WebApplication + FAQPage + BreadcrumbList.
  No sameAs / contactPoint until confirmed.
- `dist/llms.txt` and `dist/llms-full.txt` are GENERATED by postbuild from the same data (don't hand-maintain).
- The build fails on: an indexable title over 60 or description over 160 characters, missing markers, a scheduled article anywhere in `dist/`, a Page without a route, an indexable route without dateModified or its
  content file, a page with no <h1>, or price text in output.
- `vercel.json`: `cleanUrls`, no catch-all rewrite (real 404s), `/playbooks` and `/case-studies` 301 -> `/solutions`,
  security headers, immutable cache on `/assets/*` (this includes the unhashed `public/assets/blog` images;
  rename instead of overwriting them). Blog covers: `<name>-720.webp` / `<name>-1024.webp` on the page, `<name>.jpg`
  for link previews.
- Static assets: `public/favicon.svg`, icons, `logo.png`, `og-image.png` (from `npm run assets`),
  `site.webmanifest`, `robots.txt` (explicit AI crawler groups; training bots FOUNDER TO CONFIRM).

## Components

```
components/
  layout/   Header (NAV_ITEMS: Industries / Solutions dropdowns, How we work, Resources; mobile accordions),
            StickyCTA (global), PageHeader (breadcrumbs + h1 + definition), ArticleLayout
  pages/    Home (eager), HowWeWork, BlogPost (Blueprint, /blueprint), Blog, PostSovereignty, PostCoS,
            CockpitRule, HandoverCheck (/handover-risk-check), NotFound
  templates/ IndustryPage, SolutionPage, HubPage, LandingLayout, blocks/*
  sections/ Home order (V2 "The Working Paper": ruled rows, not cards; red only on the CTA and one flagged
            figure): Hero (#hero, + evidence sheet from proof.json), ProofLedger (#proof), SeatWalkthrough
            (#how-it-works, alias #problem; illustrative run log), HandoverTools (#handover-tools: risk check and
            checklist), UseCases (#solutions, aliases #what-we-do,
            #industries), NotAFit (#not-a-fit, alias #comparison), Founder (#founder), Engagement (#engagement),
            FAQ (#faq),
            Footer (#final-cta band, takes currentPage to avoid self-links; footer columns Industries /
            Solutions / Company / Resources)
  ui/       Button (+ buttonClasses), CtaLink, Link, Section, Container, SectionHeader, Eyebrow,
            Reveal (+ revealDelay), Card, Badge, Logo (+ LogoMark), ThemeToggle
```

- `Section`: `{id, width: narrow|default|wide, tone: default|subtle, padding: default|tight|none,
  borderTop, borderBottom, labelledBy}`. No decoration, no section-level fade; use `Reveal` for motion.
- `SectionHeader`: `{eyebrow, title, lede, align, as, titleId, size, children(actions)}`.
- Home section ids are anchor targets for `NAV_ITEMS` / `Link to="home" hash=...`; keep them stable.
- Product visuals are illustrative UI mocks (`aria-hidden` / `role="img"`), never real customer data.
- FAQ text comes from `content/faq.json`, shared by the accordion and the FAQPage JSON-LD.
- `utils/analytics.ts`: `Analytics.track(event, props)` / `track()` / `Analytics.pageView(path)`;
  synchronous, forwards to `window.va` / `window.plausible` if present, logs only in dev.
- `utils/haptics.ts`: `triggerHaptic('light'|'medium'|'heavy')`.
