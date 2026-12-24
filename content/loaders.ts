/**
 * Landing page copy for the browser: one chunk per page, loaded together with its template (lib/router.ts).
 * Keep these dynamic. A static import of one of these files from client code puts it back in the main bundle.
 * content/index.ts imports the same files for the prerender and validates them.
 */
import type { LandingContent, LandingPageKey } from '../types';

const load = (json: Promise<{ default: unknown }>) => json.then((m) => m.default as LandingContent);

export const LANDING_LOADERS: Record<LandingPageKey, () => Promise<LandingContent>> = {
  'ind-accounting': () => load(import('./industries/accounting-firms.json')),
  'ind-ca-india': () => load(import('./industries/ca-firms-india.json')),
  'ind-professional-services': () => load(import('./industries/professional-services.json')),
  'sol-ops-seat': () => load(import('./solutions/operations-seat.json')),
  'sol-audit': () => load(import('./solutions/audit-compliance-automation.json')),
  'sol-whatsapp': () => load(import('./solutions/whatsapp-ai-desk.json')),
  'sol-cos': () => load(import('./solutions/ai-chief-of-staff.json')),
  'sol-vcfo': () => load(import('./solutions/virtual-cfo-reporting.json')),
  'sol-review': () => load(import('./solutions/independent-ai-review.json')),
  'sol-knowledge': () => load(import('./solutions/expert-knowledge-capture.json')),
  'how-we-work': () => load(import('./how-we-work.json')),
};
