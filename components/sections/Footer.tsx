import React from 'react';
import type { NavLink, Page } from '../../types';
import { FOOTER, INDUSTRY_LINKS, RESOURCE_LINKS, SITE_CONFIG, SOLUTION_LINKS } from '../../constants';
import { CtaLink } from '../ui/CtaLink';
import { Link } from '../ui/Link';
import { Logo } from '../ui/Logo';
import { Eyebrow } from '../ui/Eyebrow';
import { Reveal } from '../ui/Reveal';
import { buttonClasses } from '../ui/Button';

const linkClass =
  'inline-block py-1.5 text-small text-muted transition-colors duration-fast ease-premium hover:text-fg';

const LinkItems: React.FC<{ links: NavLink[] }> = ({ links }) => (
  <>
    {links.map((l) => (
      <li key={`${l.page}-${l.label}`}>
        <Link to={l.page} className={linkClass}>
          {l.label}
        </Link>
      </li>
    ))}
  </>
);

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

export const Footer: React.FC<{ currentPage?: Page }> = ({ currentPage }) => (
  <footer className="bg-bg">
    {/* (a) Final CTA band */}
    <section
      id="final-cta"
      aria-labelledby="final-cta-title"
      className="border-t border-line py-24 md:py-32"
    >
      <Reveal className="mx-auto w-full max-w-narrow px-6 text-center">
        <Eyebrow>Get started</Eyebrow>
        <h2 id="final-cta-title" className="mt-4 text-balance text-h2 text-fg">
          {FOOTER.title}
        </h2>
        <p className="mx-auto mt-5 max-w-[56ch] text-body-lg text-muted">{FOOTER.lede}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <CtaLink source="footer" size="lg">
            Book a 20-minute call
          </CtaLink>
          {currentPage !== 'how-we-work' && (
            <Link to="how-we-work" className={buttonClasses({ variant: 'outline', size: 'lg' })}>
              How we work
            </Link>
          )}
        </div>
        <p className="mx-auto mt-8 max-w-[60ch] text-small text-muted">{SITE_CONFIG.reassurance.join(' · ')}</p>
      </Reveal>
    </section>

    {/* (b) Footer grid */}
    <div className="border-t border-line py-16">
      <div className="mx-auto grid w-full max-w-wide gap-12 px-6 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="home" aria-label="ExponentOS home" className="inline-flex rounded">
            <Logo />
          </Link>
          {/* Canonical entity sentence: word for word, do not paraphrase (constants.ts SITE_CONFIG.entity). */}
          <p className="mt-4 max-w-sm text-small text-muted">{SITE_CONFIG.entity}</p>
        </div>

        <Column title="Industries">
          <LinkItems links={INDUSTRY_LINKS} />
        </Column>

        <Column title="Solutions">
          <LinkItems links={SOLUTION_LINKS} />
        </Column>

        <Column title="Company">
          <li>
            <Link to="customers" className={linkClass}>
              Customer stories
            </Link>
          </li>
          <li>
            <Link to="how-we-work" className={linkClass}>
              How we work
            </Link>
          </li>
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

        <Column title="Resources">
          <LinkItems links={RESOURCE_LINKS} />
        </Column>
      </div>
    </div>

    {/* (c) Bottom bar */}
    <div className="border-t border-line py-6">
      <div className="mx-auto flex w-full max-w-wide flex-wrap items-center justify-between gap-3 px-6 text-xs text-subtle">
        <span>© {new Date().getFullYear()} ExponentOS. All rights reserved.</span>
        <span className="flex gap-5">
          <Link to="privacy" className="hover:text-fg">
            Privacy
          </Link>
          <Link to="terms" className="hover:text-fg">
            Terms
          </Link>
        </span>
      </div>
    </div>
  </footer>
);
