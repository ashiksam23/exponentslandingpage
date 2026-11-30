import React from 'react';
import { Plus } from 'lucide-react';
import type { FaqItem } from '../../../types';

export interface FaqListProps {
  items: FaqItem[];
  /** Section heading (default 'Frequently asked questions'). Pass null for no heading. */
  title?: string | null;
  id?: string;
  className?: string;
}

/**
 * FAQ as native <details>/<summary>: answers stay in the DOM when collapsed (crawlers and the FAQPage
 * JSON-LD read the same text), keyboard and screen-reader support come for free, and nothing depends on JS.
 */
export const FaqList: React.FC<FaqListProps> = ({ items, title = 'Frequently asked questions', id = 'faq', className = '' }) => {
  if (items.length === 0) return null;
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={`scroll-mt-24 ${className}`}>
      {title && (
        <h2 id={headingId} className="text-h2 text-fg">
          {title}
        </h2>
      )}
      <div className={`${title ? 'mt-8' : ''} border-t border-line`}>
        {items.map((item, i) => (
          <details key={item.question} className="group border-b border-line" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left text-body font-medium text-fg transition-colors duration-fast hover:text-fg/80 [&::-webkit-details-marker]:hidden">
              <h3 className="text-body font-medium">{item.question}</h3>
              <Plus
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-muted transition-transform duration-base ease-premium group-open:rotate-45"
              />
            </summary>
            <p className="max-w-prose pb-5 pr-8 text-body text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
};
