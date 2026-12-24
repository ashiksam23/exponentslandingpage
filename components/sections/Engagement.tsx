import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ENGAGEMENT } from '../../content/shared';
import { CtaLink } from '../ui/CtaLink';
import { Link } from '../ui/Link';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Home #engagement. Steps, "You decide" and the pricing note come from content/engagement.json.
 * Three ruled columns; each ends in its "You decide" row, so "…or stop there" closes the free check.
 * No prices: pricing is in a written proposal after the free check.
 */
export const Engagement: React.FC = () => (
  <Section id="engagement" labelledBy="engagement-title">
    <SectionHeader
      eyebrow="Engagement"
      title="A free check, then the App Manual, then the seat."
      titleId="engagement-title"
      lede="The first call is free and ends with a written list of the risks and a straight yes or no. If it is a yes, we write the App Manual and replay past requests in a copy. Nothing touches live until you have seen the results."
    />

    <ol className="mt-12 grid border-t border-line-strong md:mt-16 md:grid-cols-3 md:divide-x md:divide-line">
      {ENGAGEMENT.steps.map((s, i) => (
        <li key={s.id} className="flex flex-col border-b border-line py-6 md:border-b-0 md:px-6 md:first:pl-0 md:last:pr-0">
          <span className="eyebrow">Step {i + 1}</span>
          <h3 className="mt-2 text-h3 text-fg">{s.name}</h3>
          <p className="mt-2 text-body text-muted">{s.summary}</p>
          <h4 className="mt-6 text-small font-semibold text-fg">What you get</h4>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-small text-muted">
            {s.youGet.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <p className="border-t border-line pt-4 text-small text-fg">
              <span className="font-semibold">You decide: </span>
              {s.youDecide}
            </p>
          </div>
        </li>
      ))}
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
