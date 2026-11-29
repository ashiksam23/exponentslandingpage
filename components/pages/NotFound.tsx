import React from 'react';
import { Link } from '../ui/Link';
import { CtaLink } from '../ui/CtaLink';
import { buttonClasses } from '../ui/Button';

export const NotFound: React.FC = () => (
  <section className="flex min-h-[80vh] items-center justify-center px-6 pb-24 pt-32">
    <div className="mx-auto max-w-narrow text-center">
      <p className="eyebrow mb-4">404</p>
      <h1 className="text-h1 text-fg text-balance">This page doesn't exist.</h1>
      <p className="mx-auto mt-4 max-w-[60ch] text-body-lg text-muted">It may have moved, or the link may be wrong.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="home" className={buttonClasses({ variant: 'outline' })}>
          Back to home
        </Link>
        <CtaLink source="404" />
      </div>
    </div>
  </section>
);
