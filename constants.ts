/**
 * constants.ts: the single source of site copy.
 * Builders import from here; do not hard-code CTA text, prices or claims in components.
 *
 * HARD RULE: never invent customers, logos, testimonials, metrics, funding, team or press.
 *
 * NO PRICES ANYWHERE. The engagement model (content/engagement.json) is Diagnostic -> Build & install
 * -> Run, and pricing is scoped after the Diagnostic. Proof lives only in content/proof.json.
 *
 * FOUNDER TO CONFIRM before launch:
 *   - Legal entity name (previous index.html said "ExponentOS Inc."; unverified, not used)
 *   - Contact email (SITE_CONFIG.contactEmail is null until confirmed)
 *   - Social profiles (SITE_CONFIG.social is empty until confirmed; no sameAs in JSON-LD)
 *   - Privacy policy and terms pages (none exist yet)
 */
import {
  BarChart3,
  BookOpenCheck,
  Briefcase,
  Calculator,
  ClipboardCheck,
  Cpu,
  FileSpreadsheet,
  Inbox,
  Landmark,
  MessageSquare,
  ScanSearch,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import faqData from './content/faq.json';
import type {
  ArchitectureStep,
  NavLink,
  ComparisonKey,
  ComparisonRow,
  ComparisonValue,
  FaqItem,
  IconType,
  LogoItem,
  NavItem,
  Page,
  Pain,
  ResourceLink,
  Testimonial,
} from './types';

export const SITE_CONFIG = {
  name: 'ExponentOS',
  url: 'https://www.exponentos.com',
  ctaLink: 'https://calendar.app.google/w9U9vMTWTaDKa9gi9',
  ctaText: 'Book a call',
  ctaShort: 'Book a call',
  /** Canonical entity sentence. Use word for word (hero, JSON-LD, llms.txt, footer). Do not paraphrase. */
  entity:
    'ExponentOS designs, installs and runs AI agent systems inside the operations of professional-services firms and SMEs in India and the United States, starting with accounting, CA and CPA firms.',
  /** Always follows `entity`. */
  how: 'Tested engines do the numbers and AI works on top. The agents work where your team already works (WhatsApp, the inbox, your own drive), a person approves what matters, and every claim has a log behind it.',
  areaServed: ['India', 'United States'],
  tagline: 'AI agent systems for professional-services firms and SMEs.',
  reassurance: ['Diagnostic first', 'A person approves what matters', 'A log behind every claim'],
  contactEmail: null as string | null,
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
  { label: 'Audit & compliance back office', page: 'sol-audit', description: 'Every export parsed, every total tested' },
  { label: 'WhatsApp AI desk', page: 'sol-whatsapp', description: 'Team requests in, checked work out' },
  { label: 'AI chief of staff', page: 'sol-cos', description: 'Inbox and calendar, drafts in your voice' },
  { label: 'Virtual-CFO reporting', page: 'sol-vcfo', description: 'Reports that tie to the ledger' },
  { label: 'Independent AI review', page: 'sol-review', description: 'A second pass on manual work' },
  { label: 'Expert knowledge capture', page: 'sol-knowledge', description: "Your best reviewer's method, on every job" },
  { label: 'All solutions', page: 'solutions' },
];

export const RESOURCE_LINKS: ResourceLink[] = [
  { label: 'Blog', page: 'blog', description: 'Guides on AI agents for firms' },
  { label: 'Blueprint', page: 'blueprint', description: 'Systemise a professional-services firm with AI' },
  { label: 'Cockpit Rule', page: 'cockpit-rule', description: 'Decide what AI should run', isNew: true },
];

/** Header nav (desktop dropdowns + mobile accordions) and the footer columns. */
export const NAV_ITEMS: NavItem[] = [
  { type: 'menu', id: 'industries', label: 'Industries', items: INDUSTRY_LINKS },
  { type: 'menu', id: 'solutions', label: 'Solutions', items: SOLUTION_LINKS },
  { type: 'page', label: 'How we work', page: 'how-we-work' },
  { type: 'menu', id: 'resources', label: 'Resources', items: RESOURCE_LINKS },
];

export const HERO = {
  eyebrow: 'For accounting, CA and CPA firms, professional-services firms and SMEs',
  title: "Custom AI agents, installed and run inside your firm's operations.",
  /** Words in the title shown in the accent colour (the one highlight on the page). */
  highlight: 'installed and run',
  /** The lede is SITE_CONFIG.entity + ' ' + SITE_CONFIG.how, word for word (see Hero.tsx). */
  facts: ['Diagnostic → Build & install → Run', 'Evidence label on every claim', 'India and United States'],
  primaryCta: 'Book a call',
  secondaryCta: 'See how we work',
  /** proof.json ids for the strip under the hero. */
  proofIds: ['uc1-ledger-flags', 'uc2-replay', 'uc3-draft-share'],
  proofCaption: 'From systems we run today. Each figure carries its evidence label.',
};

/** Home #industries ("Who we build for"). */
export const INDUSTRIES: {
  eyebrow: string;
  title: string;
  lede: string;
  cards: { title: string; body: string; page: Page; linkLabel: string; icon: IconType }[];
} = {
  eyebrow: 'Industries',
  title: 'Who we build for',
  lede: 'We start where the work is numbers-heavy and has to be right: AI agents for accounting firms, CA firms and CPA firms. The same system then runs in other professional-services firms and SMEs.',
  cards: [
    {
      title: 'Accounting & CPA firms',
      body: 'Reconciliations, full-population ledger analysis, workpapers and month-end reporting, checked before your reviewer signs off.',
      page: 'ind-accounting',
      linkLabel: 'AI for accounting firms',
      icon: Calculator,
    },
    {
      title: 'CA firms in India',
      body: 'TDS rebuilt from the general ledger, GST workbooks checked in real Excel, bank reconciliation and ledger scrutiny that tie out.',
      page: 'ind-ca-india',
      linkLabel: 'AI for CA firms',
      icon: Landmark,
    },
    {
      title: 'Professional-services firms',
      body: 'Tax and advisory practices, consultancies and agencies whose teams run on WhatsApp, email and documents.',
      page: 'ind-professional-services',
      linkLabel: 'AI for professional services',
      icon: Briefcase,
    },
    {
      title: 'Executive office',
      body: 'An AI chief of staff for your inbox and calendar: drafts in your voice, and nothing is sent without you.',
      page: 'sol-cos',
      linkLabel: 'AI chief of staff',
      icon: Inbox,
    },
  ],
};

export const PROBLEM: {
  eyebrow: string;
  title: string;
  lede: string;
  pains: Pain[];
  closer: string;
} = {
  eyebrow: 'The problem',
  title: 'Your firm runs on people relaying work.',
  lede: 'Exports get downloaded, pasted, checked and forwarded by hand. The work gets done, but it depends on who is in the office and who has time to check it.',
  pains: [
    {
      title: 'Client exports in every shape',
      body: 'Every client sends a different ledger, bank statement or register. Checking it falls to whoever has time that week.',
      icon: FileSpreadsheet,
    },
    {
      title: 'Requests arrive as voice notes',
      body: 'Work comes in as WhatsApp voice notes, screenshots and forwarded threads, and someone has to turn each one into a task.',
      icon: MessageSquare,
    },
    {
      title: 'Inboxes and reports drift',
      body: 'Replies wait in the inbox, and the figures in reports and dashboards slowly stop matching the books they came from.',
      icon: Inbox,
    },
  ],
  closer: "More software logins don't fix it. Someone has to install the system, check it and run it.",
};

/** Home #solutions: the six use cases, each with one labelled proof (proof.json id) and its solution page. */
export const USE_CASES_SECTION = {
  eyebrow: 'Solutions',
  title: 'Six AI agent systems we install and run',
  lede: 'Custom AI agents for business work that has to be right. Each one runs on tested engines inside your systems, and each claim below carries its evidence label.',
  allLabel: 'All solutions',
};

export const MODULES: { id: string; title: string; job: string; proofId: string; page: Page; icon: IconType }[] = [
  {
    id: 'audit',
    title: 'Audit & compliance back office',
    job: 'Parses every client export, does every total and match in tested code, and flags only the lines a reviewer needs to see.',
    proofId: 'uc1-ledger-flags',
    page: 'sol-audit',
    icon: ClipboardCheck,
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp AI desk',
    job: "Takes your team's requests on WhatsApp, runs the work on tested engines and reviews it before anything reaches a client.",
    proofId: 'uc2-requests',
    page: 'sol-whatsapp',
    icon: MessageSquare,
  },
  {
    id: 'chief-of-staff',
    title: 'AI chief of staff',
    job: "Triages the executive's inbox overnight and leaves reply drafts in their voice. Nothing is sent without them.",
    proofId: 'uc3-draft-share',
    page: 'sol-cos',
    icon: Inbox,
  },
  {
    id: 'vcfo',
    title: 'Virtual-CFO & MIS reporting',
    job: "Builds the dashboard, MIS report and CFO pack from one data set, and refuses to finish unless the figures tie to the ledger.",
    proofId: 'uc6-annual-review',
    page: 'sol-vcfo',
    icon: BarChart3,
  },
  {
    id: 'review',
    title: 'Independent AI review',
    job: 'A blind second pass on work your team already did by hand, such as a manually sorted pile of documents, set beside their results.',
    proofId: 'uc7-cv-misses',
    page: 'sol-review',
    icon: ScanSearch,
  },
  {
    id: 'knowledge',
    title: 'Expert knowledge capture',
    job: "Turns your best reviewer's method into a written skill with checklists and red flags that runs on every job.",
    proofId: 'uc8-ledger-step',
    page: 'sol-knowledge',
    icon: BookOpenCheck,
  },
];

export const ARCHITECTURE: {
  eyebrow: string;
  title: string;
  lede: string;
  steps: ArchitectureStep[];
  outcome: string;
  linkLabel: string;
} = {
  eyebrow: 'How it works',
  title: 'Engines do the numbers. AI works on top. A person approves.',
  lede: 'Language models are good at reading, sorting and drafting, and unreliable at arithmetic. So the figures come from tested code, and the AI works on top of it.',
  steps: [
    {
      n: '01',
      title: 'Tested engines',
      body: 'Parsers read each export, and Python does every total, match and threshold test. The same input always gives the same answer.',
      icon: Cpu,
    },
    {
      n: '02',
      title: 'Agents where you work',
      body: 'The agents take requests and deliver work on WhatsApp, in the inbox and in your own drive. There is no new app for your team to learn.',
      icon: MessageSquare,
    },
    {
      n: '03',
      title: 'Checked before you see it',
      body: 'Verify scripts, test suites, recalculation in real Excel and an independent reviewer model check the work before a person does.',
      icon: ShieldCheck,
    },
    {
      n: '04',
      title: 'A person approves what matters',
      body: 'Human-in-the-loop by design: your reviewer signs off on anything that matters, and an audit trail sits behind every claim.',
      icon: UserCheck,
    },
  ],
  outcome: 'Your team keeps the judgement. The system keeps the record.',
  linkLabel: 'See how we work',
};

/** Home #proof: the evidence ledger (proof.json ids) and the label legend. */
export const EVIDENCE = {
  eyebrow: 'Proof',
  title: 'Evidence, labelled',
  lede: 'Every figure on this site says how we know it. Measured figures are counted from logs, files or the system’s own checks; the other labels say plainly when they are not.',
  proofIds: ['uc1-tds-rebuild', 'uc1-bank-rec', 'uc2-replay', 'uc3-missed-sweep', 'uc6-ties', 'uc8-engineer-skill'],
  footnote: 'Clients are anonymised.',
};

/**
 * Social proof. Only add entries with WRITTEN permission from the person/company.
 * The UI hides these sections entirely while the arrays are empty.
 */
export const TESTIMONIALS: Testimonial[] = [];
export const LOGOS: LogoItem[] = [];

const row = (label: string, ...v: [ComparisonValue, ComparisonValue, ComparisonValue, ComparisonValue]): ComparisonRow => ({
  label,
  values: { exponentOS: v[0], newHire: v[1], softwareTool: v[2], diyChatbot: v[3] },
});

/**
 * Home #comparison. No prices. "Partly" is used where it depends on the tool or the person:
 * a hire works in your channels and learns from feedback, but checks by hand and keeps no log;
 * software can validate and log inside its own app; DIY ChatGPT keeps chat history and custom
 * instructions, but nothing checks its arithmetic and nobody runs it for you.
 */
export const COMPARISON: {
  eyebrow: string;
  title: string;
  lede: string;
  columns: { key: ComparisonKey; label: string }[];
  rows: ComparisonRow[];
  footnote: string;
} = {
  eyebrow: 'Compare',
  title: 'An installed AI system vs the usual options',
  lede: 'How a system we install and run compares with hiring another person, buying a software subscription or building it yourself on ChatGPT.',
  columns: [
    { key: 'exponentOS', label: 'ExponentOS system' },
    { key: 'newHire', label: 'New hire' },
    { key: 'softwareTool', label: 'Software subscription' },
    { key: 'diyChatbot', label: 'DIY ChatGPT' },
  ],
  rows: [
    row('Works inside your existing channels and drive', 'yes', 'yes', 'partial', 'partial'),
    row('Deterministic checks on every figure', 'yes', 'no', 'partial', 'no'),
    row('Independent review before work reaches a client', 'yes', 'partial', 'no', 'no'),
    row('Log behind every output', 'yes', 'no', 'partial', 'partial'),
    row("Learns your reviewers' corrections as rules", 'yes', 'partial', 'no', 'partial'),
    row('Someone accountable for running it monthly', 'yes', 'yes', 'no', 'no'),
    row('Nothing new for your team to manage', 'yes', 'no', 'no', 'no'),
  ],
  footnote: '"Partly" means it depends on the person or the product: a careful hire can have their work reviewed, and some software validates and logs inside its own app.',
};

/**
 * Home #faq copy. Items live in content/faq.json (also the FAQPage JSON-LD).
 * FOUNDER TO CONFIRM: the data-safety answer is deliberately conservative (engines in the firm's own
 * drive, logged actions, approval before anything reaches a client). Add hosting, model-provider or
 * DPA terms only once they are confirmed.
 */
export const FAQ = {
  eyebrow: 'FAQ',
  title: 'Questions firms ask before they book.',
  aside: 'Something not covered here? Ask it on a call. We will tell you plainly whether your workflow is a fit.',
};

/** Also consumed by scripts/postbuild.mjs for FAQPage JSON-LD. Edit content/faq.json. */
export const FAQ_ITEMS: FaqItem[] = faqData;

export const FOOTER = {
  title: 'Put your first workflow on an engine.',
  lede: 'A paid Diagnostic maps your workflows and scopes the build. Pricing is set after it.',
};

/**
 * Blog cover images (converted from the PNG originals with sips, JPEG quality 78).
 * Source PNGs are 1024x1024, so no resampling was applied: both JPEGs are 1024x1024.
 */
export const BLOG_IMAGES = {
  'operational-sovereignty': { src: '/assets/blog/operational-sovereignty.jpg', width: 1024, height: 1024 },
  'ai-chief-of-staff': { src: '/assets/blog/ai-chief-of-staff.jpg', width: 1024, height: 1024 },
} as const;
