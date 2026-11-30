import React from 'react';

export interface AtAGlanceProps {
  data: { for: string; problem: string; install: string };
  className?: string;
}

/** Solution summary panel: For / The problem / What we install, as a 3-column <dl>. */
export const AtAGlance: React.FC<AtAGlanceProps> = ({ data, className = '' }) => (
  <section aria-labelledby="at-a-glance-title" className={className}>
    <h2 id="at-a-glance-title" className="sr-only">
      At a glance
    </h2>
    <dl className="grid overflow-hidden rounded border border-line bg-surface md:grid-cols-3">
      {(
        [
          ['For', data.for],
          ['The problem', data.problem],
          ['What we install', data.install],
        ] as const
      ).map(([k, v], i) => (
        <div key={k} className={`p-5 md:p-6 ${i > 0 ? 'border-t border-line md:border-l md:border-t-0' : ''}`}>
          <dt className="eyebrow">{k}</dt>
          <dd className="mt-2 text-body text-fg">{v}</dd>
        </div>
      ))}
    </dl>
  </section>
);
