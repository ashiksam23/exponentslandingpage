import React from 'react';
import { PROBLEM } from '../../constants';
import { Card } from '../ui/Card';
import { Reveal, revealDelay } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

export const Diagnosis: React.FC = () => (
  <Section id="problem" tone="default" borderTop labelledBy="problem-title">
    <SectionHeader eyebrow={PROBLEM.eyebrow} title={PROBLEM.title} lede={PROBLEM.lede} titleId="problem-title" />

    <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
      {PROBLEM.pains.map((pain, i) => {
        const Icon = pain.icon;
        return (
          <Reveal as="li" key={pain.title} delay={revealDelay(i)} className="flex">
            <Card className="w-full">
              <div className="flex h-10 w-10 items-center justify-center rounded border border-line bg-surface-2">
                <Icon aria-hidden="true" className="h-5 w-5 text-accent-fg" />
              </div>
              <h3 className="mt-6 text-h3 text-fg">{pain.title}</h3>
              <p className="mt-2 text-body text-muted">{pain.body}</p>
            </Card>
          </Reveal>
        );
      })}
    </ul>

    <Reveal>
      <p className="mt-12 max-w-[60ch] border-l-2 border-accent pl-4 text-body-lg text-fg">{PROBLEM.closer}</p>
    </Reveal>
  </Section>
);
