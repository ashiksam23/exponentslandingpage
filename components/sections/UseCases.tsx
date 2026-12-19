import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HOME_MODULE_IDS, INDUSTRY_LINKS, MODULES, USE_CASES_SECTION } from '../../constants';
import { Link } from '../ui/Link';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

/** Firm-type links under the index (no executive office or hub link: those are not firm types). */
const FIRM_LINKS = INDUSTRY_LINKS.filter((l) => l.page.startsWith('ind-'));

/**
 * Home #solutions (aliases #what-we-do, #industries): a ruled index of what we install. No icons, no
 * proof (proof lives in #proof). The operations seat leads.
 */
export const UseCases: React.FC = () => (
  <Section id="solutions" padding="tight" labelledBy="solutions-title">
    <span id="what-we-do" aria-hidden="true" className="block scroll-mt-24" />
    <span id="industries" aria-hidden="true" className="block scroll-mt-24" />
    <div className="pt-4 md:pt-8">
      <SectionHeader
        eyebrow={USE_CASES_SECTION.eyebrow}
        title={USE_CASES_SECTION.title}
        lede={USE_CASES_SECTION.lede}
        titleId="solutions-title"
      />
    </div>

    <ul className="mt-10 grid border-t border-line md:mt-12 lg:grid-cols-2 lg:gap-x-12">
      {MODULES.filter((m) => HOME_MODULE_IDS.includes(m.id)).map((m) => (
        <li key={m.id} className="border-b border-line">
          <Link to={m.page} className="group flex items-start justify-between gap-6 py-5 md:py-6">
            <span>
              <span className="block text-h3 text-fg underline-offset-4 group-hover:underline">{m.title}</span>
              <span className="mt-1 block text-body text-muted">{m.job}</span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="mt-1.5 h-4 w-4 shrink-0 text-muted transition-transform duration-fast ease-premium group-hover:translate-x-0.5 group-hover:text-fg"
            />
          </Link>
        </li>
      ))}
    </ul>

    <div className="mt-8 flex flex-col gap-3 text-small md:flex-row md:items-center md:justify-between">
      <p className="text-muted">
        <span className="eyebrow mr-3">{USE_CASES_SECTION.byFirmLabel}</span>
        {FIRM_LINKS.map((l, i) => (
          <React.Fragment key={l.page}>
            {i > 0 && <span aria-hidden="true"> · </span>}
            <Link to={l.page} className="font-medium text-fg underline-offset-4 hover:underline">
              {l.label}
            </Link>
          </React.Fragment>
        ))}
      </p>
      <Link to="solutions" className="group inline-flex items-center gap-1.5 font-medium text-fg underline-offset-4 hover:underline">
        {USE_CASES_SECTION.allLabel}
        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-fast ease-premium group-hover:translate-x-0.5" />
      </Link>
    </div>
  </Section>
);
