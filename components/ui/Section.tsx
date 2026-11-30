import React from 'react';
import { WIDTH_CLASSES, type ContainerWidth } from './Container';

export interface SectionProps {
  id?: string;
  className?: string;
  containerClassName?: string;
  width?: ContainerWidth;
  tone?: 'default' | 'subtle';
  padding?: 'default' | 'tight' | 'none';
  borderTop?: boolean;
  borderBottom?: boolean;
  /** id of the heading that labels this section. */
  labelledBy?: string;
  /** @deprecated use padding="none" */
  noPadding?: boolean;
  children?: React.ReactNode;
}

const PADDING = {
  default: 'py-16 md:py-24 lg:py-32',
  tight: 'py-12 md:py-16',
  none: '',
};

const TONE = {
  default: 'bg-bg',
  subtle: 'bg-surface-2/50 dark:bg-surface',
};

/** Page section: background tone, vertical rhythm, centred container. No decoration, no fade. */
export const Section: React.FC<SectionProps> = ({
  id,
  className = '',
  containerClassName = '',
  width = 'default',
  tone = 'default',
  padding,
  borderTop = false,
  borderBottom = false,
  labelledBy,
  noPadding = false,
  children,
}) => {
  const pad = PADDING[padding ?? (noPadding ? 'none' : 'default')];
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={[
        'relative w-full',
        TONE[tone],
        pad,
        borderTop ? 'border-t border-line' : '',
        borderBottom ? 'border-b border-line' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={`mx-auto w-full px-6 ${WIDTH_CLASSES[width]} ${containerClassName}`}>{children}</div>
    </section>
  );
};
