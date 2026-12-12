import React from 'react';
import { NOT_A_FIT } from '../../constants';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

/** Home #not-a-fit (alias #comparison, the table it replaces). An honest list, ruled, no accent. */
export const NotAFit: React.FC = () => (
  <Section id="not-a-fit" labelledBy="not-a-fit-title" borderTop>
    <span id="comparison" aria-hidden="true" className="block scroll-mt-24" />
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <SectionHeader eyebrow={NOT_A_FIT.eyebrow} title={NOT_A_FIT.title} lede={NOT_A_FIT.lede} titleId="not-a-fit-title" />
      </div>
      <ul className="divide-y divide-line border-y border-line lg:col-span-7">
        {NOT_A_FIT.items.map((t) => {
          const [head, ...tail] = t.split('. ');
          return (
            <li key={t} className="py-5 md:py-6">
              <p className="text-body-lg text-fg">{head}.</p>
              {tail.length > 0 && <p className="mt-1 text-body text-muted">{tail.join('. ')}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  </Section>
);
