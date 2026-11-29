import React from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import { PRICING, PRICING_TIERS, SITE_CONFIG } from '../../constants';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { CtaLink } from '../ui/CtaLink';
import { Reveal, revealDelay } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

export const Pricing: React.FC = () => (
  <Section id="pricing" tone="default" width="wide" labelledBy="pricing-title">
    <SectionHeader
      eyebrow={PRICING.eyebrow}
      title={PRICING.title}
      lede={PRICING.lede}
      titleId="pricing-title"
      align="center"
      className="max-w-narrow"
    />

    <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
      {PRICING_TIERS.map((tier, i) => {
        const titleId = `tier-${tier.id}`;
        return (
          <Reveal as="li" key={tier.id} delay={revealDelay(i)} className="flex">
            <Card
              as="article"
              aria-labelledby={titleId}
              padding={false}
              className={`flex w-full flex-col p-6 ${tier.highlight ? 'border-accent ring-1 ring-accent/30 dark:border-accent/60 dark:ring-accent/20' : ''}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <h3 id={titleId} className="text-h3 text-fg">
                  {tier.name}
                </h3>
                {tier.badge && <Badge tone="accent">{tier.badge}</Badge>}
              </div>
              <p className="mt-1 min-h-[2.5rem] text-small text-muted">{tier.tagline}</p>

              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-[2.5rem] font-semibold leading-none tracking-tight tabular-nums text-fg">
                  ${tier.price.toLocaleString('en-US')}
                </span>
                <span className="text-body text-muted">/mo</span>
              </p>

              <ul className="mt-6 space-y-3 text-small">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-fg">
                    <Check
                      aria-hidden="true"
                      className={`mt-0.5 h-4 w-4 shrink-0 ${tier.highlight ? 'text-accent-fg' : 'text-muted'}`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <CtaLink
                  source={`pricing-${tier.id}`}
                  tier={tier.id}
                  fullWidth
                  variant={tier.highlight ? 'primary' : 'outline'}
                  showArrow={false}
                >
                  {tier.cta}
                </CtaLink>
              </div>
            </Card>
          </Reveal>
        );
      })}
    </ul>

    <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-small text-muted">
      {SITE_CONFIG.reassurance.map((r) => (
        <li key={r} className="flex items-center gap-2">
          <Check aria-hidden="true" className="h-4 w-4 text-muted" />
          {r}
        </li>
      ))}
    </ul>

    <Reveal className="mx-auto mt-12 max-w-content">
      <Card className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-line bg-surface-2">
            <ShieldCheck aria-hidden="true" className="h-5 w-5 text-accent-fg" />
          </div>
          <div>
            <h3 className="text-h3 text-fg">{SITE_CONFIG.guarantee.title}</h3>
            <p className="mt-1 max-w-[60ch] text-body text-muted">{SITE_CONFIG.guarantee.full}</p>
          </div>
        </div>
        <div className="shrink-0">
          <CtaLink source="guarantee" variant="outline" />
        </div>
      </Card>
    </Reveal>
  </Section>
);
