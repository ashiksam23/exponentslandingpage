import React from 'react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../../constants';
import { Link } from '../ui/Link';
import { Reveal, revealDelay } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

/** Home #industries: who we build for. Each card links to its industry (or executive-office) page. */
export const Industries: React.FC = () => (
  <Section id="industries" tone="default" borderTop labelledBy="industries-title">
    <SectionHeader
      eyebrow={INDUSTRIES.eyebrow}
      title={INDUSTRIES.title}
      lede={INDUSTRIES.lede}
      titleId="industries-title"
    />

    <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-4">
      {INDUSTRIES.cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <Reveal as="li" key={c.page} delay={revealDelay(i)} className="flex">
            <Link
              to={c.page}
              className="group flex w-full flex-col rounded border border-line bg-surface p-6 transition-colors duration-fast ease-premium hover:border-line-strong"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded border border-line bg-surface-2">
                <Icon aria-hidden="true" className="h-5 w-5 text-accent-fg" />
              </span>
              <h3 className="mt-6 text-h3 text-fg">{c.title}</h3>
              <p className="mt-2 text-body text-muted">{c.body}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-small font-medium text-fg">
                {c.linkLabel}
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-fast ease-premium group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  </Section>
);
