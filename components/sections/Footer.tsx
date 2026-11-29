import React from 'react';
import type { Page } from '../../types';
import { FOOTER, NAV_ITEMS, SITE_CONFIG } from '../../constants';
import { CtaLink } from '../ui/CtaLink';
import { Link } from '../ui/Link';
import { Logo } from '../ui/Logo';
import { Eyebrow } from '../ui/Eyebrow';
import { Reveal } from '../ui/Reveal';
import { buttonClasses } from '../ui/Button';

const linkClass =
  'inline-block py-1.5 text-small text-muted transition-colors duration-fast ease-premium hover:text-fg';

const RESOURCES: { label: string; page: Page }[] = [
  { label: 'Blog', page: 'blog' },
  { label: 'Blueprint', page: 'blueprint' },
  { label: 'Cockpit Rule', page: 'cockpit-rule' },
  { label: 'Playbooks', page: 'casestudies' },
];

const Column: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const id = `footer-${title.toLowerCase()}`;
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="eyebrow">
        {title}
      </h2>
      <ul className="mt-4 space-y-1">{children}</ul>
    </nav>
  );
};

export const Footer: React.FC = () => (
  <footer className="bg-bg">
    {/* (a) Final CTA band */}
    <section
      id="final-cta"
      aria-labelledby="final-cta-title"
      className="relative isolate overflow-hidden border-t border-line py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <Reveal className="mx-auto w-full max-w-narrow px-6 text-center">
        <Eyebrow>Get started</Eyebrow>
        <h2 id="final-cta-title" className="mt-4 text-balance text-h1 text-fg">
          {FOOTER.title}
        </h2>
        <p className="mx-auto mt-5 max-w-[56ch] text-body-lg text-muted">{FOOTER.lede}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <CtaLink source="footer" size="lg" />
          <Link to="home" hash="pricing" className={buttonClasses({ variant: 'outline', size: 'lg' })}>
            See pricing
          </Link>
        </div>
        <p className="mx-auto mt-8 max-w-[60ch] text-small text-muted">
          <span className="font-medium text-fg">{SITE_CONFIG.guarantee.title}.</span> {SITE_CONFIG.guarantee.full}
        </p>
      </Reveal>
    </section>

    {/* (b) Footer grid */}
    <div className="border-t border-line py-16">
      <div className="mx-auto grid w-full max-w-wide gap-12 px-6 sm:grid-cols-3 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:gap-8">
        <div className="sm:col-span-3 md:col-span-1">
          <Link to="home" aria-label="ExponentOS home" className="inline-flex rounded">
            <Logo />
          </Link>
          <p className="mt-4 max-w-xs text-small text-muted">{SITE_CONFIG.tagline}</p>
        </div>

        <Column title="Product">
          {NAV_ITEMS.map((item) => (
            <li key={item.target}>
              <Link to="home" hash={item.target} className={linkClass}>
                {item.label}
              </Link>
            </li>
          ))}
        </Column>

        <Column title="Resources">
          {RESOURCES.map((r) => (
            <li key={r.page}>
              <Link to={r.page} className={linkClass}>
                {r.label}
              </Link>
            </li>
          ))}
        </Column>

        <Column title="Company">
          <li>
            <CtaLink
              source="footer-nav"
              variant="ghost"
              showArrow={false}
              className="!h-auto !justify-start !px-0 !py-1.5 !text-small !font-normal hover:!bg-transparent"
            >
              {SITE_CONFIG.ctaShort}
            </CtaLink>
          </li>
          {SITE_CONFIG.contactEmail && (
            <li>
              <a href={`mailto:${SITE_CONFIG.contactEmail}`} className={linkClass}>
                {SITE_CONFIG.contactEmail}
              </a>
            </li>
          )}
          {SITE_CONFIG.social.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </Column>
      </div>
    </div>

    {/* (c) Bottom bar */}
    <div className="border-t border-line py-6">
      <div className="mx-auto w-full max-w-wide px-6 text-xs text-subtle">
        © {new Date().getFullYear()} ExponentOS. All rights reserved.
      </div>
    </div>
  </footer>
);
