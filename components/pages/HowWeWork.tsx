import React from 'react';
import type { LandingContent } from '../../types';
import { LandingBody, LandingHeader } from '../templates/LandingLayout';
import { ContentSectionBlock } from '../templates/blocks/ContentSectionBlock';
import { CtaBand } from '../templates/blocks/CtaBand';
import { EngagementSteps } from '../templates/blocks/EngagementSteps';
import { FaqList } from '../templates/blocks/FaqList';
import { RelatedLinks } from '../templates/blocks/RelatedLinks';

/**
 * /how-we-work. Copy from content/how-we-work.json (LandingContent shape) plus the full engagement model
 * from content/engagement.json. Order: header -> stages (full) -> sections -> FAQ -> related -> CTA.
 */
export const HowWeWork: React.FC<{ content: LandingContent }> = ({ content: c }) => {
  return (
    <>
      <LandingHeader page="how-we-work" content={c} />
      <LandingBody>
        <EngagementSteps variant="full" title="The three stages" id="stages" ctaSource="how-we-work-stages" />
        {c.sections.map((s) => (
          <ContentSectionBlock key={s.id} section={s} />
        ))}
        <FaqList items={c.faq} />
        <RelatedLinks pages={c.related} />
        {c.cta && <CtaBand title={c.cta.title} body={c.cta.body} source="how-we-work-cta" secondary={false} />}
      </LandingBody>
    </>
  );
};

export default HowWeWork;
