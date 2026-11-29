import type React from 'react';

export type Page =
  | 'home'
  | 'blueprint'
  | 'casestudies'
  | 'blog'
  | 'post-sovereignty'
  | 'post-cos'
  | 'cockpit-rule'
  | 'notfound';

export type IconType = React.ElementType;

/** A pricing tier. `description` and `valueProp` are legacy aliases of `tagline`. */
export interface PricingTier {
  id: string;
  name: string;
  price: number;
  tagline: string;
  features: string[];
  cta: string;
  highlight?: boolean;
  badge?: string;
  /** @deprecated use tagline */
  description?: string;
  /** @deprecated use tagline */
  valueProp?: string;
}

/** Legacy name kept for older imports. */
export type Tier = PricingTier;

export interface Module {
  id: string;
  title: string;
  problem: string;
  solution: string;
  outputs: string[];
  icon: IconType;
}

/** Legacy name kept for older imports. */
export type Feature = Module;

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

export interface WeekItem {
  day: string;
  title: string;
  body: string;
}

export type ComparisonValue = 'yes' | 'no' | 'partial';

export type ComparisonKey = 'exponentOS' | 'virtualAssistant' | 'fullTimeCOO' | 'diyTools';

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

export interface NavItem {
  label: string;
  type: 'section';
  target: string;
}

export interface ResourceLink {
  label: string;
  page: Page;
  description: string;
  isNew?: boolean;
}
