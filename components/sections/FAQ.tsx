import React from 'react';
import { FAQ as FAQ_COPY, FAQ_ITEMS } from '../../constants';
import { FaqList } from '../templates/blocks/FaqList';
import { CtaLink } from '../ui/CtaLink';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Home #faq. Items come from content/faq.json, the same source as the FAQPage JSON-LD.
 * Native <details>/<summary> (FaqList): answers stay in the DOM when collapsed. Not wrapped in Reveal,
 * so the answers are visible without JS.
 */
export const FAQ: React.FC = () => (
  <Section id="faq" tone="subtle" labelledBy="faq-title">
    <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <div className="self-start lg:sticky lg:top-24">
        <SectionHeader eyebrow={FAQ_COPY.eyebrow} title={FAQ_COPY.title} titleId="faq-title" />
        <Reveal>
          <p className="mt-4 text-body text-muted">{FAQ_COPY.aside}</p>
          <div className="mt-8">
            <CtaLink source="faq" variant="outline" />
          </div>
        </Reveal>
      </div>

      <FaqList items={FAQ_ITEMS} title={null} id="faq-list" />
    </div>
  </Section>
);
