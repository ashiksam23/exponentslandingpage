import React from 'react';

export interface EyebrowProps {
  as?: React.ElementType;
  /** Prefix a small red dot (use sparingly: one live indicator per view). */
  accent?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export const Eyebrow: React.FC<EyebrowProps> = ({ as: Tag = 'span', accent = false, className = '', children }) => (
  <Tag className={`eyebrow ${accent ? 'inline-flex items-center gap-2' : ''} ${className}`}>
    {accent && <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />}
    {children}
  </Tag>
);
