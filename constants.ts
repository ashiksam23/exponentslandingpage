/**
 * constants.ts: the single source of site copy.
 * Builders import from here; do not hard-code CTA text, prices or claims in components.
 *
 * HARD RULE: never invent customers, logos, testimonials, metrics, funding, team or press.
 *
 * NO PRICES ANYWHERE. The engagement model (content/engagement.json) is Free check -> Map & install
 * -> Run, and pricing is in a written proposal after the free check. Proof lives only in content/proof.json.
 *
 * FOUNDER TO CONFIRM before launch:
 *   - Legal entity name (previous index.html said "ExponentOS Inc."; unverified, not used)
 *   - Contact email hello@exponentos.com: the mailbox must exist before launch
 *   - Social profiles (SITE_CONFIG.social is empty until confirmed; no sameAs in JSON-LD)
 *   - Privacy and terms wording (components/pages/Legal.tsx, drafted 2026-12-12)
 *   - Founder bio, photo and LinkedIn (FOUNDER below)
 */
import faqData from './content/faq.json';
import type { FaqItem, LogoItem, NavItem, NavLink, Page, ResourceLink, Testimonial } from './types';

export const SITE_CONFIG = {
  name: 'ExponentOS',
  url: 'https://www.exponentos.com',
  ctaLink: 'https://calendar.app.google/w9U9vMTWTaDKa9gi9',
  ctaText: 'Book a call',
  ctaShort: 'Book a call',
  /** Canonical entity sentence. Use word for word (hero, JSON-LD, llms.txt, footer). Do not paraphrase. */
  entity:
    'ExponentOS designs, installs and runs AI agent systems inside the operations of SMEs and professional-services firms in India and the United States. When the one person who runs a business app such as Quickbase is leaving, we take over the seat.',
  /** Always follows `entity`. */
  how: 'Tested code does the numbers and AI works on top. The agents work where your team already works (the app itself, the inbox, WhatsApp, your own drive), a person approves what matters, and every change has a log behind it.',
  areaServed: ['India', 'United States'],
  tagline: 'We take over the business systems one person runs.',
  reassurance: ['20-minute first call', 'A person approves what matters', 'A log and an undo note behind every change'],
  contactEmail: 'hello@exponentos.com' as string | null,
  social: [] as { label: string; href: string }[],
};

export const INDUSTRY_LINKS: NavLink[] = [
  { label: 'Accounting & CPA firms', page: 'ind-accounting', description: 'Reconciliations, ledger analysis, workpapers' },
  { label: 'CA firms in India', page: 'ind-ca-india', description: 'GST, TDS and audit workings that tie out' },
  { label: 'Professional-services firms', page: 'ind-professional-services', description: 'Agents where your team already works' },
  { label: 'Executive office', page: 'sol-cos', description: 'An AI chief of staff for inbox and calendar' },
  { label: 'All industries', page: 'industries' },
];

export const SOLUTION_LINKS: NavLink[] = [
  { label: 'Managed Quickbase & Airtable', page: 'sol-ops-seat', description: 'We take over the app one person runs' },
  { label: 'Audit & compliance back office', page: 'sol-audit', description: 'Every export parsed, every total tested' },
  { label: 'WhatsApp AI desk', page: 'sol-whatsapp', description: 'Team requests in, checked work out' },
  { label: 'AI chief of staff', page: 'sol-cos', description: 'Inbox and calendar, drafts in your voice' },
  { label: 'Virtual-CFO reporting', page: 'sol-vcfo', description: 'Reports that tie to the ledger' },
  { label: 'Independent AI review', page: 'sol-review', description: 'A second pass on manual work' },
  { label: 'Expert knowledge capture', page: 'sol-knowledge', description: "Your best reviewer's method, on every job" },
  { label: 'All solutions', page: 'solutions' },
];

export const RESOURCE_LINKS: ResourceLink[] = [
  { label: 'Handover risk check', page: 'handover-check', description: 'Ten questions, no email needed', isNew: true },
  { label: 'Handover checklist', page: 'art-quickbase-handover-checklist', description: 'What to do before your admin leaves' },
  { label: 'Blog', page: 'blog', description: 'Guides on AI agents for firms' },
  { label: 'Blueprint', page: 'blueprint', description: 'Systemise a professional-services firm with AI' },
  { label: 'Cockpit Rule', page: 'cockpit-rule', description: 'Decide what AI should run' },
];

/** Header nav (desktop dropdowns + mobile accordions) and the footer columns. */
export const NAV_ITEMS: NavItem[] = [
  { type: 'menu', id: 'industries', label: 'Industries', items: INDUSTRY_LINKS },
  { type: 'menu', id: 'solutions', label: 'Solutions', items: SOLUTION_LINKS },
  { type: 'page', label: 'Customers', page: 'customers' },
  { type: 'page', label: 'How we work', page: 'how-we-work' },
  { type: 'menu', id: 'resources', label: 'Resources', items: RESOURCE_LINKS },
];

/* ------------------------------------------------------------------------------------------------
 * Home page V2 ("The Working Paper"): leads with the operations seat. Order:
 * #hero -> #proof -> #how-it-works -> #handover-tools -> #solutions -> #not-a-fit -> #founder -> #engagement -> #faq
 * -> #final-cta.
 * Figures come only from content/proof.json (by id); never type a number into this copy.
 * ---------------------------------------------------------------------------------------------- */

export const HERO = {
  /** One line on a phone. A longer eyebrow or `sub` pushes the booking button off an iPhone's first screen. */
  eyebrow: 'Quickbase, Airtable, Smartsheet experts',
  title: 'The person who runs your system is leaving. We take the seat.',
  sub: 'Managed administration for the app your company runs on. AI agents make the changes and check their own work. Your team approves what matters, and every change has a log and an undo note.',
  primaryCta: 'Book a 20-minute call',
  secondaryCta: 'See the evidence',
  callNote: '20 minutes. A straight yes or no on whether we can take the seat.',
  /** proof.json ids for the evidence sheet beside the H1. First = headline figure. */
  sheetProofIds: ['uc4-tasks', 'uc4-self-catch', 'uc4-primary-contact'],
  sheetTitle: 'Operations seat',
  sheetNote: 'One business-critical app. Client anonymised.',
};

/**
 * Home #proof. The operations seat leads in its own panel; the other systems follow in smaller type. Figures the hero
 * sheet already shows are not repeated here.
 */
export const EVIDENCE = {
  eyebrow: 'Proof',
  title: 'Counted, not claimed.',
  lede: 'Every figure on this site says how we know it. Measured figures are counted from logs, files or the system’s own checks; the other labels say plainly when they are not.',
  lead: {
    title: 'Operations seat',
    headline: 'A US company’s core Quickbase app, taken over before its engineer left.',
    body: 'One engineer knew the app that runs scheduling, revenue, costs and billing. We wrote it down, kept the way changes were reviewed, and run it today.',
    proofIds: ['uc8-engineer-skill', 'uc4-features'],
    story: { page: 'customers' as Page, hash: 'operations-seat', label: 'Read the full story' },
    solution: { page: 'sol-ops-seat' as Page, label: 'How the seat works' },
  },
  groupsTitle: 'Other systems we run',
  groups: [
    { title: 'Accounting, CA and CPA firms', page: 'sol-audit' as Page, proofIds: ['uc1-ledger-flags', 'uc1-bank-rec', 'uc6-annual-review'] },
    { title: 'Agents where the team works', page: 'sol-whatsapp' as Page, proofIds: ['uc2-replay', 'uc3-draft-share'] },
  ],
  legendLabel: 'What the labels mean',
  footnote: 'Clients are anonymised and gave their consent.',
};

/** Home #how-it-works: one handover, start to finish (illustrative run log + numbered notes). */
export const SEAT_WALKTHROUGH = {
  eyebrow: 'How it works',
  title: 'One change request, from email to approval.',
  lede: 'This is what a normal day in the seat looks like. The app is mapped once, then every change follows the same steps.',
  steps: [
    { n: '01', title: 'Write the App Manual', body: 'Agents read every table, field, formula, report and automation and write it down in plain English. The App Manual is versioned whenever the app changes, and it is yours to keep.' },
    { n: '02', title: "Keep the expert's method", body: 'Before the person leaves, the way they review a change becomes a checklist that runs on every job.' },
    { n: '03', title: 'Change with guard rails', body: 'Every write saves the before-state and an undo file, refuses money tables and records it did not create, and is tested on a copy where the platform has no sandbox.' },
    { n: '04', title: 'A person approves', body: 'Screen changes stop at Save for your person to click. Anything that matters waits for a named approver.' },
  ],
  outcome: 'Your team keeps the decisions. The seat keeps the record.',
  linkLabel: 'How the operations seat works',
};

/** Home #handover-tools: two things a visitor can use before (or instead of) a call. */
export const HANDOVER_TOOLS = {
  eyebrow: 'Before you call',
  title: 'Check the handover yourself first.',
  lede: 'Both are free, and neither asks for your email.',
  items: [
    {
      page: 'handover-check' as Page,
      title: 'Handover risk check',
      body: 'Ten questions about the app and the person leaving. You get a list of what could break and what to fix first.',
    },
    {
      page: 'art-quickbase-handover-checklist' as Page,
      title: 'The handover checklist',
      body: 'What to do between the notice and the last day, step by step, written for the person who inherits the app.',
    },
  ],
};

/** Home #solutions: an index of what we install. The seat leads; no proof here (it lives in #proof). */
export const USE_CASES_SECTION = {
  eyebrow: 'What we install',
  title: 'Run the app. Keep what the expert knew.',
  lede: 'Every handover starts with these two. The other systems we run, for accounting firms, WhatsApp requests, inboxes and reporting, are on the solutions page.',
  allLabel: 'All solutions',
  byFirmLabel: 'By firm type',
};

/** The home page shows only these (the seat leads); the rest stay in MODULES for reuse and live on /solutions. */
export const HOME_MODULE_IDS = ['ops-seat', 'knowledge'];

export const MODULES: { id: string; title: string; job: string; page: Page }[] = [
  { id: 'ops-seat', title: 'Managed Quickbase, Airtable & Smartsheet', job: 'We take over the business app one person used to run, and run it every day.', page: 'sol-ops-seat' },
  { id: 'knowledge', title: 'Expert knowledge capture', job: "Turns the departing expert's method into a checklist that runs on every job.", page: 'sol-knowledge' },
  { id: 'audit', title: 'Audit & compliance back office', job: 'Parses every client export, tests every total in code and flags only what a reviewer must see.', page: 'sol-audit' },
  { id: 'vcfo', title: 'Virtual-CFO & MIS reporting', job: 'Builds the reports from one data set and refuses to finish unless the figures tie to the ledger.', page: 'sol-vcfo' },
  { id: 'whatsapp', title: 'WhatsApp AI desk', job: "Takes your team's requests on WhatsApp and posts checked work back.", page: 'sol-whatsapp' },
  { id: 'chief-of-staff', title: 'AI chief of staff', job: "Triages an executive's inbox overnight and leaves drafts in their voice.", page: 'sol-cos' },
  { id: 'review', title: 'Independent AI review', job: 'A blind second pass on work your team already did by hand.', page: 'sol-review' },
];

/** Home #not-a-fit: replaces the old comparison table. */
export const NOT_A_FIT = {
  eyebrow: 'Fit',
  title: 'Not a fit if…',
  lede: 'We would rather say no on the first call than take a seat we cannot run well.',
  items: [
    'You want software to run yourselves. We run the system for you; there is no new tool to learn.',
    'Nobody on your side can approve a change. Anything that matters waits for a named person.',
    'The app is being replaced in the next few months. Map it for the migration instead; we can help with that.',
    'You need someone on site every day. The seat works remotely, through the app and your inbox.',
    'You want a fixed price before anyone has looked at the app. Pricing comes in a written proposal after the free check.',
  ],
};

/**
 * Home #founder. FOUNDER TO CONFIRM: bio wording, photo (FOUNDER.photo is null until a real photo is
 * added to public/assets/), LinkedIn URL (null hides the link).
 */
export const FOUNDER = {
  eyebrow: 'Who runs it',
  name: 'Ashik Thomas',
  role: 'Founder, ExponentOS',
  bio: [
    'I build and run AI agent systems inside client operations in India and the United States: an operations seat for a US company’s business-critical app, an audit engine for a CA firm, a WhatsApp desk for a team and an inbox chief of staff for an executive.',
    'When you book a call, you talk to me, and I am the person accountable for the seat.',
  ],
  photo: null as { src: string; width: number; height: number } | null,
  linkedin: null as string | null,
  initials: 'AT',
};

/**
 * Home #faq copy. Items live in content/faq.json (also the FAQPage JSON-LD).
 * FOUNDER TO CONFIRM: the data-safety answer is deliberately conservative. Add hosting, model-provider or
 * DPA terms only once they are confirmed.
 */
export const FAQ = {
  eyebrow: 'FAQ',
  title: 'Questions people ask before they book.',
  aside: 'Something not covered here? Ask it on the call. We will tell you plainly whether we can take the seat.',
};

/** Also consumed by scripts/postbuild.mjs for FAQPage JSON-LD. Edit content/faq.json. */
export const FAQ_ITEMS: FaqItem[] = faqData;

export const FOOTER = {
  title: 'Start with one seat.',
  lede: 'A free 20-minute check tells you whether we can take it, with a written list of the risks. If it is a yes, you get a written proposal. Nothing is touched until you agree.',
};

/**
 * Social proof. Only add entries with WRITTEN permission from the person/company.
 * The UI hides these sections entirely while the arrays are empty.
 */
export const TESTIMONIALS: Testimonial[] = [];
export const LOGOS: LogoItem[] = [];

/**
 * Blog cover images shown on the site: WebP at 720 and 1024 px (sharp, quality 76), made from the 1024x1024 JPEGs
 * next to them. The JPEGs stay for link previews (`image` in seo/routes.json); not every app reads WebP there.
 */
const blogImage = (name: string) => ({
  src: `/assets/blog/${name}-1024.webp`,
  srcSet: `/assets/blog/${name}-720.webp 720w, /assets/blog/${name}-1024.webp 1024w`,
  width: 1024,
  height: 1024,
});
export const BLOG_IMAGES = {
  'operational-sovereignty': blogImage('operational-sovereignty'),
  'ai-chief-of-staff': blogImage('ai-chief-of-staff'),
};
