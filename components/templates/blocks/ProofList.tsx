import React from 'react';
import { PROOF_BY_ID } from '../../../content/shared';
import { ProofItem } from './ProofItem';
import { EvidenceLegend } from './EvidenceLegend';

export interface ProofListProps {
  /** proof.json ids, in display order. Unknown ids fail content validation before render. */
  ids: string[];
  /** Section heading. Omit to render the list only (e.g. a hero strip). */
  title?: string;
  /** Anchor id for the section (default 'proof'). */
  id?: string;
  lede?: string;
  /** 'grid' cards (default), 'strip' compact 3-up cards for under a hero, 'list' inline rows. */
  variant?: 'grid' | 'strip' | 'list';
  /** Show the evidence-label legend under the list. */
  legend?: boolean;
  className?: string;
}

/** Proof block. Reads content/proof.json by id; every item shows its evidence label. */
export const ProofList: React.FC<ProofListProps> = ({
  ids,
  title,
  id = 'proof',
  lede,
  variant = 'grid',
  legend = false,
  className = '',
}) => {
  const items = ids.map((i) => PROOF_BY_ID[i]).filter(Boolean);
  if (items.length === 0) return null;
  const headingId = `${id}-title`;

  const list =
    variant === 'list' ? (
      <ul className="divide-y divide-line border-y border-line">
        {items.map((p) => (
          <ProofItem key={p.id} proof={p} variant="inline" as="li" className="py-4" />
        ))}
      </ul>
    ) : (
      <ul className={`grid gap-4 ${variant === 'strip' ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
        {items.map((p) => (
          <ProofItem key={p.id} proof={p} as="li" />
        ))}
      </ul>
    );

  if (!title) return <div className={className}>{list}</div>;

  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <h2 id={headingId} className="text-h2 text-fg">
        {title}
      </h2>
      {lede && <p className="mt-4 max-w-[60ch] text-body-lg text-muted">{lede}</p>}
      <div className="mt-8">{list}</div>
      {legend && <EvidenceLegend className="mt-8" />}
    </section>
  );
};
