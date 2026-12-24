import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HANDOVER_TOOLS } from '../../constants';
import { Link } from '../ui/Link';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

/** Home #handover-tools: the risk check and the checklist, for visitors who are not ready to book. */
export const HandoverTools: React.FC = () => (
  <Section id="handover-tools" padding="tight" labelledBy="handover-tools-title" borderBottom>
    <div className="grid gap-8 py-4 md:py-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <SectionHeader
          eyebrow={HANDOVER_TOOLS.eyebrow}
          title={HANDOVER_TOOLS.title}
          lede={HANDOVER_TOOLS.lede}
          titleId="handover-tools-title"
        />
      </div>
      <ul className="divide-y divide-line border-y border-line lg:col-span-7">
        {HANDOVER_TOOLS.items.map((t) => (
          <li key={t.page}>
            <Link to={t.page} className="group flex items-start justify-between gap-6 py-6">
              <span>
                <span className="block text-h3 text-fg underline-offset-4 group-hover:underline">{t.title}</span>
                <span className="mt-1 block text-body text-muted">{t.body}</span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="mt-1.5 h-4 w-4 shrink-0 text-muted transition-transform duration-fast ease-premium group-hover:translate-x-0.5 group-hover:text-fg"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);
