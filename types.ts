import type React from 'react';

/** Industry landing pages (components/templates/IndustryPage.tsx, content/industries/*.json). */
export type IndustryPageKey = 'ind-accounting' | 'ind-ca-india' | 'ind-professional-services';

/** Solution landing pages (components/templates/SolutionPage.tsx, content/solutions/*.json). */
export type SolutionPageKey = 'sol-ops-seat' | 'sol-audit' | 'sol-whatsapp' | 'sol-cos' | 'sol-vcfo' | 'sol-review' | 'sol-knowledge';

/** Hub pages (components/templates/HubPage.tsx, content/{industries,solutions}/index.json). */
export type HubPageKey = 'industries' | 'solutions';

/** Every page whose copy lives in a LandingContent JSON file. */
export type LandingPageKey = IndustryPageKey | SolutionPageKey | 'how-we-work';

import type { ArticleSlug } from './content/articles/slugs';

/** One page per Markdown article in content/articles (path /blog/<slug>). */
export type ArticlePageKey = `art-${ArticleSlug}`;

export type Page =
  | 'home'
  | HubPageKey
  | IndustryPageKey
  | SolutionPageKey
  | 'how-we-work'
  | 'customers'
  | ArticlePageKey
  | 'blueprint'
  | 'blog'
  | 'post-sovereignty'
  | 'post-cos'
  | 'cockpit-rule'
  | 'handover-check'
  | 'privacy'
  | 'terms'
  | 'notfound';

export type IconType = React.ElementType;

export interface Pain {
  title: string;
  body: string;
  icon: IconType;
}

export interface ArchitectureStep {
  n: string;
  title: string;
  body: string;
  icon: IconType;
}

export type ComparisonValue = 'yes' | 'no' | 'partial';

export type ComparisonKey = 'exponentOS' | 'newHire' | 'softwareTool' | 'diyChatbot';

export interface ComparisonRow {
  label: string;
  values: Record<ComparisonKey, ComparisonValue>;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Only add with written permission from the person quoted. */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  logoSrc?: string;
  permission: true;
}

/** Only add with written permission from the company. */
export interface LogoItem {
  name: string;
  src: string;
  href?: string;
}

/** A link inside a nav menu (header dropdown, mobile accordion, footer column). */
export interface NavLink {
  label: string;
  page: Page;
  description?: string;
  isNew?: boolean;
}

/** Legacy name: a Resources menu link. */
export interface ResourceLink extends NavLink {
  description: string;
}

/** Top-level header nav item: a direct page link or a dropdown menu. */
export type NavItem =
  | { type: 'page'; label: string; page: Page }
  | { type: 'menu'; id: string; label: string; items: NavLink[] };

/* ------------------------------------------------------------------------------------------------
 * Content schema. Copy for industry / solution / hub / how-we-work pages lives in content/*.json and
 * is registered (and validated) in content/index.ts. Proof lives ONLY in content/proof.json.
 * ---------------------------------------------------------------------------------------------- */

export type EvidenceLabel = 'Measured' | 'Self-reported' | 'Shipped' | 'Client-reported' | 'Pilot';

export const EVIDENCE_LABELS: readonly EvidenceLabel[] = ['Measured', 'Self-reported', 'Shipped', 'Client-reported', 'Pilot'];

export interface ProofPoint {
  id: string;
  useCase: 1 | 2 | 3 | 4 | 6 | 7 | 8;
  label: EvidenceLabel;
  /** Short headline figure, e.g. '0.26%'. Optional. */
  stat?: string;
  text: string;
  /** Shown in small muted text under the proof, e.g. 'One pilot job'. */
  caveat?: string;
}

export interface ContentTable {
  caption: string;
  /** Header row. columns[0] labels the row-header column. */
  columns: string[];
  /** Each row: row[0] is the row header (<th scope="row">), the rest are cells. */
  rows: string[][];
}

export interface ContentBullet {
  title?: string;
  text: string;
  link?: { page: Page; label: string };
  /** A proof.json id; renders a small evidence badge + stat next to the bullet. */
  proofId?: string;
}

export interface ContentSection {
  /** Anchor id for the H2 (kebab-case, unique on the page). */
  id: string;
  heading: string;
  body?: string[];
  bullets?: ContentBullet[];
  /** Render bullets as an <ol>. */
  ordered?: boolean;
  table?: ContentTable;
  /** proof.json ids shown under this section and collected into the page's proof block. */
  proofIds?: string[];
}

export interface LandingContent {
  page: Page;
  kind: 'industry' | 'solution';
  eyebrow: string;
  h1: string;
  /** 40-60 words. Rendered as the first <p> after the H1, and used as the Service description. */
  definition: string;
  lede?: string;
  /** ISO date, e.g. '2026-11-29'. Rendered as 'Updated 29 Nov 2026'. */
  updated: string;
  heroProofIds?: string[];
  atAGlance?: { for: string; problem: string; install: string };
  worksWith?: { title: string; items: string[]; note: string };
  sections: ContentSection[];
  faq: FaqItem[];
  related: Page[];
  cta?: { title: string; body: string };
  service: { name: string; serviceType: string; areaServed: ('IN' | 'US')[]; audience: string };
}

export interface HubContent {
  page: Page;
  eyebrow: string;
  h1: string;
  definition: string;
  updated: string;
  intro?: string[];
  /** Child pages shown as cards (must have LandingContent). */
  items: Page[];
  extraCard?: { title: string; body: string; page: Page };
  faq?: FaqItem[];
}

/** What a link card shows for a landing or hub page (built from its content JSON by scripts/vite-content.ts). */
export interface PageCardSource {
  /** Service name (landing) or eyebrow (hub). */
  name: string;
  h1: string;
  definition: string;
  /** First proof on the page. */
  proofId?: string;
}

/** /customers: anonymised stories. Figures come only from proof.json (by id); story copy has no digits. */
export interface CustomerStory {
  id: string;
  title: string;
  client: string;
  region: 'IN' | 'US';
  system: string;
  situation: string[];
  whatWeDid: string[];
  headlineProofId: string;
  proofIds: string[];
  solution: Page;
  linkLabel: string;
  /** Optional second link, e.g. a guide to the same job. */
  resource?: { page: Page; label: string };
}

export interface CustomersContent {
  page: 'customers';
  eyebrow: string;
  h1: string;
  definition: string;
  updated: string;
  stories: CustomerStory[];
  cta: { title: string; body: string };
}

/**
 * /handover-risk-check. 'yes' means covered; 'no' and 'unsure' are gaps. 'first' gaps are listed as urgent.
 * `gone` replaces priority / fix when the person has already left (their help is no longer available).
 */
export type RiskPriority = 'first' | 'next';

export interface RiskQuestion {
  id: string;
  /** Short name, used in the result. */
  name: string;
  question: string;
  /** What goes wrong if this is not covered. */
  risk: string;
  fix: string;
  priority: RiskPriority;
  gone?: { priority?: RiskPriority; fix?: string };
}

export interface HandoverCheckContent {
  page: 'handover-check';
  eyebrow: string;
  h1: string;
  definition: string;
  updated: string;
  timing: { question: string; options: { id: 'here' | 'gone'; label: string }[] };
  questions: RiskQuestion[];
  cta: { title: string; body: string };
  ctaClear: { title: string; body: string };
  faq: FaqItem[];
}

export interface EngagementStep {
  id: 'diagnostic' | 'build' | 'run';
  name: string;
  summary: string;
  whatHappens: string[];
  youGet: string[];
  youDecide: string;
}

export interface EngagementContent {
  steps: EngagementStep[];
  pricingNote: string;
}

/**
 * JSON imports widen string literals to `string`, so content files are checked against these widened
 * shapes with `satisfies` (field names / structure), and content/index.ts validates the literal
 * values (pages, labels, proof ids) at module load. A bad file fails typecheck or the build.
 */
export type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? Widen<U>[]
        : T extends object
          ? { [K in keyof T]: Widen<T[K]> }
          : T;
