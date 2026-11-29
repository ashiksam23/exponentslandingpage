import React from 'react';
import { Eyebrow } from './Eyebrow';
import { Reveal } from './Reveal';

export interface SectionHeaderProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  /** id for the heading, to pair with <Section labelledBy>. */
  titleId?: string;
  size?: 'display' | 'h1' | 'h2';
  className?: string;
  /** Actions row (buttons) under the lede. */
  children?: React.ReactNode;
}

const SIZE = { display: 'text-display', h1: 'text-h1', h2: 'text-h2' };

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  lede,
  align = 'left',
  as: Heading = 'h2',
  titleId,
  size = 'h2',
  className = '',
  children,
}) => {
  const center = align === 'center';
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <div className="mb-4">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      )}
      <Heading id={titleId} className={`${SIZE[size]} text-fg text-balance`}>
        {title}
      </Heading>
      {lede && <p className={`mt-4 max-w-[60ch] text-body-lg text-muted ${center ? 'mx-auto' : ''}`}>{lede}</p>}
      {children && <div className={`mt-8 flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>{children}</div>}
    </Reveal>
  );
};
