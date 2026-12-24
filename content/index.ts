/**
 * Content registry for the prerender (entry-server.tsx) and scripts/postbuild.mjs: every page's copy, validated.
 *
 * BUILD ONLY. It holds all page copy, so client code must not import it. The browser gets shared data from
 * content/shared.ts, hubs from content/hubs.ts, and each landing page's copy from content/loaders.ts.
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
  EvidenceLabel,
  HandoverCheckContent,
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

import { ENGAGEMENT, EVIDENCE_DEFINITIONS, PROOF, PROOF_BY_ID } from './shared';
import { HUBS } from './hubs';
import customersJson from './customers.json';
import handoverCheckJson from './handover-check.json';
import accountingFirms from './industries/accounting-firms.json';
import caFirmsIndia from './industries/ca-firms-india.json';
import professionalServices from './industries/professional-services.json';
import operationsSeat from './solutions/operations-seat.json';
import auditCompliance from './solutions/audit-compliance-automation.json';
import whatsappDesk from './solutions/whatsapp-ai-desk.json';
import aiChiefOfStaff from './solutions/ai-chief-of-staff.json';
import virtualCfo from './solutions/virtual-cfo-reporting.json';
import independentReview from './solutions/independent-ai-review.json';
import knowledgeCapture from './solutions/expert-knowledge-capture.json';
import howWeWork from './how-we-work.json';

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

/* ---------------------------------------------------------------- validation */

const fail = (where: string, msg: string): never => {
  throw new Error(`[content] ${where}: ${msg}`);
};
const isPage = (p: string): p is Page => Object.prototype.hasOwnProperty.call(PAGE_TO_PATH, p);
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const USE_CASES = [1, 2, 3, 4, 6, 7, 8];

function validateProof(list: Widen<ProofPoint>[]): void {
  const seen = new Set<string>();
  for (const p of list) {
    if (seen.has(p.id)) fail('proof.json', `duplicate id "${p.id}"`);
    seen.add(p.id);
    if (!EVIDENCE_LABELS.includes(p.label as EvidenceLabel)) fail('proof.json', `"${p.id}" has unknown label "${p.label}"`);
    if (!USE_CASES.includes(p.useCase)) fail('proof.json', `"${p.id}" uses a use case that is not allowed (${p.useCase})`);
  }
}
validateProof(PROOF);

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

function validateHub(key: HubPageKey, c: Widen<HubContent>): void {
  const where = `${key}/index.json`;
  if (c.page !== key) fail(where, `page must be "${key}"`);
  if (!ISO_DATE.test(c.updated)) fail(where, `updated must be YYYY-MM-DD`);
  c.items.forEach((p) => checkPage(where, p));
  if (c.extraCard) checkPage(where, c.extraCard.page);
  checkFaq(where, c.faq);
  checkCopy(where, c);
}

export const CONTENT_BY_PAGE = Object.fromEntries(
  (Object.keys(LANDING_JSON) as LandingPageKey[]).map((k) => [k, validateLanding(k, LANDING_JSON[k])])
) as Record<LandingPageKey, LandingContent>;

for (const k of Object.keys(HUBS) as HubPageKey[]) validateHub(k, HUBS[k]);

checkCopy('engagement.json', ENGAGEMENT);
if (ENGAGEMENT.steps.map((s) => s.id).join(',') !== 'diagnostic,build,run') {
  fail('engagement.json', 'steps must be diagnostic, build, run (in order)');
}

for (const d of EVIDENCE_DEFINITIONS) {
  if (!EVIDENCE_LABELS.includes(d.label)) fail('evidence-labels.json', `unknown label "${d.label}"`);
}

/** /customers. Proof by id only: the story copy itself may not contain digits (no restated figures). */
function validateCustomers(c: Widen<CustomersContent>): void {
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
    if (s.resource) checkPage(w, s.resource.page);
    const copy = [s.title, s.client, s.system, ...s.situation, ...s.whatWeDid].join(' ');
    if (/\d/.test(copy)) fail(w, 'story copy contains a digit: reference figures from proof.json by id');
  }
  checkCopy(where, c);
}
validateCustomers(customersJson satisfies Widen<CustomersContent>);

/** /handover-risk-check. Question ids are radio names, and the page says "ten questions". */
function validateHandoverCheck(c: Widen<HandoverCheckContent>): void {
  const where = 'handover-check.json';
  if (c.page !== 'handover-check') fail(where, 'page must be "handover-check"');
  if (!ISO_DATE.test(c.updated)) fail(where, 'updated must be YYYY-MM-DD');
  if (c.timing.options.map((o) => o.id).join(',') !== 'here,gone') fail(where, 'timing options must be here, gone');
  if (c.questions.length !== 10) fail(where, `the copy says ten questions, found ${c.questions.length}`);
  const ids = new Set(['timing']);
  for (const q of c.questions) {
    if (ids.has(q.id)) fail(where, `duplicate question id "${q.id}"`);
    ids.add(q.id);
    for (const p of [q.priority, q.gone?.priority ?? q.priority])
      if (p !== 'first' && p !== 'next') fail(where, `"${q.id}" priority must be first|next, got "${p}"`);
    for (const t of [q.name, q.question, q.risk, q.fix]) if (!t.trim()) fail(where, `"${q.id}" has an empty field`);
  }
  checkFaq(where, c.faq);
  checkCopy(where, c);
}
validateHandoverCheck(handoverCheckJson satisfies Widen<HandoverCheckContent>);

export { ENGAGEMENT, HUBS, PROOF, PROOF_BY_ID };
