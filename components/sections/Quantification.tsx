import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { CALCULATOR, PRICING_TIERS } from '../../constants';
import { Analytics } from '../../utils/analytics';
import { buttonClasses } from '../ui/Button';
import { Card } from '../ui/Card';
import { Link } from '../ui/Link';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Exact-value input. Keeps a draft while typing; commits in-range values live and clamps on blur. */
const NumberInput: React.FC<{
  id: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onCommit: (v: number) => void;
}> = ({ id, value, min, max, step, onCommit }) => {
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);
  const commit = () => {
    const n = Number(draft);
    const next = draft.trim() === '' || !Number.isFinite(n) ? value : clamp(Math.round(n), min, max);
    onCommit(next);
    setDraft(String(next));
  };
  return (
    <input
      id={id}
      type="number"
      inputMode="numeric"
      min={min}
      max={max}
      step={step}
      value={draft}
      onChange={(e) => {
        setDraft(e.target.value);
        const n = Number(e.target.value);
        if (e.target.value !== '' && Number.isFinite(n) && n >= min && n <= max) onCommit(n);
      }}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter') commit();
      }}
      className="h-9 w-24 rounded border border-line-strong bg-surface px-2 text-right text-small tabular-nums text-fg"
    />
  );
};

interface RangeFieldProps {
  id: string;
  label: string;
  value: number;
  range: [number, number, number];
  format: (v: number) => string;
  unit: string;
  onChange: (v: number) => void;
}

const RangeField: React.FC<RangeFieldProps> = ({ id, label, value, range, format, unit, onChange }) => {
  const [min, max, step] = range;
  const numberId = `${id}-number`;
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="text-small font-medium text-fg">
          {label}
        </label>
        <output htmlFor={id} className="text-h3 tabular-nums text-fg" aria-hidden="true">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={`${format(value)} ${unit}`}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-4 h-2 w-full cursor-pointer [accent-color:rgb(var(--accent))]"
      />
      <div className="mt-3 flex items-center justify-between gap-4">
        <span className="font-mono text-xs text-subtle tabular-nums">
          {format(min)} – {format(max)}
        </span>
        <span className="flex items-center gap-2">
          <label htmlFor={numberId} className="sr-only">
            {label} (exact value)
          </label>
          <NumberInput id={numberId} value={value} min={min} max={max} step={step} onCommit={onChange} />
          <span className="text-small text-muted">{unit}</span>
        </span>
      </div>
    </div>
  );
};

export const Quantification: React.FC = () => {
  const [hours, setHours] = useState(CALCULATOR.defaults.hours);
  const [rate, setRate] = useState(CALCULATOR.defaults.rate);
  const id = useId().replace(/:/g, '');

  const monthlyCost = Math.round(hours * rate * CALCULATOR.weeksPerMonth);

  const tiers = useMemo(
    () =>
      PRICING_TIERS.map((t) => ({
        ...t,
        breakEvenHours: Math.ceil(t.price / rate),
        paysBack: t.price < monthlyCost,
      })),
    [rate, monthlyCost],
  );

  // Debounced analytics (skip the initial render).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = window.setTimeout(() => Analytics.track('calculator_change', { hours, rate, monthlyCost }), 800);
    return () => window.clearTimeout(t);
  }, [hours, rate, monthlyCost]);

  return (
    <Section id="calculator" tone="default" labelledBy="calculator-title">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeader
            eyebrow={CALCULATOR.eyebrow}
            title={CALCULATOR.title}
            lede={CALCULATOR.lede}
            titleId="calculator-title"
          />
          <Reveal className="mt-10 space-y-10">
            <RangeField
              id={`${id}-hours`}
              label={CALCULATOR.hoursLabel}
              value={hours}
              range={CALCULATOR.ranges.hours}
              format={(v) => String(v)}
              unit="hrs/week"
              onChange={setHours}
            />
            <RangeField
              id={`${id}-rate`}
              label={CALCULATOR.rateLabel}
              value={rate}
              range={CALCULATOR.ranges.rate}
              format={(v) => usd.format(v)}
              unit="per hour"
              onChange={setRate}
            />
          </Reveal>
        </div>

        <Reveal className="lg:pt-2">
          <Card>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-small text-muted">Your admin time costs about</p>
              <p className="mt-2 flex items-baseline gap-1.5">
                <span className="text-h1 tabular-nums text-fg">{usd.format(monthlyCost)}</span>
                <span className="text-body text-muted">/month</span>
              </p>
            </div>

            <ul className="mt-8 divide-y divide-line border-y border-line" aria-label="Plans compared with your admin cost">
              {tiers.map((t) => (
                <li key={t.id} className="flex items-start justify-between gap-4 py-4">
                  <span className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                      {t.paysBack ? (
                        <Check aria-hidden="true" className="h-5 w-5 text-accent-fg" />
                      ) : (
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-line-strong" />
                      )}
                    </span>
                    <span>
                      <span className="block text-body font-medium text-fg">
                        {t.name}
                        {t.paysBack && <span className="sr-only"> (less than your admin cost)</span>}
                      </span>
                      <span className="block text-small text-muted">
                        pays for itself at ~{t.breakEvenHours} hrs/month back
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 text-body tabular-nums text-fg">
                    ${t.price.toLocaleString('en-US')}
                    <span className="text-muted">/mo</span>
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-xs text-subtle">Estimate based on your inputs. Not a guarantee of results.</p>

            <div className="mt-8">
              <Link to="home" hash="pricing" className={buttonClasses({ variant: 'primary' })}>
                {CALCULATOR.cta}
              </Link>
            </div>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
};
