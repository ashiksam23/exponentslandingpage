import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../constants';
import { Analytics } from '../../utils/analytics';
import { triggerHaptic } from '../../utils/haptics';
import { buttonClasses, type ButtonSize, type ButtonVariant } from './Button';

export interface CtaLinkProps {
  /** Where the CTA lives, for analytics, e.g. 'hero', 'header', 'pricing-clarity'. */
  source: string;
  tier?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  /** Defaults to SITE_CONFIG.ctaText. */
  children?: React.ReactNode;
  /** Arrow icon after the label. Default true. */
  showArrow?: boolean;
}

/**
 * The one booking CTA. A real <a> to the calendar (new tab), so it is never popup-blocked.
 * Every "book a call" button on the site must use this.
 */
export const CtaLink: React.FC<CtaLinkProps> = ({
  source,
  tier,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  showArrow = true,
}) => (
  <a
    href={SITE_CONFIG.ctaLink}
    target="_blank"
    rel="noopener noreferrer"
    className={buttonClasses({ variant, size, fullWidth, className: `group ${className}` })}
    onClick={() => {
      Analytics.track('cta_click', { source, tier });
      triggerHaptic('light');
    }}
  >
    <span>{children ?? SITE_CONFIG.ctaText}</span>
    {showArrow && (
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 shrink-0 transition-transform duration-fast ease-premium group-hover:translate-x-0.5"
      />
    )}
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);
