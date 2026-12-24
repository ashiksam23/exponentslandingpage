import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { HubPageKey } from '../../types';
import { HUBS } from '../../content/hubs';
import { breadcrumbsFor } from '../../lib/seo';
import { PageHeader } from '../layout/PageHeader';
import { CtaLink } from '../ui/CtaLink';
import { Link } from '../ui/Link';
import { LandingBody } from './LandingLayout';
import { EvidenceLegend } from './blocks/EvidenceLegend';
import { FaqList } from './blocks/FaqList';
import { ProofItem } from './blocks/ProofItem';
import { UpdatedDate } from './blocks/UpdatedDate';
import { pageCard } from './blocks/pageCard';

/**
 * Hub page (/industries, /solutions). Copy from content/{industries,solutions}/index.json via HUBS.
 * Cards are built from each child page's own content file (H1, definition, first proof).
 */
export const HubPage: React.FC<{ page: HubPageKey }> = ({ page }) => {
  const h = HUBS[page];
  const cards = h.items.map(pageCard).filter((c): c is NonNullable<typeof c> => !!c);
  return (
    <>
      <PageHeader
        breadcrumbs={breadcrumbsFor(page)}
        eyebrow={h.eyebrow}
        title={h.h1}
        definition={h.definition}
        meta={<UpdatedDate date={h.updated} />}
      >
        <div className="mt-8">
          <CtaLink source={`${page}-header`} size="lg">
            Book a call
          </CtaLink>
        </div>
      </PageHeader>
      <LandingBody>
        {(h.intro?.length || cards.length > 0) && (
          <div>
            {h.intro?.map((p, i) => (
              <p key={i} className="mb-4 max-w-prose text-body-lg text-muted">
                {p}
              </p>
            ))}
            <ul className={`${h.intro?.length ? 'mt-10' : ''} grid gap-4 md:grid-cols-2`}>
              {cards.map((c) => (
                <li key={c.page} className="flex">
                  <article className="relative flex w-full flex-col rounded border border-line bg-surface p-6 transition-colors duration-fast ease-premium hover:border-line-strong md:p-8">
                    <p className="eyebrow">{c.label}</p>
                    <h2 className="mt-3 text-h3 text-fg">
                      <Link to={c.page} className="after:absolute after:inset-0 after:content-['']">
                        {c.h1}
                      </Link>
                    </h2>
                    <p className="mt-3 text-body text-muted">{c.description}</p>
                    {c.proof && <ProofItem proof={c.proof} variant="inline" className="mt-5 border-t border-line pt-5" />}
                    <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 pt-6 text-small font-medium text-fg">
                      Read more <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        )}

        {h.extraCard && (
          <div className="rounded border border-line bg-surface-2/50 p-6 md:p-8">
            <h2 className="text-h3 text-fg">{h.extraCard.title}</h2>
            <p className="mt-2 max-w-prose text-body text-muted">{h.extraCard.body}</p>
            <Link
              to={h.extraCard.page}
              className="mt-4 inline-flex items-center gap-1.5 text-small font-medium text-fg underline-offset-4 hover:underline"
            >
              {pageCard(h.extraCard.page)?.label ?? 'Read more'}
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        <EvidenceLegend />

        {h.faq && <FaqList items={h.faq} />}
      </LandingBody>
    </>
  );
};

export default HubPage;
