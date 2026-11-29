# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Vite dev server (port 3000)
npm run build      # vite build + scripts/postbuild.mjs (prerendered heads, JSON-LD, sitemap)
npm run preview    # Preview the production build
npm run typecheck  # tsc --noEmit
npm run assets     # Regenerate favicon / icons / logo / og-image into public/ (resvg)
```

No test runner is configured. `npm run build` and `npm run typecheck` must pass before shipping.

## Hard rules

- **Social proof:** never invent customers, logos, testimonials, metrics, funding, team members or press.
  `TESTIMONIALS` and `LOGOS` in `constants.ts` stay empty until there is written permission; the UI hides
  empty arrays. No "All systems operational", fake live counters or projected stats.
- **Copy lives in `constants.ts`** (the single source of copy: CTA text, prices, guarantee, tiers, FAQ via
  `content/faq.json`). Don't hard-code prices or claims in components. Items marked FOUNDER TO CONFIRM there
  are unverified.
- **Every booking CTA uses `<CtaLink source="...">`** (`components/ui/CtaLink.tsx`): a real `<a>` to the
  calendar in a new tab (never popup-blocked), tracks `cta_click`. Don't add query params to the calendar URL.
  `Button` never navigates on its own.

## Stack

React 18 + TypeScript + Vite 5, compiled Tailwind 3 (PostCSS), framer-motion, lucide-react,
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

Type scale: `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-body-lg`, `text-body`, `text-small`,
`text-eyebrow`. Sentence case everywhere; only eyebrows are uppercase (`.eyebrow`: mono, 12px).
Radius: every `rounded*` is 2px (override, not extend); `rounded-full` for dots/pills only.
Widths: `max-w-content` 1200, `max-w-narrow` 768, `max-w-wide` 1400, `max-w-prose` 68ch.
Motion: `duration-fast|base|slow`, `ease-premium`. Reduced motion is honoured globally (CSS) and in
framer-motion (`<MotionConfig reducedMotion="user">` in App).
Utility classes: `.eyebrow`, `.container-site`, `.skip-link`.

## Routing (`lib/router.ts`)

Custom path router, no React Router. `Page` union lives in `types.ts`.
- `ROUTES` (path → Page), `PAGE_TO_PATH` (Page → path), `getPageFromPath` (unknown → `'notfound'`)
- `navigate(page, {hash?})`: pushState + `exponent:navigate` event; `useCurrentPage()` hook
- `scrollToSection(id)`: smooth scroll on home, otherwise navigate home with a hash
- `PAGE_LOADERS` + `prefetch(page)`: lazy chunk loaders shared with `React.lazy` in `App.tsx`
- `components/ui/Link.tsx`: `<Link to hash>` renders a real `<a href>`; plain clicks are client-side,
  hover/focus prefetches. Use it for every internal link.

`App.tsx`: Home is eager, every other page is lazy + `Suspense`. On page change it calls `applySeo`,
`Analytics.pageView`, scrolls (to hash with retries, or top) and focuses `#main`.

**Adding a page:** add it to `Page` in `types.ts`; `ROUTES`, `PAGE_TO_PATH`, `PAGE_LOADERS` in
`lib/router.ts`; an entry in `seo/routes.json`; a lazy import + switch case in `App.tsx`.

## SEO

- `seo/routes.json`: per-route title, description, ogType, image, dates, breadcrumb.
- `lib/seo.ts` `applySeo(page)`: updates title/meta/canonical/OG/Twitter on client navigation.
  Pages should NOT manage their own head tags.
- `scripts/postbuild.mjs`: replaces the block between `<!--seo:start-->` / `<!--seo:end-->` in
  `dist/index.html` for every route and writes `dist/<route>.html` (+ `dist/404.html`, noindex) with
  JSON-LD (Organization/WebSite/ProfessionalService/FAQPage on home, BlogPosting + BreadcrumbList on
  articles), then `dist/sitemap.xml`. Fails the build if the markers are missing.
- `vercel.json`: `cleanUrls`, no catch-all rewrite (real 404s), `/case-studies` → `/playbooks` 301,
  security headers, immutable cache on `/assets/*` (this includes the unhashed `public/assets/blog`
  images; rename instead of overwriting them).
- Static assets: `public/favicon.svg`, icons, `logo.png`, `og-image.png` (from `npm run assets`),
  `site.webmanifest`, `robots.txt`.

## Components

```
components/
  layout/   Header (desktop nav + Resources menu + mobile sheet), StickyCTA (global, IntersectionObserver),
            PageHeader (breadcrumbs + h1 for inner pages), ArticleLayout (progress bar, ToC, end CTA, related)
  pages/    Home (eager), BlogPost (Blueprint, /blueprint), Blog, CaseStudies (Playbooks, /playbooks),
            PostSovereignty, PostCoS, CockpitRule, NotFound
  sections/ Hero (+ HeroDigest mock), Diagnosis (#problem), Proof (#what-we-do, module tabs + mocks),
            SystemArchitecture (#how-it-works), Testimonials (#proof: hidden proof slot + WEEK timeline),
            Quantification (#calculator), Comparison (#comparison), Pricing (#pricing), FAQ (#faq),
            Footer (#final-cta band + site footer, rendered by App)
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
