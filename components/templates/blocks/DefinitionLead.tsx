import React from 'react';

export interface DefinitionLeadProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * The page definition: the first <p> after the H1. Never hide it behind a tab, accordion or Reveal
 * (answer engines quote it, and it must be visible without JS).
 */
export const DefinitionLead: React.FC<DefinitionLeadProps> = ({ children, className = '' }) => (
  <p data-definition="" className={`mt-5 max-w-[62ch] text-body-lg text-muted ${className}`}>
    {children}
  </p>
);
