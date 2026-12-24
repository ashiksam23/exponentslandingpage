import React from 'react';
import type { EvidenceLabel } from '../../../types';
import { EVIDENCE_DEFINITIONS } from '../../../content/shared';

const DEF: Record<string, string> = Object.fromEntries(EVIDENCE_DEFINITIONS.map((d) => [d.label, d.definition]));

export interface EvidenceBadgeProps {
  label: EvidenceLabel;
  className?: string;
}

/** Visible evidence label for a proof point. The definition is in the title and the page legend. */
export const EvidenceBadge: React.FC<EvidenceBadgeProps> = ({ label, className = '' }) => (
  <span
    title={DEF[label]}
    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line-strong px-2 py-0.5 font-mono text-[11px] font-medium leading-4 text-fg ${className}`}
  >
    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-fg/60" />
    <span>
      <span className="sr-only">Evidence: </span>
      {label}
    </span>
  </span>
);
