/**
 * Small content used across many pages (proof, engagement model, evidence labels). Safe for the browser bundle.
 * Page copy does NOT belong here: it loads with its page (content/loaders.ts). content/index.ts validates this
 * data during the build.
 */
import type { EngagementContent, EvidenceLabel, ProofPoint, Widen } from '../types';
import proofJson from './proof.json';
import engagementJson from './engagement.json';
import evidenceLabelsJson from './evidence-labels.json';

export const PROOF = (proofJson satisfies Widen<ProofPoint>[]) as ProofPoint[];
export const PROOF_BY_ID: Record<string, ProofPoint> = Object.fromEntries(PROOF.map((p) => [p.id, p]));

export const ENGAGEMENT = (engagementJson satisfies Widen<EngagementContent>) as EngagementContent;

/** Evidence label definitions (legend). Order = display order. */
export const EVIDENCE_DEFINITIONS = (evidenceLabelsJson satisfies Widen<{ label: EvidenceLabel; definition: string }>[]) as {
  label: EvidenceLabel;
  definition: string;
}[];
/** The four labels named in public copy ("Measured, Self-reported, Shipped or Client-reported"). */
export const PUBLIC_EVIDENCE_LABELS: EvidenceLabel[] = ['Measured', 'Self-reported', 'Shipped', 'Client-reported'];
