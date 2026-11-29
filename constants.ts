/**
 * constants.ts: the single source of site copy.
 * Builders import from here; do not hard-code CTA text, prices or claims in components.
 *
 * HARD RULE: never invent customers, logos, testimonials, metrics, funding, team or press.
 *
 * FOUNDER TO CONFIRM before launch:
 *   - Guarantee terms (SITE_CONFIG.guarantee): "measurable hours back" and "refund first month in full"
 *   - The 'Recommended start' badge on the Operations tier (previously the highlight sat on T3 / Strategic)
 *   - The 48-hour onboarding claim
 *   - Legal entity name (previous index.html said "ExponentOS Inc."; unverified, not used)
 *   - Contact email (SITE_CONFIG.contactEmail is null until confirmed)
 *   - Social profiles (SITE_CONFIG.social is empty until confirmed; no sameAs in JSON-LD)
 *   - Privacy policy and terms pages (none exist yet)
 */
import { Inbox, Receipt, Presentation, Repeat, Cpu, ShieldCheck, UserCheck } from 'lucide-react';
import faqData from './content/faq.json';
import type {
  ArchitectureStep,
  ComparisonKey,
  ComparisonRow,
  ComparisonValue,
  FaqItem,
  LogoItem,
  Module,
  NavItem,
  Pain,
  PricingTier,
  ResourceLink,
  Testimonial,
  WeekItem,
} from './types';

export const SITE_CONFIG = {
  name: 'ExponentOS',
  url: 'https://exponentos.com',
  ctaLink: 'https://calendar.app.google/w9U9vMTWTaDKa9gi9',
  ctaText: 'Book a 15-min fit call',
  ctaShort: 'Book a call',
  priceFrom: '$550/mo',
  onboarding: 'Live in 48 hours',
  tagline: 'AI Chief of Staff for founders. Every output human-verified.',
  guarantee: {
    title: 'The 30-day guarantee',
    short: '30-day guarantee',
    full: "If you don't get measurable hours back in your first 30 days, we refund your first month in full.",
  },
  reassurance: ['Month-to-month', 'No long-term contracts', 'Live in 48 hours'],
  cooCost: '$200K–$400K a year',
  contactEmail: null as string | null,
  social: [] as { label: string; href: string }[],
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'How it works', type: 'section', target: 'how-it-works' },
  { label: 'What we do', type: 'section', target: 'what-we-do' },
  { label: 'Pricing', type: 'section', target: 'pricing' },
  { label: 'FAQ', type: 'section', target: 'faq' },
];

export const RESOURCE_LINKS: ResourceLink[] = [
  { label: 'Blog', page: 'blog', description: 'Practical plays on AI leverage' },
  { label: 'Blueprint', page: 'blueprint', description: 'Systemize a service firm without new headcount' },
  { label: 'Cockpit Rule', page: 'cockpit-rule', description: 'Decide what AI should run', isNew: true },
  { label: 'Playbooks', page: 'casestudies', description: 'Example workflows we install' },
];

export const HERO = {
  eyebrow: 'AI Chief of Staff for founders · Every output human-verified',
  title: "Stop being your company's admin department.",
  lede: "ExponentOS is a done-for-you Chief of Staff system. AI drafts, sorts and schedules. Vetted operators check every output. One dedicated Pod Lead runs it all. You approve; you don't manage.",
  facts: ['Live in 48 hours', 'From $550/mo', 'Month-to-month'],
  secondaryCta: 'See plans & pricing',
};

export const PROBLEM: {
  eyebrow: string;
  title: string;
  lede: string;
  pains: Pain[];
  closer: string;
} = {
  eyebrow: 'The problem',
  title: 'Everything still runs through you.',
  lede: 'You built something that works. Now every email, invoice, deck and approval waits on you. Your title is CEO; your job is task approver.',
  pains: [
    { title: 'The inbox owns your mornings', body: 'Hours go to sorting, replying and chasing threads that never needed you.', icon: Inbox },
    { title: "You're your own A/R clerk", body: 'Invoices slip past due because following up is awkward and nobody else owns it.', icon: Receipt },
    { title: 'Your best ideas never ship', body: 'Decks eat whole days, and the podcast you recorded never becomes content.', icon: Presentation },
  ],
  closer: 'Hiring helps until you are managing the hire. ExponentOS takes the work, not your attention.',
};

export const MODULES: Module[] = [
  {
    id: 'content',
    title: 'One recording, a month of content',
    problem: 'Your best thinking is stuck in a podcast file or a voice memo.',
    solution:
      'Send one pillar asset: a recording, talk or long post. AI turns it into a 42-piece, multi-platform content calendar for the month, an editor checks every piece, and it is scheduled for your approval. You go from content creator to content approver.',
    outputs: ['42-piece monthly calendar', 'Edited by a human', 'Scheduled for your approval'],
    icon: Repeat,
  },
  {
    id: 'inbox-ar',
    title: 'Inbox triaged. Invoices chased.',
    problem: "You're your own inbox janitor and accounts-receivable clerk.",
    solution:
      'Every morning your inbox is sorted into what needs you, what we handled and what can wait, delivered as a Daily Digest. Overdue invoices get polite, persistent follow-ups on a schedule you approve.',
    outputs: ['Daily Digest', 'Drafted replies', 'Invoice follow-ups'],
    icon: Inbox,
  },
  {
    id: 'decks',
    title: 'Notes in. Client-ready deck in 24 hours.',
    problem: 'A critical pitch deck can eat 10 hours of your week.',
    solution:
      'Send raw notes, a voice memo or a rough outline. Within 24 hours you get back a narrative-driven, on-brand presentation, checked by a person before it reaches you.',
    outputs: ['Narrative outline', 'Designed slides', 'Back in 24 hours'],
    icon: Presentation,
  },
];

export const ARCHITECTURE: {
  eyebrow: string;
  title: string;
  lede: string;
  steps: ArchitectureStep[];
  outcome: string;
} = {
  eyebrow: 'How it works',
  title: 'AI speed. Human judgment. One accountable lead.',
  lede: 'Every task moves through three layers, so nothing ships unchecked and you only ever talk to one person.',
  steps: [
    { n: '01', title: 'AI drafts', body: 'AI handles the volume: sorting email, drafting replies, cutting content and building first-draft slides, in minutes rather than days.', icon: Cpu },
    { n: '02', title: 'Operators verify', body: 'Vetted human operators review every output for accuracy, tone and context before anything goes out.', icon: ShieldCheck },
    { n: '03', title: 'Your Pod Lead owns it', body: 'One dedicated Pod Lead runs your account, learns how you work, and is the one person you deal with.', icon: UserCheck },
  ],
  outcome: 'You approve. You don’t manage.',
};

export const WEEK: {
  eyebrow: string;
  title: string;
  lede: string;
  items: WeekItem[];
  footnote: string;
} = {
  eyebrow: 'A week with ExponentOS',
  title: 'What a week with ExponentOS looks like',
  lede: 'An illustrative week on the Growth plan. Exact deliverables depend on your plan.',
  items: [
    { day: 'Mon', title: 'Daily Digest', body: "Your inbox, sorted: what needs you, what's handled, what can wait." },
    { day: 'Tue', title: 'Invoices followed up', body: 'Overdue invoices chased on the schedule you approved.' },
    { day: 'Wed', title: 'Content ready for review', body: "Last week's recording, turned into a month of scheduled posts." },
    { day: 'Thu', title: 'Deck delivered', body: 'Raw notes in the morning, a client-ready deck back within 24 hours.' },
    { day: 'Fri', title: 'Next week, cleared', body: 'Calendar conflicts resolved, travel booked, the week ahead mapped.' },
  ],
  footnote: 'We map your actual week with you on the intro call.',
};

/**
 * Social proof. Only add entries with WRITTEN permission from the person/company.
 * The UI hides these sections entirely while the arrays are empty.
 */
export const TESTIMONIALS: Testimonial[] = [];
export const LOGOS: LogoItem[] = [];

export const CALCULATOR = {
  eyebrow: 'Do the math',
  title: 'What is your admin time actually costing you?',
  lede: 'Plug in your own numbers. This is your estimate, not a promise of results.',
  hoursLabel: 'Hours a week you spend on admin',
  rateLabel: 'What an hour of your time is worth',
  defaults: { hours: 15, rate: 250 },
  ranges: {
    hours: [2, 40, 1] as [min: number, max: number, step: number],
    rate: [50, 1000, 25] as [min: number, max: number, step: number],
  },
  weeksPerMonth: 4.33,
  cta: 'See which plan pays for itself',
};

const row = (label: string, ...v: [ComparisonValue, ComparisonValue, ComparisonValue, ComparisonValue]): ComparisonRow => ({
  label,
  values: { exponentOS: v[0], virtualAssistant: v[1], fullTimeCOO: v[2], diyTools: v[3] },
});

export const COMPARISON: {
  eyebrow: string;
  title: string;
  lede: string;
  columns: { key: ComparisonKey; label: string }[];
  cost: Record<ComparisonKey, string>;
  rows: ComparisonRow[];
} = {
  eyebrow: 'Compare',
  title: 'ExponentOS vs. the usual options',
  lede: 'What you get for the money, side by side.',
  columns: [
    { key: 'exponentOS', label: 'ExponentOS' },
    { key: 'virtualAssistant', label: 'Virtual assistant' },
    { key: 'fullTimeCOO', label: 'Full-time COO' },
    { key: 'diyTools', label: 'DIY tools' },
  ],
  cost: {
    exponentOS: '$550–$3,000/mo',
    virtualAssistant: '$2K–$5K/mo',
    fullTimeCOO: '~$17K–$33K/mo',
    diyTools: '$200–$500/mo + your time',
  },
  rows: [
    row('Nothing new to train or manage', 'yes', 'no', 'no', 'partial'),
    row('AI automation with human review', 'yes', 'no', 'no', 'partial'),
    row('Strategic decision support', 'yes', 'no', 'yes', 'no'),
    row('Content repurposing', 'yes', 'partial', 'no', 'no'),
    row('Financial ops & invoice follow-up', 'yes', 'no', 'yes', 'no'),
    row('Live in 48 hours', 'yes', 'no', 'no', 'partial'),
    row('Scales without hiring', 'yes', 'no', 'no', 'partial'),
  ],
};

export const PRICING = {
  eyebrow: 'Pricing',
  title: 'Start with your inbox. Grow into a full Chief of Staff.',
  lede: 'Month-to-month. No long-term contracts. Upgrade any time; downgrade at the next billing cycle.',
};

const tier = (t: Omit<PricingTier, 'description' | 'valueProp'>): PricingTier => ({
  ...t,
  description: t.tagline,
  valueProp: t.tagline,
});

/**
 * Prices are mirrored in the ProfessionalService JSON-LD in scripts/postbuild.mjs
 * (lowPrice 550, highPrice 3000, offerCount 4). Keep both in sync.
 *
 * The 'Recommended start' badge on Operations aligns with the FAQ ("We recommend starting with
 * Operations"). FOUNDER TO CONFIRM (the highlight was previously on T3 / Strategic).
 */
export const PRICING_TIERS: PricingTier[] = [
  tier({
    id: 'clarity',
    name: 'Clarity',
    price: 550,
    tagline: 'Your inbox, triaged every morning.',
    features: ['Inbox triage and prioritization', 'Daily Digest of what needs you', 'Async updates from your Pod Lead'],
    cta: 'Start with Clarity',
  }),
  tier({
    id: 'operations',
    name: 'Operations',
    price: 1150,
    tagline: 'Calendar, travel and admin, handled.',
    features: ['Everything in Clarity', 'Full calendar management', 'Travel logistics', 'Executive admin support'],
    cta: 'Start with Operations',
    highlight: true,
    badge: 'Recommended start',
  }),
  tier({
    id: 'growth',
    name: 'Growth',
    price: 2050,
    tagline: 'Content, marketing and finance ops.',
    features: ['Everything in Operations', 'Content engine: one recording, a month of content', 'Marketing operations', 'Financial ops and invoice follow-up'],
    cta: 'Start with Growth',
  }),
  tier({
    id: 'chief-of-staff',
    name: 'Chief of Staff',
    price: 3000,
    tagline: 'The full Chief of Staff system.',
    features: ['Everything in Growth', 'Sales operations', 'HR admin', 'Priority access to your Pod Lead'],
    cta: 'Get the full system',
  }),
];

export const FAQ = {
  eyebrow: 'FAQ',
  title: 'Straight answers before you book.',
  aside: 'Still have questions? Ask them on a 15-min call.',
};

/** Also consumed by scripts/postbuild.mjs for FAQPage JSON-LD. Edit content/faq.json. */
export const FAQ_ITEMS: FaqItem[] = faqData;

export const FOOTER = {
  title: 'Get back to the work only you can do.',
  lede: 'Admin, content and finance ops, handled by AI and checked by people. From $550/mo.',
};

/**
 * Blog cover images (converted from the PNG originals with sips, JPEG quality 78).
 * Source PNGs are 1024x1024, so no resampling was applied: both JPEGs are 1024x1024.
 */
export const BLOG_IMAGES = {
  'operational-sovereignty': { src: '/assets/blog/operational-sovereignty.jpg', width: 1024, height: 1024 },
  'ai-chief-of-staff': { src: '/assets/blog/ai-chief-of-staff.jpg', width: 1024, height: 1024 },
} as const;
