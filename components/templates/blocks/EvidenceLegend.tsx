import React from 'react';
import type { EvidenceLabel } from '../../../types';
import { EVIDENCE_DEFINITIONS, PUBLIC_EVIDENCE_LABELS } from '../../../content/shared';
import { EvidenceBadge } from './EvidenceBadge';

export interface EvidenceLegendProps {
  /** Labels to explain. Defaults to the four public labels. */
  labels?: EvidenceLabel[];
  className?: string;
}

/** What each evidence label means. A <dl>, always visible. */
export const EvidenceLegend: React.FC<EvidenceLegendProps> = ({ labels = PUBLIC_EVIDENCE_LABELS, className = '' }) => (
  <div className={className}>
    <p className="text-small text-muted">How to read the labels:</p>
    <dl className="mt-3 grid gap-3 sm:grid-cols-2">
      {EVIDENCE_DEFINITIONS.filter((d) => labels.includes(d.label)).map((d) => (
        <div key={d.label} className="flex items-start gap-3">
          <dt>
            <EvidenceBadge label={d.label} />
          </dt>
          <dd className="text-small text-muted">{d.definition}</dd>
        </div>
      ))}
    </dl>
  </div>
);
