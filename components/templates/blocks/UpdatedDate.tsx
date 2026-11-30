import React from 'react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-11-29' -> '29 Nov 2026'. Deterministic (no Intl), so server and client markup match. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export const UpdatedDate: React.FC<{ date: string; className?: string }> = ({ date, className = '' }) => (
  <p className={`text-small text-subtle ${className}`}>
    Updated <time dateTime={date}>{formatDate(date)}</time>
  </p>
);
