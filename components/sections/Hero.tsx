import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { HERO, SITE_CONFIG } from '../../constants';
import { Eyebrow } from '../ui/Eyebrow';
import { CtaLink } from '../ui/CtaLink';
import { Link } from '../ui/Link';
import { buttonClasses } from '../ui/Button';
import { HeroDigest } from './HeroDigest';
import { ProofList } from '../templates/blocks/ProofList';

const EASE = [0.16, 1, 0.3, 1] as const;

/** Staggered mount fade. Starts at 0.0001 opacity so the element still counts as painted. */
const rise = (i: number) => ({
  initial: { opacity: 0.0001, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: EASE, delay: i * 0.06 },
});

/** Wrap HERO.highlight in the accent colour (the one highlight on the page). */
function renderTitle(title: string, highlight: string): React.ReactNode {
  const start = title.indexOf(highlight);
  if (!highlight || start < 0) return title;
  const end = start + highlight.length;
  return (
    <>
      {title.slice(0, start)}
      <span className="text-accent-fg">{title.slice(start, end)}</span>
      {title.slice(end)}
    </>
  );
}

export const Hero: React.FC = () => {
  const facts = HERO.facts;

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-bg">
      {/* Ambient layer: faint grid + one static accent glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-grid-pattern-light bg-[size:48px_48px] opacity-[0.35] dark:bg-grid-pattern dark:opacity-[0.25]"
          style={{
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, #000 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, #000 30%, transparent 75%)',
          }}
        />
        <div className="absolute -top-40 right-[-10%] h-[600px] w-[600px] rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-wide px-6 pb-16 pt-28 md:pb-20 md:pt-36 lg:pb-24 lg:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="min-w-0">
            <motion.div {...rise(0)}>
              <Eyebrow accent>{HERO.eyebrow}</Eyebrow>
            </motion.div>

            {/* Not animated: this is the LCP element. */}
            <h1 id="hero-title" className="mt-5 max-w-[20ch] text-balance text-display text-fg lg:text-[clamp(2.75rem,4.4vw,4.25rem)]">
              {renderTitle(HERO.title, HERO.highlight)}
            </h1>

            {/* The definition: entity + how sentence, word for word. Not animated (quoted by answer engines). */}
            <p data-definition="" className="mt-6 max-w-[60ch] text-body-lg text-muted">
              {SITE_CONFIG.entity} {SITE_CONFIG.how}
            </p>

            <motion.div {...rise(2)} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink source="hero" size="lg">
                {HERO.primaryCta}
              </CtaLink>
              <Link to="how-we-work" className={buttonClasses({ variant: 'outline', size: 'lg' })}>
                {HERO.secondaryCta}
              </Link>
            </motion.div>

            <motion.ul
              {...rise(3)}
              aria-label="Key facts"
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-small text-muted"
            >
              {facts.map((fact) => (
                <li key={fact} className="inline-flex items-center gap-1.5">
                  <Check aria-hidden="true" className="h-3.5 w-3.5 text-accent-fg" />
                  {fact}
                </li>
              ))}
            </motion.ul>
          </div>

          <div className="relative min-w-0">
            <HeroDigest />
          </div>
        </div>

        {/* Proof strip: three labelled figures from content/proof.json. */}
        <div className="mt-16 md:mt-20">
          <h2 id="hero-proof-title" className="text-small font-medium text-muted">
            {HERO.proofCaption}
          </h2>
          <ProofList ids={HERO.proofIds} variant="strip" className="mt-4" />
        </div>
      </div>
    </section>
  );
};
