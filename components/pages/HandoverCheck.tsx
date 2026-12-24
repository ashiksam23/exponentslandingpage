import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Copy, Printer, RotateCcw } from 'lucide-react';
import checkJson from '../../content/handover-check.json';
import type { HandoverCheckContent, RiskPriority, RiskQuestion } from '../../types';
import { breadcrumbsFor } from '../../lib/seo';
import { PAGE_TO_PATH, prefersReducedMotion } from '../../lib/router';
import { Analytics } from '../../utils/analytics';
import { PageHeader } from '../layout/PageHeader';
import { FaqList } from '../templates/blocks/FaqList';
import { UpdatedDate } from '../templates/blocks/UpdatedDate';
import { Button } from '../ui/Button';
import { CtaLink } from '../ui/CtaLink';
import { Eyebrow } from '../ui/Eyebrow';
import { Link } from '../ui/Link';

/**
 * /handover-risk-check: ten questions, then a list of gaps with what to fix first. Copy: content/handover-check.json.
 *
 * Answers never leave the browser. The inputs are deliberately not inside a <form>: before the script runs (or
 * without it) a form would submit the answers in the URL. The radios are uncontrolled and styled with :has(:checked),
 * so an answer given before hydration is kept; read() picks it up.
 */

/** Validated in content/index.ts during the build. */
const CHECK = checkJson as HandoverCheckContent;
const TIMING = 'timing';
const STEPS = [TIMING, ...CHECK.questions.map((q) => q.id)];

type Answer = 'yes' | 'no' | 'unsure';
type Answers = Record<string, string>;

const OPTIONS: { id: Answer; label: string }[] = [
  { id: 'yes', label: 'Yes' },
  { id: 'no', label: 'No' },
  { id: 'unsure', label: 'Not sure' },
];

interface Gap {
  id: string;
  name: string;
  risk: string;
  fix: string;
  priority: RiskPriority;
  unsure: boolean;
}

function toGap(q: RiskQuestion, answers: Answers): Gap {
  const gone = answers[TIMING] === 'gone' ? q.gone : undefined;
  return {
    id: q.id,
    name: q.name,
    risk: q.risk,
    fix: gone?.fix ?? q.fix,
    priority: gone?.priority ?? q.priority,
    unsure: answers[q.id] === 'unsure',
  };
}

const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`;

function verdict(first: Gap[], next: Gap[]): string {
  const total = first.length + next.length;
  if (total === 0) return 'Everything on the list is covered.';
  if (first.length === 0) return `${plural(total, 'gap')}, none of them urgent.`;
  if (next.length === 0) return `${plural(total, 'gap')} to fix first.`;
  return `${plural(total, 'gap')}, ${first.length} to fix first.`;
}

/** The result as plain text, for the clipboard. */
function asText(first: Gap[], next: Gap[], covered: RiskQuestion[]): string {
  const block = (title: string, gaps: Gap[]) =>
    gaps.length
      ? [title, ...gaps.map((g, i) => `${i + 1}. ${g.name}${g.unsure ? ' (not sure)' : ''}\n   Risk: ${g.risk}\n   Do this: ${g.fix}`), '']
      : [];
  return [
    `Handover risk check: ${verdict(first, next)}`,
    '',
    ...block('FIX FIRST', first),
    ...block('FIX NEXT', next),
    ...(covered.length ? [`Covered: ${covered.map((q) => q.name).join(', ')}`, ''] : []),
    'https://www.exponentos.com/handover-risk-check',
  ].join('\n');
}

/* ------------------------------------------------------------------ inputs */

const optionClass =
  'relative flex min-h-[44px] cursor-pointer items-center justify-center rounded border border-line-strong bg-bg px-3 py-2 text-center text-body text-fg transition-colors duration-fast ease-premium hover:border-fg/40 has-[:checked]:border-fg has-[:checked]:bg-fg has-[:checked]:font-medium has-[:checked]:text-bg has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent';

const Question: React.FC<{
  name: string;
  legend: string;
  number?: number;
  options: { id: string; label: string }[];
  columns: 2 | 3;
  missing: boolean;
}> = ({ name, legend, number, options, columns, missing }) => {
  const errorId = `${useId()}-error`;
  return (
    <fieldset className="py-6 md:py-7" aria-describedby={missing ? errorId : undefined}>
      <legend className="float-left w-full text-body font-medium text-fg md:text-body-lg">
        {number !== undefined && (
          <span className="mr-3 font-mono text-small text-subtle">{String(number).padStart(2, '0')}</span>
        )}
        {legend}
      </legend>
      <div className={`clear-both grid gap-2 pt-4 sm:max-w-md ${columns === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {options.map((o) => (
          <label key={o.id} className={optionClass}>
            {/* Covers the label (not sr-only) so the browser scrolls and points to the right place. */}
            <input type="radio" name={name} value={o.id} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
            {o.label}
          </label>
        ))}
      </div>
      {missing && (
        <p id={errorId} className="mt-3 text-small font-medium text-accent-fg">
          Choose an answer.
        </p>
      )}
    </fieldset>
  );
};

/* ------------------------------------------------------------------ result */

const GapList: React.FC<{ title: string; accent?: boolean; gaps: Gap[] }> = ({ title, accent, gaps }) => {
  if (gaps.length === 0) return null;
  return (
    <section className="mt-10">
      <h3 className="border-b border-line-strong pb-3">
        <Eyebrow accent={accent}>{title}</Eyebrow>
      </h3>
      <ol className="divide-y divide-line border-b border-line">
        {gaps.map((g) => (
          <li key={g.id} className="break-inside-avoid py-6">
            <h4 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-h3 text-fg">
              {g.name}
              {g.unsure && <span className="text-small font-normal tracking-normal text-subtle">You were not sure</span>}
            </h4>
            <p className="mt-2 max-w-prose text-body text-muted">{g.risk}</p>
            <p className="mt-3 max-w-prose text-body text-fg">
              <span className="font-semibold">Do this: </span>
              {g.fix}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};

const Result: React.FC<{ answers: Answers; headingRef: React.RefObject<HTMLHeadingElement>; onReset: () => void }> = ({
  answers,
  headingRef,
  onReset,
}) => {
  const [copied, setCopied] = useState<'ok' | 'failed' | null>(null);
  const gaps = CHECK.questions.filter((q) => answers[q.id] !== 'yes').map((q) => toGap(q, answers));
  const covered = CHECK.questions.filter((q) => answers[q.id] === 'yes');
  const first = gaps.filter((g) => g.priority === 'first');
  const next = gaps.filter((g) => g.priority === 'next');
  const cta = gaps.length ? CHECK.cta : CHECK.ctaClear;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asText(first, next, covered));
      setCopied('ok');
    } catch {
      setCopied('failed');
    }
  };

  return (
    <section aria-labelledby="result-title" className="mt-16 border-t border-line-strong pt-10 print:mt-0 print:border-t-0 print:pt-0">
      <Eyebrow>Your result</Eyebrow>
      <h2 id="result-title" ref={headingRef} tabIndex={-1} className="mt-4 scroll-mt-10 text-balance text-h2 text-fg outline-none">
        {verdict(first, next)}
      </h2>
      <p className="mt-4 text-body-lg text-muted">
        {covered.length} of {CHECK.questions.length} covered
        {gaps.length > 0 && covered.length > 0 && `: ${covered.map((q) => q.name.toLowerCase()).join(', ')}`}.
      </p>

      <GapList title="Fix first" accent gaps={first} />
      <GapList title={first.length ? 'Fix next' : 'Worth fixing'} gaps={next} />

      <div className="mt-6 flex flex-wrap items-center gap-2 print:hidden">
        {gaps.length > 0 && (
          <Button variant="outline" size="sm" onClick={copy}>
            <Copy aria-hidden="true" className="h-4 w-4" />
            Copy the list
          </Button>
        )}
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Printer aria-hidden="true" className="h-4 w-4" />
          Print or save as PDF
        </Button>
        <Button variant="ghost" size="sm" onClick={onReset}>
          <RotateCcw aria-hidden="true" className="h-4 w-4" />
          Start again
        </Button>
        <p role="status" className="text-small text-muted">
          {copied === 'ok' && 'Copied.'}
          {copied === 'failed' && 'Your browser blocked copying. Use print, or select the text.'}
        </p>
      </div>

      <div className="mt-10 break-inside-avoid rounded border border-line-strong bg-surface p-6 md:p-8">
        <h3 className="text-h3 text-fg">{cta.title}</h3>
        <p className="mt-2 max-w-[56ch] text-body text-muted">{cta.body}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <CtaLink source="risk-check-result" size="lg">
            Book a 20-minute call
          </CtaLink>
          <Link
            to="art-quickbase-handover-checklist"
            className="group inline-flex h-12 items-center gap-1.5 px-2 text-[15px] font-medium text-fg underline-offset-4 hover:underline"
          >
            Read the full checklist
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-fast ease-premium group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ page */

const RiskCheck: React.FC = () => {
  const inputsRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [asked, setAsked] = useState(false); // pressed the button at least once
  const [focusResult, setFocusResult] = useState(0);

  const inputs = () => Array.from(inputsRef.current?.querySelectorAll<HTMLInputElement>('input[type="radio"]') ?? []);
  const read = (): Answers => Object.fromEntries(inputs().filter((i) => i.checked).map((i) => [i.name, i.value]));

  // Answers given before the script ran, or restored by the browser's back button.
  useEffect(() => setAnswers(read()), []);

  const missing = STEPS.filter((s) => !answers[s]);
  const done = asked && missing.length === 0;

  useEffect(() => {
    if (!focusResult || !headingRef.current) return;
    headingRef.current.focus({ preventScroll: true });
    headingRef.current.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }, [focusResult]);

  const show = () => {
    const now = read();
    setAnswers(now);
    if (!asked) setAsked(true);
    const firstMissing = STEPS.find((s) => !now[s]);
    if (firstMissing) {
      const input = inputs().find((i) => i.name === firstMissing);
      input?.focus({ preventScroll: true });
      input?.closest('fieldset')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
      return;
    }
    if (!done) Analytics.track('risk_check_done'); // the event only: never the answers
    setFocusResult((n) => n + 1);
  };

  const reset = () => {
    const all = inputs();
    all.forEach((i) => (i.checked = false));
    setAnswers({});
    setAsked(false);
    all[0]?.focus({ preventScroll: true });
    inputsRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div id="risk-check">
      <div className={done ? 'print:hidden' : undefined}>
        <div ref={inputsRef} onChange={() => setAnswers(read())} className="scroll-mt-24 divide-y divide-line border-y border-line">
          <Question
            name={TIMING}
            legend={CHECK.timing.question}
            options={CHECK.timing.options}
            columns={2}
            missing={asked && !answers[TIMING]}
          />
          {CHECK.questions.map((q, i) => (
            <Question
              key={q.id}
              name={q.id}
              number={i + 1}
              legend={q.question}
              options={OPTIONS}
              columns={3}
              missing={asked && !answers[q.id]}
            />
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <Button size="lg" variant="secondary" onClick={show}>
            Show my risk list
          </Button>
          <p role="status" className="text-small text-muted">
            {asked && missing.length > 0
              ? `${plural(missing.length, 'question')} still to answer.`
              : `${STEPS.length - missing.length} of ${STEPS.length} answered`}
          </p>
        </div>
        <noscript>
          <p className="mt-4 text-small text-muted">
            The list needs JavaScript. You can read the same points in{' '}
            <a href={PAGE_TO_PATH['art-quickbase-handover-checklist']} className="font-medium text-fg underline underline-offset-4">
              the handover checklist
            </a>
            .
          </p>
        </noscript>
      </div>

      {done && <Result answers={answers} headingRef={headingRef} onReset={reset} />}
    </div>
  );
};

export const HandoverCheck: React.FC = () => (
  <>
    <PageHeader
      breadcrumbs={breadcrumbsFor('handover-check')}
      eyebrow={CHECK.eyebrow}
      title={CHECK.h1}
      definition={CHECK.definition}
      meta={<UpdatedDate date={CHECK.updated} />}
    />
    <div className="mx-auto w-full max-w-narrow space-y-20 px-6 py-12 md:py-20">
      <RiskCheck />
      <FaqList items={CHECK.faq} title="Questions about the check" />
    </div>
  </>
);

export default HandoverCheck;
