import React from 'react';
import { ArrowRight } from 'lucide-react';
import customersJson from '../../content/customers.json';
import { PROOF_BY_ID } from '../../content/shared';
import type { CustomerStory, CustomersContent } from '../../types';
import { LandingBody, LandingHeader } from '../templates/LandingLayout';
import { CtaBand } from '../templates/blocks/CtaBand';
import { EvidenceBadge } from '../templates/blocks/EvidenceBadge';
import { EvidenceLegend } from '../templates/blocks/EvidenceLegend';
import { ProofItem } from '../templates/blocks/ProofItem';
import { Link } from '../ui/Link';

/**
 * /customers. Copy from content/customers.json; every figure is a proof.json entry referenced by id.
 * Order: header -> story index (one line, one figure each) -> full stories -> label legend -> CTA.
 */

/** Validated in content/index.ts during the build. */
const CUSTOMERS = customersJson as CustomersContent;

const REGION = { IN: 'India', US: 'United States' } as const;

const linkClass =
  'group inline-flex items-center gap-1 text-small font-medium text-fg underline-offset-4 hover:underline';

const Arrow: React.FC = () => (
  <ArrowRight
    aria-hidden="true"
    className="h-3.5 w-3.5 transition-transform duration-fast ease-premium group-hover:translate-x-0.5"
  />
);

const StoryCard: React.FC<{ story: CustomerStory }> = ({ story }) => {
  const p = PROOF_BY_ID[story.headlineProofId];
  return (
    <li className="flex">
      <a
        href={`#${story.id}`}
        className="group flex w-full flex-col rounded border border-line bg-surface p-5 transition-colors duration-fast ease-premium hover:border-line-strong md:p-6"
      >
        <span className="eyebrow leading-relaxed text-subtle">
          {story.client} · {REGION[story.region]}
        </span>
        <span className="mt-3 text-body-lg text-fg">{story.title}</span>
        <span className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {p.stat && <span className="text-h3 tabular-nums text-fg">{p.stat}</span>}
          <EvidenceBadge label={p.label} />
        </span>
        <span className="mt-4 inline-flex items-center gap-1 text-small font-medium text-fg">
          Read the story <Arrow />
        </span>
      </a>
    </li>
  );
};

const Story: React.FC<{ story: CustomerStory }> = ({ story }) => {
  const titleId = `${story.id}-title`;
  return (
    <section id={story.id} aria-labelledby={titleId} className="scroll-mt-24 border-t border-line-strong pt-10">
      <p className="eyebrow leading-relaxed text-subtle">
        {story.client} · {REGION[story.region]}
      </p>
      <h2 id={titleId} className="mt-3 max-w-[40ch] text-h2 text-fg">
        {story.title}
      </h2>
      <p className="mt-3 text-small text-muted">
        <span className="font-medium text-fg">System:</span> {story.system}
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="space-y-8">
          <div>
            <h3 className="text-h3 text-fg">The situation</h3>
            {story.situation.map((t) => (
              <p key={t} className="mt-3 max-w-prose text-body text-muted">
                {t}
              </p>
            ))}
          </div>
          <div>
            <h3 className="text-h3 text-fg">What we run</h3>
            <ul className="mt-3 max-w-prose list-disc space-y-2 pl-5 text-body text-muted marker:text-subtle">
              {story.whatWeDid.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link to={story.solution} className={linkClass}>
              {story.linkLabel} <Arrow />
            </Link>
            {story.resource && (
              <Link to={story.resource.page} className={linkClass}>
                {story.resource.label} <Arrow />
              </Link>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-h3 text-fg">The result</h3>
          <ul className="mt-3 space-y-4">
            {[story.headlineProofId, ...story.proofIds].map((id) => (
              <ProofItem key={id} as="li" proof={PROOF_BY_ID[id]} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export const Customers: React.FC = () => {
  const c = CUSTOMERS;
  return (
    <>
      <LandingHeader page="customers" content={c} />
      <LandingBody>
        <section aria-label="All stories">
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {c.stories.map((s) => (
              <StoryCard key={s.id} story={s} />
            ))}
          </ul>
        </section>

        <div className="space-y-20 md:space-y-24">
          {c.stories.map((s) => (
            <Story key={s.id} story={s} />
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-start sm:justify-between">
          <EvidenceLegend className="max-w-2xl" />
          <p className="text-small text-subtle">Clients are anonymised and gave their consent.</p>
        </div>

        <CtaBand title={c.cta.title} body={c.cta.body} source="customers-cta" />
      </LandingBody>
    </>
  );
};

export default Customers;
