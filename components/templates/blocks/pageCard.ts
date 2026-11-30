import type { Page } from '../../../types';
import { CONTENT_BY_PAGE, HUBS, PROOF_BY_ID, isHubPage, isLandingPage, proofIdsFor } from '../../../content';
import { INDUSTRY_LINKS, RESOURCE_LINKS, SOLUTION_LINKS } from '../../../constants';
import type { ProofPoint } from '../../../types';

export interface PageCardData {
  page: Page;
  /** Short name (nav label, else the service name, else the H1). */
  label: string;
  /** The page's own H1. */
  h1: string;
  /** Definition (landing / hub) or nav description. */
  description: string;
  /** First hero proof, else the first proof on the page. */
  proof?: ProofPoint;
}

/** Solutions win over industries, so sol-cos reads "AI chief of staff" (not "Executive office"). */
const NAV_LABEL: Partial<Record<Page, { label: string; description?: string }>> = {};
for (const l of [...RESOURCE_LINKS, ...INDUSTRY_LINKS, ...SOLUTION_LINKS]) NAV_LABEL[l.page] = l;

/** Card data for any page that has content (landing, hub) or a nav entry (resources). */
export function pageCard(page: Page): PageCardData | null {
  const nav = NAV_LABEL[page];
  if (isLandingPage(page)) {
    const c = CONTENT_BY_PAGE[page];
    const firstProof = proofIdsFor(c)[0];
    return {
      page,
      label: nav?.label ?? c.service.name,
      h1: c.h1,
      description: c.definition,
      proof: firstProof ? PROOF_BY_ID[firstProof] : undefined,
    };
  }
  if (isHubPage(page)) {
    const h = HUBS[page];
    return { page, label: nav?.label ?? h.eyebrow, h1: h.h1, description: h.definition };
  }
  if (nav) return { page, label: nav.label, h1: nav.label, description: nav.description ?? '' };
  return null;
}

/** First sentence of a definition, for compact cards. */
export const firstSentence = (s: string): string => {
  const m = s.match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : s).trim();
};
