import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Clock } from 'lucide-react';
import { SEAT_WALKTHROUGH, SITE_CONFIG } from '../../constants';
import { Badge } from '../ui/Badge';
import { Link } from '../ui/Link';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

const EASE = [0.16, 1, 0.3, 1] as const;

type Status = 'done' | 'flag' | 'pending';

/**
 * Illustrative run log for one change request in the operations seat. Generic, made-up data only:
 * no client names, no real figures. The visual is aria-hidden (role="img" with a label describes it).
 */
const ROWS: { time: string; text: string; status: Status }[] = [
  { time: '09:02', text: 'Email: "Add a cost-centre field to the invoice form"', status: 'done' },
  { time: '09:04', text: 'Checked the app map: 3 reports and 1 automation use this form', status: 'done' },
  { time: '09:07', text: "Plan written and checked against the expert's review list", status: 'done' },
  { time: '09:15', text: 'Tested on a verified copy of live: all checks pass', status: 'done' },
  { time: '09:16', text: '1 report would change its totals: flagged for you', status: 'flag' },
  { time: '09:17', text: 'Before-state saved, undo file written', status: 'done' },
  { time: '09:18', text: 'Waiting at Save for your approver', status: 'pending' },
];

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 4 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } },
};

const StatusIcon: React.FC<{ status: Status }> = ({ status }) => {
  const cls = 'mt-0.5 h-4 w-4 shrink-0';
  if (status === 'flag') return <ArrowUpRight className={`${cls} text-accent-fg`} />;
  if (status === 'pending') return <Clock className={`${cls} text-fg`} />;
  return <Check className={`${cls} text-muted`} />;
};

const SeatLog: React.FC = () => (
  <div
    role="img"
    aria-label="Illustration of an operations-seat run log: a change request is mapped, checked, tested on a copy, flagged and left waiting for a person to approve"
  >
    <div aria-hidden="true" className="select-none rounded border border-line-strong bg-surface">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="text-small font-medium text-fg">Run log</span>
        <Badge className="ml-auto whitespace-nowrap">
          <Clock className="h-3.5 w-3.5" />
          Approval pending
        </Badge>
      </div>
      <motion.ul
        variants={list}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        className="px-4 py-2 sm:px-5"
      >
        {ROWS.map((row, i) => (
          <motion.li key={i} data-reveal="" variants={item} className="flex items-start gap-3 border-b border-line/60 py-2.5 last:border-b-0">
            <span className="mt-0.5 shrink-0 font-mono text-xs text-subtle">{row.time}</span>
            <StatusIcon status={row.status} />
            <span className={`min-w-0 flex-1 text-small ${row.status === 'done' ? 'text-muted' : 'font-medium text-fg'}`}>
              {row.text}
            </span>
          </motion.li>
        ))}
      </motion.ul>
      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-5">
        <span className="text-xs text-subtle">Illustrative example</span>
        <span className="flex items-center gap-2">
          <span className="inline-flex h-8 items-center rounded border border-line px-3 text-xs font-medium text-fg">Undo note</span>
          <span className="inline-flex h-8 items-center rounded bg-fg px-3 text-xs font-medium text-bg">Save</span>
        </span>
      </div>
    </div>
  </div>
);

/**
 * Home #how-it-works (aliases #problem, #industries kept for old links). The run log sticks on desktop
 * (CSS only); the four steps are numbered margin notes. `SITE_CONFIG.how` is used word for word here.
 */
export const SeatWalkthrough: React.FC = () => (
  <Section id="how-it-works" tone="subtle" labelledBy="how-title">
    <span id="problem" aria-hidden="true" className="block scroll-mt-24" />
    <SectionHeader eyebrow={SEAT_WALKTHROUGH.eyebrow} title={SEAT_WALKTHROUGH.title} lede={SEAT_WALKTHROUGH.lede} titleId="how-title" />
    <p className="mt-4 max-w-[60ch] text-body text-muted">{SITE_CONFIG.how}</p>

    <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-24">
          <SeatLog />
        </div>
      </div>
      <ol className="divide-y divide-line border-y border-line lg:col-span-7">
        {SEAT_WALKTHROUGH.steps.map((s) => (
          <li key={s.n} className="grid grid-cols-[3rem_1fr] gap-4 py-6 md:py-8">
            <span className="font-mono text-small text-subtle">{s.n}</span>
            <div>
              <h3 className="text-h3 text-fg">{s.title}</h3>
              <p className="mt-2 text-body text-muted">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>

    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-body-lg text-fg">{SEAT_WALKTHROUGH.outcome}</p>
      <Link
        to="sol-ops-seat"
        className="group inline-flex items-center gap-1.5 text-body font-medium text-fg underline-offset-4 hover:underline"
      >
        {SEAT_WALKTHROUGH.linkLabel}
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-fast ease-premium group-hover:translate-x-0.5" />
      </Link>
    </div>
  </Section>
);
