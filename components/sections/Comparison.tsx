import React, { useId, useRef, useState } from 'react';
import { Check, Minus, X } from 'lucide-react';
import { COMPARISON } from '../../constants';
import type { ComparisonKey, ComparisonValue } from '../../types';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

const VALUE_LABEL: Record<ComparisonValue, string> = { yes: 'Yes', partial: 'Partly', no: 'No' };

const ValueIcon: React.FC<{ value: ComparisonValue }> = ({ value }) => {
  const Icon = value === 'yes' ? Check : value === 'partial' ? Minus : X;
  const tone = value === 'yes' ? 'text-accent-fg' : value === 'partial' ? 'text-muted' : 'text-subtle';
  return (
    <span className="inline-flex items-center gap-2">
      <Icon aria-hidden="true" className={`h-5 w-5 ${tone}`} />
      <span className="sr-only">{VALUE_LABEL[value]}</span>
    </span>
  );
};

const US: ComparisonKey = 'exponentOS';
const OTHERS = COMPARISON.columns.filter((c) => c.key !== US);
const usLabel = COMPARISON.columns.find((c) => c.key === US)?.label ?? 'ExponentOS';

/* Desktop: a real table */
const ComparisonTable: React.FC = () => (
  <div className="overflow-hidden rounded border border-line bg-surface">
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">{COMPARISON.title}</caption>
      <thead>
        <tr className="border-b border-line">
          <th scope="col" className="w-[32%] px-6 py-5 text-small font-medium text-muted">
            <span className="sr-only">Feature</span>
          </th>
          {COMPARISON.columns.map((c) => {
            const us = c.key === US;
            return (
              <th
                key={c.key}
                scope="col"
                className={`px-6 py-5 text-small font-semibold ${
                  us ? 'border-t-2 border-t-accent bg-accent/5 text-accent-fg' : 'text-fg'
                }`}
              >
                {c.label}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        <tr className="border-b border-line">
          <th scope="row" className="px-6 py-4 text-small font-medium text-fg">
            Monthly cost
          </th>
          {COMPARISON.columns.map((c) => (
            <td
              key={c.key}
              className={`px-6 py-4 text-small tabular-nums ${c.key === US ? 'bg-accent/5 font-medium text-fg' : 'text-muted'}`}
            >
              {COMPARISON.cost[c.key]}
            </td>
          ))}
        </tr>
        {COMPARISON.rows.map((row, i) => (
          <tr key={row.label} className={i < COMPARISON.rows.length - 1 ? 'border-b border-line' : ''}>
            <th scope="row" className="px-6 py-4 text-small font-medium text-fg">
              {row.label}
            </th>
            {COMPARISON.columns.map((c) => (
              <td key={c.key} className={`px-6 py-4 ${c.key === US ? 'bg-accent/5' : ''}`}>
                <ValueIcon value={row.values[c.key]} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* Mobile: pick one alternative, compare two columns */
const ComparisonMobile: React.FC = () => {
  const [selected, setSelected] = useState<ComparisonKey>(OTHERS[0].key);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId().replace(/:/g, '');
  const groupLabelId = `compare-with-${uid}`;
  const other = OTHERS.find((o) => o.key === selected) ?? OTHERS[0];

  const move = (i: number) => {
    const n = OTHERS.length;
    const next = ((i % n) + n) % n;
    setSelected(OTHERS[next].key);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <p id={groupLabelId} className="eyebrow">
        Compare with
      </p>
      <div
        role="radiogroup"
        aria-labelledby={groupLabelId}
        className="mt-3 grid grid-cols-3 gap-1 rounded border border-line bg-surface p-1"
      >
        {OTHERS.map((o, i) => {
          const checked = o.key === selected;
          return (
            <button
              key={o.key}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={checked}
              tabIndex={checked ? 0 : -1}
              onClick={() => setSelected(o.key)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  move(i + 1);
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  move(i - 1);
                }
              }}
              className={`min-h-[44px] rounded px-2 py-2 text-small font-medium leading-tight transition-colors duration-fast ease-premium ${
                checked ? 'bg-surface-2 text-fg shadow-[inset_0_0_0_1px_rgb(var(--line-strong))]' : 'text-muted hover:text-fg'
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 overflow-hidden rounded border border-line bg-surface">
        <div aria-hidden="true" className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-3 border-b border-line px-4 py-3">
          <span />
          <span className="w-[4.5rem] text-right text-xs font-semibold leading-tight text-accent-fg">{usLabel}</span>
          <span className="w-[4.5rem] text-right text-xs font-semibold leading-tight text-fg">{other.label}</span>
        </div>
        <dl>
          <div className="border-b border-line px-4 py-4">
            <dt className="text-small font-medium text-fg">Monthly cost</dt>
            <dd className="mt-2 grid grid-cols-2 gap-4 text-small tabular-nums">
              <span>
                <span className="block text-xs text-subtle">{usLabel}</span>
                <span className="font-medium text-fg">{COMPARISON.cost[US]}</span>
              </span>
              <span>
                <span className="block text-xs text-subtle">{other.label}</span>
                <span className="text-muted">{COMPARISON.cost[other.key]}</span>
              </span>
            </dd>
          </div>
          {COMPARISON.rows.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-3 px-4 py-4 ${
                i < COMPARISON.rows.length - 1 ? 'border-b border-line' : ''
              }`}
            >
              <dt className="text-small text-fg">{row.label}</dt>
              <dd className="flex w-[4.5rem] justify-end">
                <span className="sr-only">{usLabel}: </span>
                <ValueIcon value={row.values[US]} />
              </dd>
              <dd className="flex w-[4.5rem] justify-end">
                <span className="sr-only">{other.label}: </span>
                <ValueIcon value={row.values[other.key]} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export const Comparison: React.FC = () => (
  <Section id="comparison" tone="subtle" labelledBy="comparison-title">
    <SectionHeader
      eyebrow={COMPARISON.eyebrow}
      title={COMPARISON.title}
      lede={COMPARISON.lede}
      titleId="comparison-title"
    />
    <Reveal className="mt-12 md:mt-16">
      <div className="hidden md:block">
        <ComparisonTable />
      </div>
      <div className="md:hidden">
        <ComparisonMobile />
      </div>
    </Reveal>
  </Section>
);
