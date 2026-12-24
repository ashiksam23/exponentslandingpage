import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ENGAGEMENT } from '../../../content/shared';
import { CtaLink } from '../../ui/CtaLink';
import { Link } from '../../ui/Link';

export interface EngagementStepsProps {
  /** 'compact': name + summary per step, link to /how-we-work. 'full': what happens / you get / you decide. */
  variant?: 'compact' | 'full';
  /** Section heading. Pass null to render the list only. */
  title?: string | null;
  id?: string;
  /** Analytics source for the booking CTA. */
  ctaSource?: string;
  className?: string;
}

/** The engagement model (content/engagement.json) as an <ol>. No prices: the pricing note ends it. */
export const EngagementSteps: React.FC<EngagementStepsProps> = ({
  variant = 'compact',
  title = 'How an engagement works',
  id = 'engagement',
  ctaSource = 'engagement',
  className = '',
}) => {
  const headingId = `${id}-title`;
  const full = variant === 'full';
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={`scroll-mt-24 ${className}`}>
      {title && (
        <h2 id={headingId} className="text-h2 text-fg">
          {title}
        </h2>
      )}
      <ol className={`${title ? 'mt-8' : ''} grid gap-4 ${full ? '' : 'md:grid-cols-3'}`}>
        {ENGAGEMENT.steps.map((s, i) => (
          <li key={s.id} id={full ? `stage-${s.id}` : undefined} className="rounded border border-line bg-surface p-5 md:p-6">
            <span className="eyebrow">Step {i + 1}</span>
            <h3 className="mt-2 text-h3 text-fg">{s.name}</h3>
            <p className="mt-2 text-body text-muted">{s.summary}</p>
            {full && (
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                <div>
                  <h4 className="text-small font-semibold text-fg">What happens</h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-small text-muted">
                    {s.whatHappens.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-small font-semibold text-fg">What you get</h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-small text-muted">
                    {s.youGet.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-small font-semibold text-fg">What you decide</h4>
                  <p className="mt-2 text-small text-muted">{s.youDecide}</p>
                </div>
              </div>
            )}
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-body text-fg">{ENGAGEMENT.pricingNote}</p>
        <div className="flex flex-wrap gap-3">
          <CtaLink source={ctaSource} />
          {!full && (
            <Link
              to="how-we-work"
              className="inline-flex h-11 items-center gap-1.5 px-2 text-[15px] font-medium text-fg underline-offset-4 hover:underline"
            >
              How we work
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
