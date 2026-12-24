import React from 'react';
import type { IndustryPageKey, LandingContent } from '../../types';
import { proofIdsFor } from '../../content/proofIds';
import { LandingBody, LandingHeader } from './LandingLayout';
import { ContentSectionBlock } from './blocks/ContentSectionBlock';
import { CtaBand } from './blocks/CtaBand';
import { EngagementSteps } from './blocks/EngagementSteps';
import { FaqList } from './blocks/FaqList';
import { ProofList } from './blocks/ProofList';
import { RelatedLinks } from './blocks/RelatedLinks';
import { WorksWith } from './blocks/WorksWith';

/**
 * Industry landing page (/industries/*). All copy comes from content/industries/<slug>.json (`content`).
 * Order: header -> hero proof strip -> works-with -> sections -> proof ledger ->
 * engagement (compact) -> FAQ -> related -> optional CTA band (the global footer CTA follows).
 */
export const IndustryPage: React.FC<{ page: IndustryPageKey; content: LandingContent }> = ({ page, content: c }) => {
  return (
    <>
      <LandingHeader page={page} content={c} />
      <LandingBody>
        {c.heroProofIds && c.heroProofIds.length > 0 && (
          <div>
            <h2 className="sr-only">Proof at a glance</h2>
            <ProofList ids={c.heroProofIds} variant="strip" />
          </div>
        )}
        {c.worksWith && <WorksWith {...c.worksWith} />}
        {c.sections.map((s) => (
          <ContentSectionBlock key={s.id} section={s} />
        ))}
        <ProofList
          ids={proofIdsFor(c)}
          id="proof"
          title="Evidence on this page"
          lede="Every figure carries a label that says how it was established."
          variant="list"
          legend
        />
        <EngagementSteps variant="compact" ctaSource={`${page}-engagement`} />
        <FaqList items={c.faq} />
        <RelatedLinks pages={c.related} />
        {c.cta && <CtaBand title={c.cta.title} body={c.cta.body} source={`${page}-cta`} />}
      </LandingBody>
    </>
  );
};

export default IndustryPage;
