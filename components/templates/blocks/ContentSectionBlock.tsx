import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { ContentSection } from '../../../types';
import { PROOF_BY_ID } from '../../../content/shared';
import { Link } from '../../ui/Link';
import { ProofItem } from './ProofItem';
import { ContentTableBlock } from './ContentTableBlock';

export interface ContentSectionBlockProps {
  section: ContentSection;
  /** Show the section's proofIds as inline proof rows under it (default true). */
  showProof?: boolean;
  className?: string;
}

/**
 * One content section: H2 (with the section id), paragraphs, bullets (<ol> when ordered; each bullet may
 * have an H3 title, a Link and a proof chip), a semantic table, then the section's proof.
 */
export const ContentSectionBlock: React.FC<ContentSectionBlockProps> = ({ section, showProof = true, className = '' }) => {
  const headingId = `${section.id}-title`;
  const ListTag = section.ordered ? 'ol' : 'ul';
  const proofs = (section.proofIds ?? []).map((id) => PROOF_BY_ID[id]).filter(Boolean);

  return (
    <section id={section.id} aria-labelledby={headingId} className={`scroll-mt-24 ${className}`}>
      <h2 id={headingId} className="max-w-[28ch] text-balance text-h2 text-fg">
        {section.heading}
      </h2>

      {section.body?.map((p, i) => (
        <p key={i} className="mt-4 max-w-prose text-body-lg text-muted">
          {p}
        </p>
      ))}

      {section.bullets && section.bullets.length > 0 && (
        <ListTag className="mt-8 grid gap-4 md:grid-cols-2">
          {section.bullets.map((b, i) => {
            const proof = b.proofId ? PROOF_BY_ID[b.proofId] : undefined;
            return (
              <li key={`${b.title ?? b.text}-${i}`} className="flex flex-col rounded border border-line bg-surface p-5 md:p-6">
                {section.ordered && (
                  <span aria-hidden="true" className="eyebrow mb-3">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                )}
                {b.title && <h3 className="text-h3 text-fg">{b.title}</h3>}
                <p className={`${b.title ? 'mt-2' : ''} text-body text-muted`}>{b.text}</p>
                {(proof || b.link) && (
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                    {proof ? <ProofItem proof={proof} variant="chip" /> : <span />}
                    {b.link && (
                      <Link
                        to={b.link.page}
                        className="inline-flex items-center gap-1.5 text-small font-medium text-fg underline-offset-4 hover:underline"
                      >
                        {b.link.label}
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ListTag>
      )}

      {section.table && <ContentTableBlock table={section.table} className="mt-8" />}

      {showProof && proofs.length > 0 && (
        <ul className="mt-8 space-y-3">
          {proofs.map((p) => (
            <ProofItem key={p.id} proof={p} variant="inline" as="li" />
          ))}
        </ul>
      )}
    </section>
  );
};
