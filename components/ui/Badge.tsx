import React from 'react';

export interface BadgeProps {
  tone?: 'neutral' | 'accent';
  className?: string;
  children?: React.ReactNode;
}

const TONES = {
  neutral: 'bg-surface-2 text-muted border border-line',
  accent: 'bg-accent/10 text-accent-fg border border-accent/20',
};

export const Badge: React.FC<BadgeProps> = ({ tone = 'neutral', className = '', children }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${TONES[tone]} ${className}`}>
    {children}
  </span>
);
