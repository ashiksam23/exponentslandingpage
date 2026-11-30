import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ENGAGEMENT, PROOF_BY_ID } from '../../content';
import type { EngagementStep } from '../../types';
import { EvidenceBadge } from '../templates/blocks/EvidenceBadge';
import { CtaLink } from '../ui/CtaLink';
import { Link } from '../ui/Link';
import { Reveal, revealDelay } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

/** One example proof per stage, by proof.json id (the figure is never restated in copy). */
const STAGE_PROOF: Partial<Record<EngagementStep['id'], string>> = { build: 'uc2-replay' };
for (const id of Object.values(STAGE_PROOF)) {
  if (id && !PROOF_BY_ID[id]) throw new Error(`[home] engagement references unknown proof id "${id}"`);
}

/**
 * Home #engagement (replaces the old #pricing). Steps and the pricing note come from
 * content/engagement.json. No prices: pricing is scoped after the Diagnostic.
 */
export const Engagement: React.FC = () => (
  <Section id="engagement" labelledBy="engagement-title" borderTop>
    <SectionHeader
      eyebrow="Engagement"
      title="Diagnostic, then build and install, then run."
      titleId="engagement-title"
      lede="Every engagement starts with a paid Diagnostic of your workflows. Nothing is built until you have seen the map and the scope."
    />

    <ol className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
      {ENGAGEMENT.steps.map((s, i) => {
        const proof = STAGE_PROOF[s.id] ? PROOF_BY_ID[STAGE_PROOF[s.id] as string] : undefined;
        return (
          <Reveal as="li" key={s.id} delay={revealDelay(i)} className="flex">
            <div className="flex w-full flex-col rounded border border-line bg-surface p-6">
              <span className="eyebrow">Step {i + 1}</span>
              <h3 className="mt-2 text-h3 text-fg">{s.name}</h3>
              <p className="mt-2 text-body text-muted">{s.summary}</p>
              <h4 className="mt-6 text-small font-semibold text-fg">What you get</h4>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-small text-muted">
                {s.youGet.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {proof && (
                <div className="mt-auto pt-6">
                  <div className="border-t border-line pt-4">
                    <EvidenceBadge label={proof.label} />
                    <p className="mt-2 text-small text-muted">For example: {proof.text}</p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        );
      })}
    </ol>

    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-body-lg text-fg">{ENGAGEMENT.pricingNote}</p>
      <div className="flex flex-wrap gap-3">
        <CtaLink source="engagement">Book a call</CtaLink>
        <Link
          to="how-we-work"
          className="inline-flex h-11 items-center gap-1.5 px-2 text-[15px] font-medium text-fg underline-offset-4 hover:underline"
        >
          How we work
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </Section>
);
