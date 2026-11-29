import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQ as FAQ_COPY, FAQ_ITEMS } from '../../constants';
import { CtaLink } from '../ui/CtaLink';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

/** FAQ. Items come from content/faq.json, the same source as the FAQPage JSON-LD. */
export const FAQ: React.FC = () => {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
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

        <Reveal>
          <div className="border-t border-line">
            {FAQ_ITEMS.map((item, i) => {
              const isOpen = open.has(i);
              const buttonId = `faq-button-${i}`;
              const panelId = `faq-panel-${i}`;
              return (
                <div key={item.question} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                      className="flex w-full items-start justify-between gap-6 py-5 text-left text-body font-medium text-fg transition-colors duration-fast hover:text-fg/80"
                    >
                      <span>{item.question}</span>
                      <Plus
                        aria-hidden="true"
                        className={`mt-0.5 h-5 w-5 shrink-0 text-muted transition-transform duration-base ease-premium ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 text-body text-muted">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </Section>
  );
};
