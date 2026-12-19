/**
 * Content registry. Every industry / solution / hub / how-we-work page reads its copy from here.
 *
 * - JSON files are checked against widened shapes with `satisfies` (structure, field names, types).
 * - validate*() then checks the literal values (pages, kinds, evidence labels, proof ids, ISO dates)
 *   at module load, so a bad file fails typecheck or `npm run build` (the SSR prerender imports this).
 *
 * proof.json is the SINGLE source of proof. Pages reference proof by id; never restate a number in copy.
 * It is written from exponentos-case-research/02-use-cases.md, use cases 1, 2, 3, 4, 6, 7 and 8.
 * The founder confirmed client consent for the anonymised case material on 2026-12-12 (no names).
 */
import type {
  CustomersContent,
  EngagementContent,
  EvidenceLabel,
  HubContent,
  HubPageKey,
  LandingContent,
  LandingPageKey,
  Page,
  ProofPoint,
  Widen,
} from '../types';
import { EVIDENCE_LABELS } from '../types';
import { PAGE_TO_PATH } from '../lib/router';

import proofJson from './proof.json';
import engagementJson from './engagement.json';
import customersJson from './customers.json';
import accountingFirms from './industries/accounting-firms.json';
import caFirmsIndia from './industries/ca-firms-india.json';
import professionalServices from './industries/professional-services.json';
import industriesHub from './industries/index.json';
import operationsSeat from './solutions/operations-seat.json';
import auditCompliance from './solutions/audit-compliance-automation.json';
import whatsappDesk from './solutions/whatsapp-ai-desk.json';
import aiChiefOfStaff from './solutions/ai-chief-of-staff.json';
import virtualCfo from './solutions/virtual-cfo-reporting.json';
import independentReview from './solutions/independent-ai-review.json';
import knowledgeCapture from './solutions/expert-knowledge-capture.json';
import solutionsHub from './solutions/index.json';
import howWeWork from './how-we-work.json';
import evidenceLabelsJson from './evidence-labels.json';

const PROOF_JSON = proofJson satisfies Widen<ProofPoint>[];
const ENGAGEMENT_JSON = engagementJson satisfies Widen<EngagementContent>;

const LANDING_JSON = {
  'ind-accounting': accountingFirms,
  'ind-ca-india': caFirmsIndia,
  'ind-professional-services': professionalServices,
  'sol-ops-seat': operationsSeat,
  'sol-audit': auditCompliance,
  'sol-whatsapp': whatsappDesk,
  'sol-cos': aiChiefOfStaff,
  'sol-vcfo': virtualCfo,
  'sol-review': independentReview,
  'sol-knowledge': knowledgeCapture,
  'how-we-work': howWeWork,
} satisfies Record<LandingPageKey, Widen<LandingContent>>;

const HUB_JSON = {
  industries: industriesHub,
  solutions: solutionsHub,
} satisfies Record<HubPageKey, Widen<HubContent>>;

/* ---------------------------------------------------------------- validation */

const fail = (where: string, msg: string): never => {
  throw new Error(`[content] ${where}: ${msg}`);
};
const isPage = (p: string): p is Page => Object.prototype.hasOwnProperty.call(PAGE_TO_PATH, p);
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const USE_CASES = [1, 2, 3, 4, 6, 7, 8];

function validateProof(list: Widen<ProofPoint>[]): ProofPoint[] {
  const seen = new Set<string>();
  for (const p of list) {
    if (seen.has(p.id)) fail('proof.json', `duplicate id "${p.id}"`);
    seen.add(p.id);
    if (!EVIDENCE_LABELS.includes(p.label as EvidenceLabel)) fail('proof.json', `"${p.id}" has unknown label "${p.label}"`);
    if (!USE_CASES.includes(p.useCase)) fail('proof.json', `"${p.id}" uses a use case that is not allowed (${p.useCase})`);
  }
  return list as ProofPoint[];
}

export const PROOF: ProofPoint[] = validateProof(PROOF_JSON);
export const PROOF_BY_ID: Record<string, ProofPoint> = Object.fromEntries(PROOF.map((p) => [p.id, p]));

const checkProofIds = (where: string, ids: string[] | undefined) => {
  for (const id of ids ?? []) if (!PROOF_BY_ID[id]) fail(where, `unknown proof id "${id}"`);
};
const checkPage = (where: string, p: string) => {
  if (!isPage(p)) fail(where, `unknown page "${p}"`);
};
const checkFaq = (where: string, faq: { question: string; answer: string }[] | undefined) => {
  for (const q of faq ?? []) if (!q.question.trim() || !q.answer.trim()) fail(where, 'FAQ item with an empty question or answer');
};
/** Copy guard: no prices or retired claims anywhere in content (see CLAUDE.md "no prices anywhere"). */
const BANNED = [/\$\s?\d/, /\bUSD\s?\d/i, /₹\s?\d/, /\bINR\s?\d/i, /\bfrom \$/i, /\/mo\b/, /48 hours/i, /Pod Lead/];
const checkCopy = (where: string, value: unknown) => {
  const text = JSON.stringify(value);
  for (const re of BANNED) if (re.test(text)) fail(where, `banned copy matched ${re} (no prices, no retired claims)`);
};
checkCopy('proof.json', PROOF);

function validateLanding(key: LandingPageKey, c: Widen<LandingContent>): LandingContent {
  const where = `${key}.json`;
  if (c.page !== key) fail(where, `page must be "${key}", got "${c.page}"`);
  if (c.kind !== 'industry' && c.kind !== 'solution') fail(where, `kind must be industry|solution`);
  if (!ISO_DATE.test(c.updated)) fail(where, `updated must be YYYY-MM-DD`);
  if (!c.definition.trim()) fail(where, 'definition is empty');
  checkProofIds(where, c.heroProofIds);
  const ids = new Set<string>();
  for (const s of c.sections) {
    if (ids.has(s.id)) fail(where, `duplicate section id "${s.id}"`);
    ids.add(s.id);
    checkProofIds(`${where} #${s.id}`, s.proofIds);
    for (const b of s.bullets ?? []) {
      if (b.proofId) checkProofIds(`${where} #${s.id}`, [b.proofId]);
      if (b.link) checkPage(`${where} #${s.id}`, b.link.page);
    }
    if (s.table) {
      for (const r of s.table.rows)
        if (r.length !== s.table.columns.length) fail(`${where} #${s.id}`, 'table row length != columns length');
    }
  }
  c.related.forEach((p) => checkPage(where, p));
  checkFaq(where, c.faq);
  checkCopy(where, c);
  for (const a of c.service.areaServed) if (a !== 'IN' && a !== 'US') fail(where, `areaServed must be IN|US`);
  return c as LandingContent;
}

function validateHub(key: HubPageKey, c: Widen<HubContent>): HubContent {
  const where = `${key}/index.json`;
  if (c.page !== key) fail(where, `page must be "${key}"`);
  if (!ISO_DATE.test(c.updated)) fail(where, `updated must be YYYY-MM-DD`);
  c.items.forEach((p) => checkPage(where, p));
  if (c.extraCard) checkPage(where, c.extraCard.page);
  checkFaq(where, c.faq);
  checkCopy(where, c);
  return c as HubContent;
}

export const CONTENT_BY_PAGE = Object.fromEntries(
  (Object.keys(LANDING_JSON) as LandingPageKey[]).map((k) => [k, validateLanding(k, LANDING_JSON[k])])
) as Record<LandingPageKey, LandingContent>;

export const HUBS = Object.fromEntries(
  (Object.keys(HUB_JSON) as HubPageKey[]).map((k) => [k, validateHub(k, HUB_JSON[k])])
) as Record<HubPageKey, HubContent>;

export const ENGAGEMENT = ENGAGEMENT_JSON as EngagementContent;
checkCopy('engagement.json', ENGAGEMENT);
if (ENGAGEMENT.steps.map((s) => s.id).join(',') !== 'diagnostic,build,run') {
  fail('engagement.json', 'steps must be diagnostic, build, run (in order)');
}

/** Evidence label definitions (legend). Order = display order. */
export const EVIDENCE_DEFINITIONS = (evidenceLabelsJson satisfies Widen<{ label: EvidenceLabel; definition: string }>[]) as {
  label: EvidenceLabel;
  definition: string;
}[];
for (const d of EVIDENCE_DEFINITIONS) {
  if (!EVIDENCE_LABELS.includes(d.label)) fail('evidence-labels.json', `unknown label "${d.label}"`);
}
/** The four labels named in public copy ("Measured, Self-reported, Shipped or Client-reported"). */
export const PUBLIC_EVIDENCE_LABELS: EvidenceLabel[] = ['Measured', 'Self-reported', 'Shipped', 'Client-reported'];

/** Type guards for templates. */
export const isLandingPage = (p: Page): p is LandingPageKey => Object.prototype.hasOwnProperty.call(CONTENT_BY_PAGE, p);
export const isHubPage = (p: Page): p is HubPageKey => Object.prototype.hasOwnProperty.call(HUBS, p);

/** Every proof id used by a page (hero + sections + bullets), de-duplicated, in order. */
export function proofIdsFor(c: LandingContent): string[] {
  const out: string[] = [];
  const add = (id?: string) => id && !out.includes(id) && out.push(id);
  c.heroProofIds?.forEach(add);
  for (const s of c.sections) {
    s.proofIds?.forEach(add);
    s.bullets?.forEach((b) => add(b.proofId));
  }
  return out;
}

/** /customers. Proof by id only: the story copy itself may not contain digits (no restated figures). */
function validateCustomers(c: Widen<CustomersContent>): CustomersContent {
  const where = 'customers.json';
  if (c.page !== 'customers') fail(where, 'page must be "customers"');
  if (!ISO_DATE.test(c.updated)) fail(where, 'updated must be YYYY-MM-DD');
  const ids = new Set<string>();
  for (const s of c.stories) {
    const w = `${where} #${s.id}`;
    if (ids.has(s.id)) fail(w, 'duplicate story id');
    ids.add(s.id);
    if (s.region !== 'IN' && s.region !== 'US') fail(w, 'region must be IN|US');
    checkProofIds(w, [s.headlineProofId, ...s.proofIds]);
    checkPage(w, s.solution);
    const copy = [s.title, s.client, s.system, ...s.situation, ...s.whatWeDid].join(' ');
    if (/\d/.test(copy)) fail(w, 'story copy contains a digit: reference figures from proof.json by id');
  }
  checkCopy(where, c);
  return c as CustomersContent;
}

export const CUSTOMERS: CustomersContent = validateCustomers(customersJson satisfies Widen<CustomersContent>);
