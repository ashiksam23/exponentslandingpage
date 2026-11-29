import React from 'react';
import { LOGOS, TESTIMONIALS, WEEK } from '../../constants';
import { Card } from '../ui/Card';
import { Reveal, revealDelay } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Proof slot. Testimonials and logos render only when real, permissioned entries exist
 * in constants.ts. The illustrative week always renders.
 */

const QuoteGrid: React.FC = () => {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <ul className="mb-16 grid gap-4 md:mb-24 md:grid-cols-2 lg:grid-cols-3" aria-label="What customers say">
      {TESTIMONIALS.map((t, i) => (
        <Reveal as="li" key={`${t.name}-${t.company}`} delay={revealDelay(i)} className="flex">
          <Card as="figure" className="flex w-full flex-col">
            <blockquote className="text-body-lg text-fg">
              <p>&ldquo;{t.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-auto flex items-center gap-3 pt-8">
              {t.logoSrc && (
                <img
                  src={t.logoSrc}
                  alt={t.company}
                  loading="lazy"
                  decoding="async"
                  className="h-6 w-auto max-w-[96px] object-contain opacity-80 grayscale dark:invert"
                />
              )}
              <span>
                <span className="block text-small font-medium text-fg">{t.name}</span>
                <span className="block text-small text-muted">
                  {t.role}, {t.company}
                </span>
              </span>
            </figcaption>
          </Card>
        </Reveal>
      ))}
    </ul>
  );
};

const LogoRow: React.FC = () => {
  if (LOGOS.length === 0) return null;
  return (
    <div className="mb-16 md:mb-24">
      <p className="eyebrow text-center">Trusted by founders at</p>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
        {LOGOS.map((l) => {
          const img = (
            <img
              src={l.src}
              alt={l.name}
              loading="lazy"
              decoding="async"
              className="h-7 w-auto max-w-[140px] object-contain opacity-70 grayscale transition-opacity duration-fast hover:opacity-100 dark:invert"
            />
          );
          return (
            <li key={l.name}>
              {l.href ? (
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {img}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                img
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export const Testimonials: React.FC = () => (
  <Section id="proof" tone="subtle" labelledBy="proof-title">
    <LogoRow />
    <QuoteGrid />

    <SectionHeader eyebrow={WEEK.eyebrow} title={WEEK.title} lede={WEEK.lede} titleId="proof-title" />

    <div className="relative mt-12 md:mt-16">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-px bg-line-strong lg:block" />
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 lg:pt-6">
        {WEEK.items.map((item, i) => (
          <Reveal as="li" key={item.day} delay={revealDelay(i)} className="relative flex">
            <span
              aria-hidden="true"
              className="absolute -top-6 left-6 hidden h-6 w-px bg-line-strong lg:block"
            />
            <Card padding={false} className="w-full p-6">
              <p className="font-mono text-small text-accent-fg">{item.day}</p>
              <h3 className="mt-3 text-h3 text-[1rem] text-fg">{item.title}</h3>
              <p className="mt-2 text-small text-muted">{item.body}</p>
            </Card>
          </Reveal>
        ))}
      </ol>
    </div>

    <p className="mt-8 text-small text-subtle">{WEEK.footnote}</p>
  </Section>
);
