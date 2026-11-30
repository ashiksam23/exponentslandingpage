import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MODULES, USE_CASES_SECTION } from '../../constants';
import { PROOF_BY_ID } from '../../content';
import { EvidenceBadge } from '../templates/blocks/EvidenceBadge';
import { Link } from '../ui/Link';
import { Reveal, revealDelay } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

// Fail the build (SSR prerender) if a card references a proof id that does not exist.
for (const m of MODULES) {
  if (!PROOF_BY_ID[m.proofId]) throw new Error(`[home] use case "${m.id}" references unknown proof id "${m.proofId}"`);
}

/**
 * Home #solutions: the six use cases, each with an H3, a one-line job, one labelled proof and a link to
 * its solution page. `what-we-do` is kept as an alias anchor for old links.
 */
export const UseCases: React.FC = () => (
  <Section id="solutions" tone="subtle" labelledBy="solutions-title">
    <span id="what-we-do" aria-hidden="true" className="block scroll-mt-24" />
    <SectionHeader
      eyebrow={USE_CASES_SECTION.eyebrow}
      title={USE_CASES_SECTION.title}
      lede={USE_CASES_SECTION.lede}
      titleId="solutions-title"
    />

    <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
      {MODULES.map((m, i) => {
        const Icon = m.icon;
        const proof = PROOF_BY_ID[m.proofId];
        return (
          <Reveal as="li" key={m.id} delay={revealDelay(i % 3)} className="flex">
            <article className="flex w-full flex-col rounded border border-line bg-surface p-6">
              <div className="flex items-start gap-3">
                <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-accent-fg" />
                <h3 className="text-h3 text-fg">
                  <Link to={m.page} className="underline-offset-4 hover:underline">
                    {m.title}
                  </Link>
                </h3>
              </div>
              <p className="mt-3 text-body text-muted">{m.job}</p>
              <div className="mt-6 border-t border-line pt-4">
                <EvidenceBadge label={proof.label} />
                <p className="mt-2 text-small text-muted">{proof.text}</p>
                {proof.caveat && <p className="mt-1 text-small text-subtle">{proof.caveat}.</p>}
              </div>
              <Link
                to={m.page}
                aria-label={`${m.title}: how it works`}
                className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-small font-medium text-fg underline-offset-4 hover:underline"
              >
                How it works
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-fast ease-premium group-hover:translate-x-0.5"
                />
              </Link>
            </article>
          </Reveal>
        );
      })}
    </ul>

    <Reveal className="mt-10">
      <Link
        to="solutions"
        className="group inline-flex items-center gap-1.5 text-body font-medium text-fg underline-offset-4 hover:underline"
      >
        {USE_CASES_SECTION.allLabel}
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-fast ease-premium group-hover:translate-x-0.5"
        />
      </Link>
    </Reveal>
  </Section>
);
