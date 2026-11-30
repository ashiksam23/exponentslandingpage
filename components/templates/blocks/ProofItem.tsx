import React from 'react';
import type { ProofPoint } from '../../../types';
import { EvidenceBadge } from './EvidenceBadge';

export interface ProofItemProps {
  proof: ProofPoint;
  /** 'card': stat + badge + text + caveat (default). 'inline': badge + text on one row. 'chip': badge + stat only. */
  variant?: 'card' | 'inline' | 'chip';
  as?: 'div' | 'li';
  className?: string;
}

/** One proof point: stat, visible evidence badge, text, caveat in small muted text. */
export const ProofItem: React.FC<ProofItemProps> = ({ proof, variant = 'card', as: Tag = 'div', className = '' }) => {
  if (variant === 'chip') {
    return (
      <Tag className={`inline-flex flex-wrap items-center gap-2 text-small text-muted ${className}`}>
        <EvidenceBadge label={proof.label} />
        {proof.stat && <span className="font-medium tabular-nums text-fg">{proof.stat}</span>}
      </Tag>
    );
  }
  if (variant === 'inline') {
    return (
      <Tag className={`flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-3 ${className}`}>
        {/* Fixed-width slot so text lines up whatever the label length. */}
        <span className="shrink-0 sm:w-[8.5rem]">
          <EvidenceBadge label={proof.label} />
        </span>
        <span className="text-body text-muted">
          {proof.text}
          {proof.caveat && <span className="mt-1 block text-small text-subtle">{proof.caveat}.</span>}
        </span>
      </Tag>
    );
  }
  return (
    <Tag className={`flex flex-col rounded border border-line bg-surface p-5 md:p-6 ${className}`}>
      {/* No stat: the badge leads on its own, so the top of the card is not left empty. */}
      <div className={`flex flex-wrap items-center gap-3 ${proof.stat ? 'justify-between' : 'justify-start'}`}>
        {proof.stat && <span className="text-h3 tabular-nums text-fg">{proof.stat}</span>}
        <EvidenceBadge label={proof.label} />
      </div>
      <p className="mt-3 text-body text-muted">{proof.text}</p>
      {proof.caveat && <p className="mt-3 text-small text-subtle">{proof.caveat}.</p>}
    </Tag>
  );
};
