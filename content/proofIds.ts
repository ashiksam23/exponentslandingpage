import type { LandingContent } from '../types';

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
