import React from 'react';
import type { Page } from '../../types';
import { Link } from '../ui/Link';
import { Eyebrow } from '../ui/Eyebrow';
import { DefinitionLead } from '../templates/blocks/DefinitionLead';

export interface Breadcrumb {
  label: string;
  /** Omit for the current page or for a crumb with no page of its own (e.g. "Resources"). */
  to?: Page;
}

export interface PageHeaderProps {
  breadcrumbs: Breadcrumb[];
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  lede?: React.ReactNode;
  /**
   * The page definition (landing pages). Rendered as the first <p> right after the H1 via DefinitionLead;
   * use instead of `lede`.
   */
  definition?: string;
  /** Small metadata row under the lede (date, read time, author). */
  meta?: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * Inner-page header: breadcrumbs, eyebrow, h1, definition or lede, meta row, children (CTAs).
 * Breadcrumbs for routed pages: `breadcrumbsFor(page)` from lib/seo.ts (reads seo/routes.json).
 */
export const PageHeader: React.FC<PageHeaderProps> = ({ breadcrumbs, eyebrow, title, lede, definition, meta, children }) => (
  <header className="border-b border-line pb-12 pt-28 md:pb-16 md:pt-36">
    <div className="mx-auto w-full max-w-content px-6">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-muted">
          {breadcrumbs.map((crumb, i) => {
            const isLast = i === breadcrumbs.length - 1;
            return (
              <li key={`${crumb.label}-${i}`} className="flex items-center gap-2">
                {crumb.to && !isLast ? (
                  <Link
                    to={crumb.to}
                    className="rounded-sm transition-colors duration-fast ease-premium hover:text-fg"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current={isLast ? 'page' : undefined} className={isLast ? 'text-fg' : undefined}>
                    {crumb.label}
                  </span>
                )}
                {!isLast && (
                  <span aria-hidden="true" className="text-subtle">
                    /
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {eyebrow && (
        <div className="mt-10">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      )}
      <h1 className={`${eyebrow ? 'mt-4' : 'mt-6'} max-w-[20ch] text-balance text-h1 text-fg`}>{title}</h1>
      {definition ? (
        <DefinitionLead>{definition}</DefinitionLead>
      ) : (
        lede && <p className="mt-4 max-w-[60ch] text-body-lg text-muted">{lede}</p>
      )}
      {meta && <div className="mt-6 flex flex-wrap items-center gap-4 text-small text-subtle">{meta}</div>}
      {children}
    </div>
  </header>
);
