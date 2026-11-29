import React, { useId, useRef, useState } from 'react';
import { MODULES } from '../../constants';
import type { Module } from '../../types';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { Eyebrow } from '../ui/Eyebrow';
import { Reveal, revealDelay } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

// Copy for this section is not in constants.ts (reported to the main session).
const COPY = {
  eyebrow: 'What we do',
  title: 'What we take off your plate',
  lede: 'Three modules, run by AI and checked by people.',
};

/* ---------------------------------------------------------------------------
 * Product-UI mocks (decorative, aria-hidden). Illustrative only.
 * ------------------------------------------------------------------------- */

/** Hand-picked "scheduled" days so the calendar reads as a plan, not a pattern. */
const SCHEDULED = new Set([0, 2, 4, 8, 10, 13, 15, 17, 19, 22, 24, 27, 29, 31, 36]);

const MockFrame: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div aria-hidden="true" className="rounded border border-line bg-surface-2 p-4">
    <div className="mb-4 flex items-center justify-between">
      <span className="eyebrow">{label}</span>
      <span className="font-mono text-xs text-subtle">Example</span>
    </div>
    {children}
  </div>
);

const ContentMock: React.FC = () => (
  <MockFrame label="Content calendar">
    <div className="grid grid-cols-7 gap-1.5">
      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
        <span key={i} className="pb-1 text-center font-mono text-xs text-subtle">
          {d}
        </span>
      ))}
      {Array.from({ length: 42 }, (_, i) => (
        <span
          key={i}
          className={`h-7 rounded-sm border ${
            SCHEDULED.has(i) ? 'border-accent/40 bg-accent/50' : 'border-line bg-line/60'
          }`}
        />
      ))}
    </div>
    <p className="mt-4 text-small text-muted">May content calendar · 42 pieces</p>
  </MockFrame>
);

const INBOX_ROWS: { label: string; count: string; strong?: boolean }[] = [
  { label: 'Needs you', count: '4', strong: true },
  { label: 'Handled', count: '27' },
  { label: 'Invoices: 3 reminders queued', count: '3' },
];

const InboxMock: React.FC = () => (
  <MockFrame label="Daily Digest">
    <ul className="divide-y divide-line rounded border border-line bg-surface">
      {INBOX_ROWS.map((r) => (
        <li key={r.label} className="flex items-center justify-between gap-4 px-3 py-3">
          <span className="flex items-center gap-2.5 text-small text-fg">
            <span className={`h-1.5 w-1.5 rounded-full ${r.strong ? 'bg-accent' : 'bg-line-strong'}`} />
            {r.label}
          </span>
          <span
            className={`rounded-full border px-2 py-0.5 font-mono text-xs tabular-nums ${
              r.strong ? 'border-accent/30 bg-accent/10 text-accent-fg' : 'border-line bg-surface-2 text-muted'
            }`}
          >
            {r.count}
          </span>
        </li>
      ))}
    </ul>
  </MockFrame>
);

const DecksMock: React.FC = () => (
  <MockFrame label="Deck outline">
    <div className="grid grid-cols-3 gap-3">
      {['Narrative', 'Proof', 'Next steps'].map((s, i) => (
        <div key={s}>
          <div className="flex aspect-video flex-col justify-between rounded border border-line bg-surface p-2">
            <span className="h-1 w-2/3 rounded-full bg-line-strong" />
            <span className="space-y-1">
              <span className="block h-1 w-full rounded-full bg-line" />
              <span className={`block h-1 w-1/2 rounded-full ${i === 0 ? 'bg-accent/50' : 'bg-line'}`} />
            </span>
          </div>
          <span className="mt-2 block text-xs text-muted">
            {String(i + 1).padStart(2, '0')} · {s}
          </span>
        </div>
      ))}
    </div>
    <p className="mt-4 text-small text-muted">Delivered within 24 hours</p>
  </MockFrame>
);

const MOCKS: Record<string, React.FC> = {
  content: ContentMock,
  'inbox-ar': InboxMock,
  decks: DecksMock,
};

/* ---------------------------------------------------------------------------
 * Module detail (shared by desktop tab panel and mobile cards)
 * ------------------------------------------------------------------------- */

const ModuleDetail: React.FC<{ module: Module; showTitle?: boolean }> = ({ module, showTitle = false }) => {
  const Mock = MOCKS[module.id];
  const Icon = module.icon;
  return (
    <>
      {showTitle && (
        <div className="mb-6 flex items-start gap-3">
          <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-accent-fg" />
          <h3 className="text-h3 text-fg">{module.title}</h3>
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Eyebrow as="p">The problem</Eyebrow>
          <p className="mt-2 text-body text-muted">{module.problem}</p>
        </div>
        <div>
          <Eyebrow as="p">What we do</Eyebrow>
          <p className="mt-2 text-body text-fg">{module.solution}</p>
        </div>
      </div>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="What you get">
        {module.outputs.map((o) => (
          <li key={o}>
            <Badge>{o}</Badge>
          </li>
        ))}
      </ul>
      {Mock && (
        <div className="mt-6">
          <Mock />
        </div>
      )}
    </>
  );
};

/* ---------------------------------------------------------------------------
 * Section
 * ------------------------------------------------------------------------- */

export const Proof: React.FC = () => {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId().replace(/:/g, '');
  const tabId = (i: number) => `module-tab-${uid}-${i}`;
  const panelId = (i: number) => `module-panel-${uid}-${i}`;

  const select = (i: number) => {
    const n = MODULES.length;
    const next = ((i % n) + n) % n;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        e.preventDefault();
        select(i + 1);
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        e.preventDefault();
        select(i - 1);
        break;
      case 'Home':
        e.preventDefault();
        select(0);
        break;
      case 'End':
        e.preventDefault();
        select(MODULES.length - 1);
        break;
    }
  };

  const current = MODULES[active];

  return (
    <Section id="what-we-do" tone="subtle" labelledBy="what-we-do-title">
      <SectionHeader eyebrow={COPY.eyebrow} title={COPY.title} lede={COPY.lede} titleId="what-we-do-title" />

      {/* Desktop: vertical tabs */}
      <div className="mt-16 hidden gap-8 lg:grid lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div role="tablist" aria-orientation="vertical" aria-label="Modules" className="flex flex-col gap-2">
            {MODULES.map((m, i) => {
              const selected = i === active;
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tabId(i)}
                  aria-selected={selected}
                  aria-controls={panelId(i)}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`relative flex w-full items-start gap-4 rounded border p-5 text-left transition-colors duration-fast ease-premium ${
                    selected ? 'border-line-strong bg-surface' : 'border-transparent hover:bg-surface/60'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-0.5 transition-colors duration-fast ${selected ? 'bg-accent' : 'bg-transparent'}`}
                  />
                  <Icon aria-hidden="true" className={`mt-0.5 h-5 w-5 shrink-0 ${selected ? 'text-accent-fg' : 'text-subtle'}`} />
                  <span>
                    <span className="block text-h3 text-[1.125rem] text-fg">{m.title}</span>
                    <span className="mt-1 block text-small text-muted">{m.problem}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={revealDelay(1)}>
          {MODULES.map((m, i) => (
            <div
              key={m.id}
              role="tabpanel"
              id={panelId(i)}
              aria-labelledby={tabId(i)}
              hidden={i !== active}
              tabIndex={0}
            >
              {i === active && (
                <Card>
                  <ModuleDetail module={current} />
                </Card>
              )}
            </div>
          ))}
        </Reveal>
      </div>

      {/* Below lg: stacked cards */}
      <ul className="mt-12 space-y-4 lg:hidden">
        {MODULES.map((m, i) => (
          <Reveal as="li" key={m.id} delay={revealDelay(i)}>
            <Card>
              <ModuleDetail module={m} showTitle />
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
};
