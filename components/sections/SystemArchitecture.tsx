import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ARCHITECTURE } from '../../constants';
import { Card } from '../ui/Card';
import { Link } from '../ui/Link';
import { Reveal, revealDelay } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

export const SystemArchitecture: React.FC = () => (
  <Section id="how-it-works" tone="default" labelledBy="how-it-works-title">
    <SectionHeader
      eyebrow={ARCHITECTURE.eyebrow}
      title={ARCHITECTURE.title}
      lede={ARCHITECTURE.lede}
      titleId="how-it-works-title"
    />

    <div className="relative mt-12 md:mt-16">
      {/* Static connector: vertical on mobile, horizontal through the badges on md+ */}
      <span aria-hidden="true" className="absolute bottom-8 left-4 top-4 w-px bg-line md:hidden" />
      <span aria-hidden="true" className="absolute left-4 right-4 top-4 hidden h-px bg-line md:block" />

      <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
        {ARCHITECTURE.steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <Reveal as="li" key={step.n} delay={revealDelay(i)} className="relative pl-14 md:pl-0">
              <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded border border-line-strong bg-surface font-mono text-small text-fg md:static">
                {step.n}
              </span>
              <Icon aria-hidden="true" className="h-5 w-5 text-accent-fg md:mt-8" />
              <h3 className="mt-4 text-h3 text-fg">{step.title}</h3>
              <p className="mt-2 max-w-[40ch] text-body text-muted">{step.body}</p>
            </Reveal>
          );
        })}
      </ol>
    </div>

    <Reveal className="mt-12 md:mt-16">
      <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-3 text-h3 text-fg">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-accent" />
          {ARCHITECTURE.outcome}
        </p>
        <Link
          to="home"
          hash="pricing"
          className="group inline-flex items-center gap-1.5 text-body font-medium text-fg underline-offset-4 hover:underline"
        >
          See plans
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-fast ease-premium group-hover:translate-x-0.5"
          />
        </Link>
      </Card>
    </Reveal>
  </Section>
);
