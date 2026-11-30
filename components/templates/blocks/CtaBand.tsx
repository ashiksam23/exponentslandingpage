import React from 'react';
import { CtaLink } from '../../ui/CtaLink';
import { Link } from '../../ui/Link';
import { buttonClasses } from '../../ui/Button';

export interface CtaBandProps {
  title: string;
  body: string;
  /** Analytics source for the booking CTA. */
  source: string;
  /** Show the secondary 'How we work' link (default true). */
  secondary?: boolean;
  className?: string;
}

/** In-page CTA card. The global footer band (#final-cta) still follows on every page. */
export const CtaBand: React.FC<CtaBandProps> = ({ title, body, source, secondary = true, className = '' }) => (
  <section aria-label={title} className={`rounded border border-line bg-surface p-6 md:p-8 ${className}`}>
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="text-h3 text-fg">{title}</h2>
        <p className="mt-2 max-w-[56ch] text-body text-muted">{body}</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">
        <CtaLink source={source} />
        {secondary && (
          <Link to="how-we-work" className={buttonClasses({ variant: 'outline' })}>
            How we work
          </Link>
        )}
      </div>
    </div>
  </section>
);
