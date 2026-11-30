import React, { useId, useMemo, useState } from 'react';
import { Hand, Plane, Users } from 'lucide-react';
import type { Page } from '../../types';
import { ArticleLayout, Callout, CalloutList, DefinitionGrid, Steps } from '../layout/ArticleLayout';
import { buttonClasses } from '../ui/Button';
import { Card } from '../ui/Card';
import { CtaLink } from '../ui/CtaLink';
import { Link } from '../ui/Link';
import { Reveal, revealDelay } from '../ui/Reveal';

interface CockpitRuleProps {
  onNavigate?: (page: Page) => void;
}

type TimeUnit = 'minutes' | 'hours';
type SuccessProbability = 'Low' | 'Medium' | 'High';
type DelegationMode = 'Autopilot' | 'Collaboration' | 'Manual';

interface CalcState {
  humanBaselineValue: string;
  humanBaselineUnit: TimeUnit;
  aiProbability: SuccessProbability;
  aiProcessValue: string;
  aiProcessUnit: TimeUnit;
}

interface CalcResult {
  mode: DelegationMode;
  rationale: string;
  ratio: number;
}

/**
 * Every class string here is a complete literal so compiled Tailwind keeps it.
 * Never build these by concatenation.
 */
const MODE_CONFIG: Record<
  DelegationMode,
  {
    Icon: React.ElementType;
    badgeClasses: string;
    label: string;
    tagline: string;
    userRole: string;
    definition: string;
    notWhen: string;
  }
> = {
  Autopilot: {
    Icon: Plane,
    badgeClasses: 'bg-accent-solid text-white border border-transparent',
    label: 'Autopilot',
    tagline: 'The system runs it. A person spot-checks.',
    userRole: 'Reviewer',
    definition:
      'The system handles the task end to end, ideally on tested engines with checks built in. A person reviews the exceptions and spot-checks the output.',
    notWhen: 'The output goes to a client, touches a tax position or needs a delicate relationship call.',
  },
  Collaboration: {
    Icon: Users,
    badgeClasses: 'bg-fg text-bg border border-transparent',
    label: 'Collaboration',
    tagline: 'AI drafts. A person approves.',
    userRole: 'Approver',
    definition:
      'Human-in-the-loop: AI produces the draft, a person edits and approves it, and nothing goes out until they do. The result is better than either would produce alone.',
    notWhen: 'The answer is fully testable by rules and a wrong output is cheap to catch. Then use Autopilot.',
  },
  Manual: {
    Icon: Hand,
    badgeClasses: 'bg-surface-2 text-muted border border-line-strong',
    label: 'Manual',
    tagline: 'A person leads. AI can gather, not decide.',
    userRole: 'Owner',
    definition:
      'Human in the lead: a person does the work and makes the call. The chance of a usable AI output is too low, or a wrong output costs more than the time saved.',
    notWhen: "You're using “manual” to avoid writing down how the work is done. Be honest with yourself about that.",
  },
};

const MODES: DelegationMode[] = ['Autopilot', 'Collaboration', 'Manual'];
const PROBABILITIES: SuccessProbability[] = ['Low', 'Medium', 'High'];

const PROBABILITY_HINTS: Record<SuccessProbability, string> = {
  Low: 'Often misses context',
  Medium: 'Usable with edits',
  High: 'Well-defined task',
};

function toMinutes(value: string, unit: TimeUnit): number {
  const n = parseFloat(value);
  if (isNaN(n) || n <= 0) return 0;
  return unit === 'hours' ? n * 60 : n;
}

function computeResult(state: CalcState): CalcResult | null {
  const humanMinutes = toMinutes(state.humanBaselineValue, state.humanBaselineUnit);
  const aiMinutes = toMinutes(state.aiProcessValue, state.aiProcessUnit);

  if (humanMinutes === 0 || aiMinutes === 0) return null;

  const ratio = humanMinutes / aiMinutes;
  const prob = state.aiProbability;

  let mode: DelegationMode;
  let rationale: string;

  if (ratio >= 4 && prob === 'High') {
    mode = 'Autopilot';
    rationale = `AI gets this done ${ratio.toFixed(1)}x faster than doing it by hand, with a high chance of success. Let the system run it and have a person spot-check the result.`;
  } else if (ratio >= 2 && (prob === 'Medium' || prob === 'High')) {
    mode = 'Collaboration';
    rationale = `AI is ${ratio.toFixed(1)}x faster with a ${prob.toLowerCase()} chance of success. Let AI draft and have a person approve before anything goes out.`;
  } else {
    mode = 'Manual';
    if (prob === 'Low') {
      rationale = 'The chance of a usable AI output is low, so the risk of a bad result outweighs the time saved. Do it yourself.';
    } else {
      rationale = `The AI process time is too close to your own (${ratio.toFixed(1)}x). The overhead isn't worth it.`;
    }
  }

  return { mode, rationale, ratio };
}

const REFERENCE_EXAMPLES: {
  task: string;
  human: string;
  prob: SuccessProbability;
  ai: string;
  mode: DelegationMode;
}[] = [
  { task: 'Restructure a messy spreadsheet', human: '2 hr', prob: 'High', ai: '15 min', mode: 'Autopilot' },
  { task: 'Build a client pitch deck', human: '10 hr', prob: 'Medium', ai: '~4 hr (5 rounds)', mode: 'Collaboration' },
  { task: "Reply to a VP's Slack message", human: '3 min', prob: 'Low', ai: '20–30 min', mode: 'Manual' },
  { task: 'Draft the weekly newsletter', human: '3 hr', prob: 'High', ai: '20 min', mode: 'Autopilot' },
  { task: 'Product strategy memo', human: '8 hr', prob: 'Medium', ai: '2 hr (iterative)', mode: 'Collaboration' },
];

const TOC = [
  { id: 'two-mistakes', label: 'Two expensive mistakes' },
  { id: 'three-modes', label: 'Three operating modes' },
  { id: 'framework', label: 'The cost-benefit framework' },
  { id: 'calculator', label: 'Mode calculator' },
  { id: 'firm-examples', label: 'Examples from firm work' },
  { id: 'examples', label: 'Reference examples' },
  { id: 'rule-of-thumb', label: 'Rule of thumb' },
];

const FIRM_EXAMPLES: { task: string; mode: DelegationMode; why: string }[] = [
  {
    task: 'A bank reconciliation',
    mode: 'Autopilot',
    why: 'A matching engine with its own tests does every match, and the answer can be checked against the statement and the ledger. A person reviews only the unmatched items. Autopilot is safe here because the numbers come from tested code, not from a language model.',
  },
  {
    task: 'A reply to a client email',
    mode: 'Collaboration',
    why: 'AI drafts the reply inside the thread in the sender’s voice, and a person edits and sends it. Nothing goes out automatically, because tone and commitments to a client need a human eye.',
  },
  {
    task: 'A tax position',
    mode: 'Manual',
    why: 'The professional decides. AI and the engines can assemble the workings and the supporting figures, but the judgement and the sign-off stay with the person accountable for it.',
  },
];

const MODE_BADGE_BASE = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium';

const ModeBadge: React.FC<{ mode: DelegationMode; className?: string }> = ({ mode, className = '' }) => (
  <span className={`${MODE_BADGE_BASE} ${MODE_CONFIG[mode].badgeClasses} ${className}`}>{MODE_CONFIG[mode].label}</span>
);

// ── Inputs ────────────────────────────────────────────────────────────────────

const FIELD_CLASSES =
  'h-11 rounded border border-line-strong bg-bg px-3 text-body text-fg transition-colors duration-fast ease-premium placeholder:text-subtle hover:border-fg/40 focus:border-fg focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

interface TimeInputProps {
  label: string;
  hint: string;
  value: string;
  unit: TimeUnit;
  onValueChange: (v: string) => void;
  onUnitChange: (u: TimeUnit) => void;
}

const TimeInput: React.FC<TimeInputProps> = ({ label, hint, value, unit, onValueChange, onUnitChange }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={`${id}-value`} className="block text-small font-medium text-fg">
        {label}
      </label>
      <p id={`${id}-hint`} className="mt-1 text-small text-muted">
        {hint}
      </p>
      <div className="mt-3 flex gap-2">
        <input
          id={`${id}-value`}
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          placeholder="0"
          aria-describedby={`${id}-hint`}
          className={`${FIELD_CLASSES} min-w-0 flex-1 font-mono tabular-nums`}
        />
        <label htmlFor={`${id}-unit`} className="sr-only">
          {label} unit
        </label>
        <select
          id={`${id}-unit`}
          value={unit}
          onChange={(e) => onUnitChange(e.target.value as TimeUnit)}
          className={`${FIELD_CLASSES} w-28 shrink-0 cursor-pointer`}
        >
          <option value="minutes">Minutes</option>
          <option value="hours">Hours</option>
        </select>
      </div>
    </div>
  );
};

const ProbabilityInput: React.FC<{ value: SuccessProbability; onChange: (p: SuccessProbability) => void }> = ({
  value,
  onChange,
}) => {
  const name = useId();
  return (
    <fieldset>
      <legend className="block text-small font-medium text-fg">AI probability of success</legend>
      <p className="mt-1 text-small text-muted">How likely is AI to produce a usable output for this task?</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {PROBABILITIES.map((p) => {
          const checked = value === p;
          return (
            <label
              key={p}
              className={[
                'relative flex cursor-pointer flex-col rounded border px-3 py-2.5 transition-colors duration-fast ease-premium',
                'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                checked ? 'border-fg bg-surface-2' : 'border-line-strong bg-bg hover:border-fg/40',
              ].join(' ')}
            >
              <input
                type="radio"
                name={name}
                value={p}
                checked={checked}
                onChange={() => onChange(p)}
                className="sr-only"
              />
              <span className="text-body font-medium text-fg">{p}</span>
              <span className="mt-0.5 text-small text-muted">{PROBABILITY_HINTS[p]}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
};

// ── Calculator ────────────────────────────────────────────────────────────────

const Calculator: React.FC = () => {
  const [calc, setCalc] = useState<CalcState>({
    humanBaselineValue: '',
    humanBaselineUnit: 'hours',
    aiProbability: 'Medium',
    aiProcessValue: '',
    aiProcessUnit: 'minutes',
  });

  const result = useMemo(() => computeResult(calc), [calc]);
  const cfg = result ? MODE_CONFIG[result.mode] : null;

  return (
    <div className="mt-8 overflow-hidden rounded border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-6 py-4">
        <p className="eyebrow">Mode calculator</p>
        <p className="text-small text-subtle">Fill in all three to get a recommendation</p>
      </div>

      <form className="space-y-8 p-6 md:p-8" onSubmit={(e) => e.preventDefault()} aria-label="Cockpit Rule mode calculator">
        <div className="grid gap-8 sm:grid-cols-2">
          <TimeInput
            label="Human baseline time"
            hint="How long it takes you by hand, without AI."
            value={calc.humanBaselineValue}
            unit={calc.humanBaselineUnit}
            onValueChange={(v) => setCalc((s) => ({ ...s, humanBaselineValue: v }))}
            onUnitChange={(u) => setCalc((s) => ({ ...s, humanBaselineUnit: u }))}
          />
          <TimeInput
            label="AI process time"
            hint="The full loop: prompting, waiting, reviewing, iterating."
            value={calc.aiProcessValue}
            unit={calc.aiProcessUnit}
            onValueChange={(v) => setCalc((s) => ({ ...s, aiProcessValue: v }))}
            onUnitChange={(u) => setCalc((s) => ({ ...s, aiProcessUnit: u }))}
          />
        </div>

        <ProbabilityInput value={calc.aiProbability} onChange={(p) => setCalc((s) => ({ ...s, aiProbability: p }))} />
      </form>

      <div className="border-t border-line bg-bg/40 p-6 md:p-8">
        <Card aria-live="polite" aria-atomic="true" className={result ? 'bg-bg' : 'border-dashed bg-transparent'}>
          {result && cfg ? (
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex shrink-0 items-center gap-4 sm:w-48 sm:flex-col sm:items-start sm:gap-3">
                <cfg.Icon aria-hidden="true" className="h-6 w-6 text-fg" strokeWidth={1.5} />
                <div>
                  <p className="eyebrow">Recommended mode</p>
                  <ModeBadge mode={result.mode} className="mt-2" />
                </div>
              </div>
              <div className="min-w-0 sm:border-l sm:border-line sm:pl-6">
                <p className="text-body text-fg">{result.rationale}</p>
                <p className="mt-3 text-small text-muted">
                  Your role: <strong className="font-medium text-fg">{cfg.userRole}</strong>
                </p>
                <p className="mt-1 text-small text-muted">{cfg.tagline}</p>
              </div>
            </div>
          ) : (
            <p className="text-center text-body text-muted">
              Enter your two time estimates to see the recommended mode.
            </p>
          )}
        </Card>
      </div>
    </div>
  );
};

// ── Page ──────────────────────────────────────────────────────────────────────

export const CockpitRule: React.FC<CockpitRuleProps> = () => (
  <ArticleLayout
    breadcrumbs={[{ label: 'Home', to: 'home' }, { label: 'Resources' }, { label: 'Cockpit Rule' }]}
    eyebrow="Interactive framework"
    title="The Cockpit Rule: a human-in-the-loop framework for deciding what AI should run"
    lede="An interactive framework for deciding which tasks AI should run, which need a person to approve, and which should stay with you."
    date="Feb 22, 2026"
    dateTime="2026-02-22"
    updated="Nov 29, 2026"
    updatedDateTime="2026-11-29"
    readTime="6 min read"
    toc={TOC}
    cta={false}
    related={[
      {
        to: 'blueprint',
        title: 'The blueprint',
        description: 'Systemise a professional-services firm with AI agents, step by step.',
      },
      {
        to: 'post-cos',
        title: 'AI chief of staff vs executive assistant',
        description: 'What each actually does, and where people still matter.',
      },
    ]}
  >
    <Callout label="Summary">
      <CalloutList
        items={[
          'Human-in-the-loop means deciding, task by task, what AI runs, what a person approves and what stays with a person.',
          'The Cockpit Rule defines three modes: Autopilot (a person spot-checks), Collaboration (a person approves) and Manual (a person leads).',
          'Three inputs decide the mode: human baseline time, AI probability of success and AI process time.',
          'Anything that reaches a client or touches a tax position needs a person to approve it.',
          'The best tasks to hand to AI are slow by hand, well within what AI does well, and easy to check.',
        ]}
      />
    </Callout>

    <p>
      <strong>
        The Cockpit Rule is a human-in-the-loop framework: for each task it tells you whether AI should run it with a
        person spot-checking, draft it for a person to approve, or leave it to a person entirely. The answer depends on
        how long the task takes by hand, how likely AI is to get it right and how long the full AI loop takes.
      </strong>
    </p>

    <h2 id="two-mistakes">What are the two expensive mistakes?</h2>
    <p>
      Over-delegating and under-delegating. Most people using AI tools fall into one of these two traps. The first is over-delegation: handing AI tasks that need
      human judgment, missing context or a feel for the relationship. The output reads fluently but is subtly wrong, in
      ways that damage credibility and take time to fix.
    </p>
    <p>
      The second is under-delegation: spending hours on work AI could have handled in minutes. That isn't caution. It's
      waste that looks like diligence.
    </p>

    <blockquote>
      <p>The cost isn't only time. It's trust: your client's, or your own in your judgment.</p>
    </blockquote>

    <DefinitionGrid
      items={[
        {
          term: 'Over-delegation',
          body: "Handing AI a task it can't do well. The output looks polished but is wrong in subtle, costly ways, and the damage often stays invisible until it's too late.",
        },
        {
          term: 'Under-delegation',
          body: "Doing by hand what AI could handle in a fraction of the time. It feels careful, but it's hours spent on low-leverage work AI could have drafted.",
        },
      ]}
    />

    <h2 id="three-modes">What are the three operating modes?</h2>
    <p>
      Inspired by Ethan Mollick's writing on human–AI collaboration. The Cockpit Rule gives every task a clear operating
      mode. Like a pilot choosing between autopilot, manual control and working with the crew, the choice depends on
      conditions, not habit.
    </p>

    <div className="mt-8">
      <ul className="grid gap-4 md:grid-cols-3" aria-label="The three modes">
      {MODES.map((mode, i) => {
        const cfg = MODE_CONFIG[mode];
        return (
          <Reveal as="li" key={mode} delay={revealDelay(i)} className="flex">
            <Card padding={false} className="flex w-full flex-col p-5">
              <cfg.Icon aria-hidden="true" className="h-5 w-5 text-muted" strokeWidth={1.5} />
              <h3 className="mt-4">
                <ModeBadge mode={mode} />
              </h3>
              <p className="mt-3 text-small font-medium text-fg">{cfg.tagline}</p>
              <p className="mt-2 text-small text-muted">{cfg.definition}</p>
              <div aria-hidden="true" className="min-h-5 flex-1" />
              <dl className="space-y-4 border-t border-line pt-4">
                <div>
                  <dt className="eyebrow">Your role</dt>
                  <dd className="mt-1 text-small font-medium text-fg">{cfg.userRole}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Not when</dt>
                  <dd className="mt-1 text-small text-muted">{cfg.notWhen}</dd>
                </div>
              </dl>
            </Card>
          </Reveal>
        );
      })}
      </ul>
    </div>

    <h2 id="framework">The cost-benefit framework</h2>
    <p>
      Three inputs decide the right mode. Measure each one honestly: the framework only works if you're precise about
      the real time and risk involved.
    </p>

    <Steps
      items={[
        {
          title: 'Human baseline time',
          body: 'How long would this take you by hand, without AI? Be specific, in minutes or hours.',
        },
        {
          title: 'AI probability of success',
          body: 'How likely is AI to produce a usable output here? Low means it often misses context or nuance. High means the task is well defined and squarely within what AI does well.',
        },
        {
          title: 'AI process time',
          body: 'The total time spent prompting, waiting, reviewing and iterating. Not just generation time: the full loop.',
        },
      ]}
    />

    <div className="mt-8 overflow-x-auto rounded border border-line bg-surface-2">
      <p className="eyebrow border-b border-line px-5 py-3">Decision logic</p>
      <pre className="px-5 py-4 font-mono text-small leading-7 text-fg">
        {`if AI process time is far below the human baseline
   and the probability of success is high:
  → Autopilot

if AI process time is below the human baseline
   and the probability of success is medium or high:
  → Collaboration

otherwise (AI is not faster, or success is unlikely):
  → Manual`}
      </pre>
    </div>

    <h2 id="calculator">Mode calculator</h2>
    <p>
      Pick a task you did this week. Enter how long it took you, how long the full AI loop would take, and how likely AI
      is to get it right.
    </p>
    <Calculator />

    <h2 id="firm-examples">How does it apply to firm work?</h2>
    <p>
      In an accounting or professional-services firm the stakes of a wrong output are higher, so the approval points
      matter more than the speed. Three common tasks show the three modes.
    </p>

    <ul className="mt-8 grid gap-4" aria-label="Examples from firm work">
      {FIRM_EXAMPLES.map((ex) => (
        <li key={ex.task} className="rounded border border-line bg-surface p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-h3 text-fg">{ex.task}</h3>
            <ModeBadge mode={ex.mode} />
          </div>
          <p className="mt-2 text-small text-muted">{ex.why}</p>
        </li>
      ))}
    </ul>

    <h2 id="examples">Reference examples</h2>
    <p>Typical estimates for common tasks. Your numbers will differ; use the calculator for your own.</p>

    <div className="mt-8 overflow-x-auto rounded border border-line">
      <table className="w-full min-w-[600px] border-collapse text-left text-small">
        <caption className="sr-only">Example tasks with their estimated times and recommended mode</caption>
        <thead className="bg-surface-2/60">
          <tr>
            {['Task', 'Human baseline', 'P(success)', 'AI process time', 'Mode'].map((h) => (
              <th
                key={h}
                scope="col"
                className="border-b border-line px-4 py-3 font-mono text-eyebrow font-medium uppercase text-muted"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-surface">
          {REFERENCE_EXAMPLES.map((ex) => (
            <tr key={ex.task} className="border-b border-line last:border-0">
              <th scope="row" className="px-4 py-3 align-top font-medium text-fg">
                {ex.task}
              </th>
              <td className="px-4 py-3 align-top font-mono tabular-nums text-muted">{ex.human}</td>
              <td className="px-4 py-3 align-top text-muted">{ex.prob}</td>
              <td className="px-4 py-3 align-top font-mono tabular-nums text-muted">{ex.ai}</td>
              <td className="px-4 py-3 align-top">
                <ModeBadge mode={ex.mode} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h2 id="rule-of-thumb">Rule of thumb</h2>
    <p>The best tasks to delegate to AI share three properties:</p>
    <ul>
      <li>
        <strong>Slow to do by hand.</strong> They cost you real time.
      </li>
      <li>
        <strong>Within what AI does well.</strong> The kind of task AI has seen many times.
      </li>
      <li>
        <strong>Easy to check.</strong> You can tell quickly whether the output is right.
      </li>
    </ul>

    <Card className="mt-16">
      <p className="eyebrow">ExponentOS</p>
      <h2 className="!mb-0 !mt-3 !text-h3 text-fg">Want this installed in your firm?</h2>
      <p className="mt-2 max-w-[56ch] text-body text-muted">
        Book a call; we start with a paid Diagnostic that maps your workflows and sets the approval points, then we
        build, install and run the agents.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <CtaLink source="cockpit-rule-end">Book a call</CtaLink>
        <Link to="how-we-work" className={buttonClasses({ variant: 'outline' })}>
          See how we work
        </Link>
      </div>
    </Card>
  </ArticleLayout>
);
