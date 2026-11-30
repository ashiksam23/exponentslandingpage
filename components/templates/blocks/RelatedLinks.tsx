import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Page } from '../../../types';
import { Link } from '../../ui/Link';
import { firstSentence, pageCard } from './pageCard';

export interface RelatedLinksProps {
  pages: Page[];
  title?: string;
  id?: string;
  className?: string;
}

/** "Related" cards. Title and description come from each page's content file (or its nav entry). */
export const RelatedLinks: React.FC<RelatedLinksProps> = ({ pages, title = 'Related', id = 'related', className = '' }) => {
  const cards = pages.map(pageCard).filter((c): c is NonNullable<typeof c> => !!c);
  if (cards.length === 0) return null;
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <h2 id={headingId} className="text-h3 text-fg">
        {title}
      </h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <li key={c.page} className="flex">
            <Link
              to={c.page}
              className="group flex w-full flex-col rounded border border-line bg-surface p-5 transition-colors duration-fast ease-premium hover:border-line-strong"
            >
              <span className="text-body font-medium text-fg">{c.label}</span>
              <span className="mt-2 text-small text-muted">{firstSentence(c.description)}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-small font-medium text-fg">
                Read more
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-fast ease-premium group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
