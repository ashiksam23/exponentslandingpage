import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Default true: p-6 md:p-8. */
  padding?: boolean;
  /** Hover border emphasis for clickable cards. */
  interactive?: boolean;
  as?: React.ElementType;
}

export const Card: React.FC<CardProps> = ({ padding = true, interactive = false, as: Tag = 'div', className = '', children, ...rest }) => (
  <Tag
    {...rest}
    className={[
      'rounded border border-line bg-surface',
      padding ? 'p-6 md:p-8' : '',
      interactive ? 'transition-colors duration-fast ease-premium hover:border-line-strong' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ')}
  >
    {children}
  </Tag>
);
