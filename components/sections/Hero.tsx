import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { HERO, SITE_CONFIG } from '../../constants';
import { PROOF_BY_ID } from '../../content';
import { EvidenceBadge } from '../templates/blocks/EvidenceBadge';
import { Eyebrow } from '../ui/Eyebrow';
import { CtaLink } from '../ui/CtaLink';
import { Link } from '../ui/Link';

// Fail the build (SSR prerender) if a hero proof id does not exist in content/proof.json.
for (const id of HERO.sheetProofIds) {
  if (!PROOF_BY_ID[id]) throw new Error(`[home] hero references unknown proof id "${id}"`);
}

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The evidence sheet beside the H1: real, labelled results from content/proof.json, set like a working
 * paper. The first id is the headline figure (text-stat); the rest are ruled rows. Fades in once; no
 * count-up (animated numbers on an evidence page read as theatre).
 */
const HeroSheet: React.FC = () => {
  const [lead, ...rest] = HERO.sheetProofIds.map((id) => PROOF_BY_ID[id]);
  return (
    <motion.figure
      data-reveal=""
      initial={{ opacity: 0.0001, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE, delay: 0.15 }}
      aria-labelledby="hero-sheet-title"
      className="rounded border border-line-strong bg-surface"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-6">
        <p id="hero-sheet-title" className="eyebrow">
          {HERO.sheetTitle}
        </p>
        <span className="eyebrow">From the log</span>
      </div>

      <div className="px-5 py-6 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          {lead.stat && <p className="text-stat tabular-nums text-fg">{lead.stat}</p>}
          <EvidenceBadge label={lead.label} />
        </div>
        <p className="mt-3 text-small text-muted">{lead.text}</p>
      </div>

      <ul className="divide-y divide-line border-t border-line">
        {rest.map((p) => (
          <li key={p.id} className="px-5 py-4 sm:px-6">
            <div className="flex items-start justify-between gap-4">
              <p className="text-small text-muted">
                {p.stat && <span className="mr-2 font-semibold tabular-nums text-accent-fg">{p.stat}</span>}
                {p.text}
              </p>
              <EvidenceBadge label={p.label} />
            </div>
          </li>
        ))}
      </ul>

      <figcaption className="border-t border-line px-5 py-3 text-xs text-subtle sm:px-6">{HERO.sheetNote}</figcaption>
    </motion.figure>
  );
};

/**
 * Home #hero. One focus: the H1, one sentence of how, one booking CTA. The canonical entity sentence
 * sits small under the CTAs (data-definition, word for word); the `how` sentence is in #how-it-works.
 */
export const Hero: React.FC = () => (
  <section id="hero" aria-labelledby="hero-title" className="relative bg-bg">
    <div className="mx-auto w-full max-w-content px-6 pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 lg:col-span-7">
          <Eyebrow>{HERO.eyebrow}</Eyebrow>

          {/* Not animated: this is the LCP element. */}
          <h1 id="hero-title" className="mt-5 max-w-[18ch] text-balance text-display text-fg">
            {HERO.title}
          </h1>

          <p className="mt-6 max-w-[56ch] text-body-lg text-muted">{HERO.sub}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaLink source="hero" size="lg">
              {HERO.primaryCta}
            </CtaLink>
            <Link
              to="home"
              hash="proof"
              className="inline-flex h-12 items-center gap-1.5 px-2 text-[15px] font-medium text-fg underline-offset-4 hover:underline"
            >
              {HERO.secondaryCta}
              <ArrowDown aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-3 text-small text-muted">{HERO.callNote}</p>
        </div>

        <div className="min-w-0 lg:col-span-5 lg:pt-4">
          <HeroSheet />
        </div>
      </div>

      {/* The definition: entity sentence, word for word. Quoted by answer engines; small on purpose. */}
      <p data-definition="" className="mt-14 max-w-[80ch] border-t border-line pt-6 text-small text-subtle md:mt-20">
        {SITE_CONFIG.entity}
      </p>
    </div>
  </section>
);
