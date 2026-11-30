import React from 'react';

export interface WorksWithProps {
  title: string;
  items: string[];
  /** Muted note under the chips, e.g. 'No partnership with these vendors is implied.' */
  note: string;
  id?: string;
  className?: string;
}

/** "Works with" chips. Plain text names only: never logos, never an implied partnership. */
export const WorksWith: React.FC<WorksWithProps> = ({ title, items, note, id = 'works-with', className = '' }) => (
  <section id={id} aria-labelledby={`${id}-title`} className={className}>
    <h2 id={`${id}-title`} className="text-h3 text-fg">
      {title}
    </h2>
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line bg-surface px-3 py-1 text-small text-fg">
          {t}
        </li>
      ))}
    </ul>
    <p className="mt-3 text-small text-subtle">{note}</p>
  </section>
);
