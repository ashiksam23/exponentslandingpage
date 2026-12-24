import React from 'react';
import type { SolutionPageKey, LandingContent } from '../../types';
import { proofIdsFor } from '../../content/proofIds';
import { LandingBody, LandingHeader } from './LandingLayout';
import { AtAGlance } from './blocks/AtAGlance';
import { ContentSectionBlock } from './blocks/ContentSectionBlock';
import { CtaBand } from './blocks/CtaBand';
import { EngagementSteps } from './blocks/EngagementSteps';
import { FaqList } from './blocks/FaqList';
import { ProofList } from './blocks/ProofList';
import { RelatedLinks } from './blocks/RelatedLinks';
import { WorksWith } from './blocks/WorksWith';

/**
 * Solution page (/solutions/*). All copy comes from content/solutions/<slug>.json (`content`).
 * Order: header -> at a glance -> works-with -> sections -> proof -> FAQ -> engagement (compact) ->
 * related -> optional CTA band.
 */
export const SolutionPage: React.FC<{ page: SolutionPageKey; content: LandingContent }> = ({ page, content: c }) => {
  return (
    <>
      <LandingHeader page={page} content={c} />
      <LandingBody>
        {c.atAGlance && <AtAGlance data={c.atAGlance} />}
        {c.heroProofIds && c.heroProofIds.length > 0 && (
          <div>
            <h2 className="sr-only">Proof at a glance</h2>
            <ProofList ids={c.heroProofIds} variant="strip" />
          </div>
        )}
        {c.sections.map((s) => (
          <ContentSectionBlock key={s.id} section={s} />
        ))}
        {c.worksWith && <WorksWith {...c.worksWith} />}
        <ProofList
          ids={proofIdsFor(c)}
          id="proof"
          title="Evidence"
          lede="Every figure carries a label that says how it was established."
          variant="grid"
          legend
        />
        <FaqList items={c.faq} />
        <EngagementSteps variant="compact" ctaSource={`${page}-engagement`} />
        <RelatedLinks pages={c.related} />
        {c.cta && <CtaBand title={c.cta.title} body={c.cta.body} source={`${page}-cta`} />}
      </LandingBody>
    </>
  );
};

export default SolutionPage;
