import React from 'react';
import type { LandingContent, Page } from '../../types';
import { breadcrumbsFor } from '../../lib/seo';
import { PageHeader } from '../layout/PageHeader';
import { CtaLink } from '../ui/CtaLink';
import { Link } from '../ui/Link';
import { buttonClasses } from '../ui/Button';
import { UpdatedDate } from './blocks/UpdatedDate';

/** Shared header for landing templates: breadcrumbs, eyebrow, H1, definition, updated date, CTAs. */
export const LandingHeader: React.FC<{ page: Page; content: Pick<LandingContent, 'eyebrow' | 'h1' | 'definition' | 'updated'> & { lede?: string } }> = ({
  page,
  content,
}) => (
  <PageHeader
    breadcrumbs={breadcrumbsFor(page)}
    eyebrow={content.eyebrow}
    title={content.h1}
    definition={content.definition}
    meta={<UpdatedDate date={content.updated} />}
  >
    {content.lede && <p className="mt-4 max-w-[62ch] text-body text-muted">{content.lede}</p>}
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <CtaLink source={`${page}-header`} size="lg">
        Book a call
      </CtaLink>
      {page !== 'how-we-work' && (
        <Link to="how-we-work" className={buttonClasses({ variant: 'outline', size: 'lg' })}>
          See how we work
        </Link>
      )}
    </div>
  </PageHeader>
);

/** Body wrapper: content width, vertical rhythm between blocks. */
export const LandingBody: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mx-auto w-full max-w-content space-y-20 px-6 py-16 md:space-y-24 md:py-24">{children}</div>
);
