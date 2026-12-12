import React from 'react';
import { FOUNDER, SITE_CONFIG } from '../../constants';
import { Eyebrow } from '../ui/Eyebrow';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

/**
 * Home #founder: who is behind the seat. Photo falls back to an initials block until FOUNDER.photo is
 * set; the LinkedIn link renders only when FOUNDER.linkedin is set. FOUNDER TO CONFIRM (constants.ts).
 */
export const Founder: React.FC = () => (
  <Section id="founder" tone="subtle" labelledBy="founder-title">
    <Reveal className="grid items-start gap-8 md:grid-cols-[auto_1fr] md:gap-12">
      {FOUNDER.photo ? (
        <img
          src={FOUNDER.photo.src}
          width={FOUNDER.photo.width}
          height={FOUNDER.photo.height}
          alt={FOUNDER.name}
          loading="lazy"
          decoding="async"
          className="h-40 w-40 rounded border border-line object-cover md:h-48 md:w-48"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-40 w-40 items-center justify-center rounded border border-line-strong bg-surface text-h2 tabular-nums text-muted md:h-48 md:w-48"
        >
          {FOUNDER.initials}
        </div>
      )}

      <div className="max-w-[64ch]">
        <Eyebrow>{FOUNDER.eyebrow}</Eyebrow>
        <h2 id="founder-title" className="mt-4 text-h2 text-fg">
          {FOUNDER.name}
        </h2>
        <p className="mt-1 text-body text-muted">{FOUNDER.role}</p>
        {FOUNDER.bio.map((para) => (
          <p key={para} className="mt-5 text-body-lg text-fg">
            {para}
          </p>
        ))}
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-small">
          {SITE_CONFIG.contactEmail && (
            <li>
              <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-medium text-fg underline-offset-4 hover:underline">
                {SITE_CONFIG.contactEmail}
              </a>
            </li>
          )}
          {FOUNDER.linkedin && (
            <li>
              <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium text-fg underline-offset-4 hover:underline">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </Reveal>
  </Section>
);
