import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EVIDENCE, LOGOS, TESTIMONIALS } from '../../constants';
import { PROOF_BY_ID } from '../../content/shared';
import { EvidenceBadge } from '../templates/blocks/EvidenceBadge';
import { EvidenceLegend } from '../templates/blocks/EvidenceLegend';
import { Card } from '../ui/Card';
import { Link } from '../ui/Link';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Home #proof: "Counted, not claimed." A ruled ledger of labelled results from content/proof.json (by id),
 * grouped, with the label legend in a <details>. Testimonials and logos render only when real,
 * permissioned entries exist in constants.ts (both arrays are empty).
 */

// Fail the build (SSR prerender) if a home proof id does not exist in content/proof.json.
for (const g of EVIDENCE.groups) {
  for (const id of g.proofIds) if (!PROOF_BY_ID[id]) throw new Error(`[home] unknown proof id "${id}"`);
}

const QuoteGrid: React.FC = () => {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <ul className="mb-16 grid gap-4 md:mb-24 md:grid-cols-2 lg:grid-cols-3" aria-label="What clients say">
      {TESTIMONIALS.map((t) => (
        <li key={`${t.name}-${t.company}`} className="flex">
          <Card as="figure" className="flex w-full flex-col">
            <blockquote className="text-body-lg text-fg">
              <p>&ldquo;{t.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-auto pt-8 text-small text-muted">
              <span className="block font-medium text-fg">{t.name}</span>
              {t.role}, {t.company}
            </figcaption>
          </Card>
        </li>
      ))}
    </ul>
  );
};

const LogoRow: React.FC = () => {
  if (LOGOS.length === 0) return null;
  return (
    <ul className="mb-16 flex flex-wrap items-center gap-x-12 gap-y-6 md:mb-24" aria-label="Firms we work with">
      {LOGOS.map((l) => (
        <li key={l.name}>
          <img src={l.src} alt={l.name} loading="lazy" decoding="async" className="h-7 w-auto max-w-[140px] object-contain opacity-70 grayscale dark:invert" />
        </li>
      ))}
    </ul>
  );
};

export const ProofLedger: React.FC = () => (
  <Section id="proof" labelledBy="proof-title" borderTop>
    <LogoRow />
    <QuoteGrid />

    <SectionHeader eyebrow={EVIDENCE.eyebrow} title={EVIDENCE.title} lede={EVIDENCE.lede} titleId="proof-title" />

    <div className="mt-12 space-y-12 md:mt-16">
      {EVIDENCE.groups.map((g) => {
        const gid = `proof-${g.page}`;
        return (
          <section key={g.title} aria-labelledby={gid}>
            <div className="flex items-baseline justify-between gap-4 border-b border-line-strong pb-3">
              <h3 id={gid} className="eyebrow">
                {g.title}
              </h3>
              <Link
                to={g.page}
                className="group inline-flex items-center gap-1 text-small font-medium text-fg underline-offset-4 hover:underline"
              >
                How it works
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-fast ease-premium group-hover:translate-x-0.5" />
              </Link>
            </div>
            <ul className="divide-y divide-line border-b border-line">
              {g.proofIds.map((id) => {
                const p = PROOF_BY_ID[id];
                return (
                  <li key={id} className="grid gap-3 py-6 md:py-8 lg:grid-cols-12 lg:gap-8">
                    <p className="whitespace-nowrap text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold leading-none tracking-tight tabular-nums text-fg lg:col-span-4">
                      {p.stat ?? <span aria-hidden="true" className="text-muted">—</span>}
                    </p>
                    <div className="lg:col-span-6">
                      <p className="text-body text-muted">{p.text}</p>
                      {p.caveat && <p className="mt-1 text-small text-subtle">{p.caveat}.</p>}
                    </div>
                    <div className="lg:col-span-2 lg:text-right">
                      <EvidenceBadge label={p.label} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>

    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <details className="group max-w-2xl">
        <summary className="cursor-pointer text-small font-medium text-fg underline-offset-4 hover:underline">
          {EVIDENCE.legendLabel}
        </summary>
        <EvidenceLegend className="mt-4" />
      </details>
      <div className="flex flex-col gap-2 sm:items-end">
        <Link
          to="customers"
          className="group inline-flex items-center gap-1 text-small font-medium text-fg underline-offset-4 hover:underline"
        >
          Read the customer stories
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-fast ease-premium group-hover:translate-x-0.5" />
        </Link>
        <p className="text-small text-subtle">{EVIDENCE.footnote}</p>
      </div>
    </div>
  </Section>
);
