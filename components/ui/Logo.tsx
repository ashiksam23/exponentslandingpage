import React from 'react';

/** The angular infinity brand mark. */
export const LOGO_PATH = 'M 60 30 L 90 2 L 118 30 L 90 58 L 60 30 L 30 58 L 2 30 L 30 2 Z';

export const LogoMark: React.FC<{ className?: string }> = ({ className = 'h-5 w-10' }) => (
  <svg viewBox="0 0 120 60" fill="none" aria-hidden="true" focusable="false" className={className}>
    <path d={LOGO_PATH} stroke="#E24A37" strokeWidth={6} strokeLinejoin="miter" strokeMiterlimit={10} />
  </svg>
);

export interface LogoProps {
  showWordmark?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ showWordmark = true, className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 text-fg ${className}`}>
    <LogoMark />
    {showWordmark ? (
      <span className="text-[17px] font-semibold tracking-tight">ExponentOS</span>
    ) : (
      <span className="sr-only">ExponentOS</span>
    )}
  </span>
);
