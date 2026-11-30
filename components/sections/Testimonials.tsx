import React from 'react';
import { EVIDENCE, HERO, LOGOS, TESTIMONIALS } from '../../constants';
import { PROOF_BY_ID } from '../../content';
import { EvidenceLegend } from '../templates/blocks/EvidenceLegend';
import { ProofList } from '../templates/blocks/ProofList';
import { Card } from '../ui/Card';
import { Reveal, revealDelay } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Home #proof: "Evidence, labelled". A proof ledger from content/proof.json (by id) plus the legend of
 * evidence labels. Testimonials and logos render only when real, permissioned entries exist in
 * constants.ts (both arrays are empty).
 */

// Fail the build (SSR prerender) if a home proof id does not exist in content/proof.json.
for (const id of [...HERO.proofIds, ...EVIDENCE.proofIds]) {
  if (!PROOF_BY_ID[id]) throw new Error(`[home] unknown proof id "${id}"`);
}

const QuoteGrid: React.FC = () => {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <ul className="mb-16 grid gap-4 md:mb-24 md:grid-cols-2 lg:grid-cols-3" aria-label="What clients say">
      {TESTIMONIALS.map((t, i) => (
        <Reveal as="li" key={`${t.name}-${t.company}`} delay={revealDelay(i)} className="flex">
          <Card as="figure" className="flex w-full flex-col">
            <blockquote className="text-body-lg text-fg">
              <p>&ldquo;{t.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-auto flex items-center gap-3 pt-8">
              {t.logoSrc && (
                <img
                  src={t.logoSrc}
                  alt={t.company}
                  loading="lazy"
                  decoding="async"
                  className="h-6 w-auto max-w-[96px] object-contain opacity-80 grayscale dark:invert"
                />
              )}
              <span>
                <span className="block text-small font-medium text-fg">{t.name}</span>
                <span className="block text-small text-muted">
                  {t.role}, {t.company}
                </span>
              </span>
            </figcaption>
          </Card>
        </Reveal>
      ))}
    </ul>
  );
};

const LogoRow: React.FC = () => {
  if (LOGOS.length === 0) return null;
  return (
    <div className="mb-16 md:mb-24">
      <p className="eyebrow text-center">Firms we work with</p>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
        {LOGOS.map((l) => {
          const img = (
            <img
              src={l.src}
              alt={l.name}
              loading="lazy"
              decoding="async"
              className="h-7 w-auto max-w-[140px] object-contain opacity-70 grayscale transition-opacity duration-fast hover:opacity-100 dark:invert"
            />
          );
          return (
            <li key={l.name}>
              {l.href ? (
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {img}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                img
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export const Testimonials: React.FC = () => (
  <Section id="proof" tone="subtle" labelledBy="proof-title">
    <LogoRow />
    <QuoteGrid />

    <SectionHeader eyebrow={EVIDENCE.eyebrow} title={EVIDENCE.title} lede={EVIDENCE.lede} titleId="proof-title" />

    <Reveal className="mt-12 md:mt-16">
      <ProofList ids={EVIDENCE.proofIds} variant="grid" />
    </Reveal>

    <Reveal className="mt-10 rounded border border-line bg-surface p-6">
      <EvidenceLegend />
    </Reveal>

    <p className="mt-6 text-small text-subtle">{EVIDENCE.footnote}</p>
  </Section>
);
