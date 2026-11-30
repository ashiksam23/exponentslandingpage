import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowUpRight, Check, Clock, FileSpreadsheet, MessageSquare } from 'lucide-react';
import { Badge } from '../ui/Badge';

const EASE = [0.16, 1, 0.3, 1] as const;

type Status = 'done' | 'flag' | 'pending';

interface LogRow {
  time: string;
  text: string;
  status: Status;
}

/**
 * Illustrative agent run log. Generic, made-up data only: no client names, no real figures.
 * The whole visual is aria-hidden (role="img" with a label describes it).
 */
const ROWS: LogRow[] = [
  { time: '09:02', text: 'Read bank-statement PDF (sample client)', status: 'done' },
  { time: '09:02', text: 'Loaded ledger export for the period', status: 'done' },
  { time: '09:03', text: 'Matched entries on date, amount and reference', status: 'done' },
  { time: '09:03', text: '3 exceptions flagged with observations', status: 'flag' },
  { time: '09:04', text: 'Verify script and test suite passed', status: 'done' },
  { time: '09:04', text: 'Workbook recalculated in Excel: totals tie', status: 'done' },
  { time: '09:05', text: 'Sent to reviewer for approval', status: 'pending' },
];

const card: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE, when: 'beforeChildren', staggerChildren: 0.04 } },
};

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 4 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } },
};

const StatusIcon: React.FC<{ status: Status }> = ({ status }) => {
  const cls = 'h-4 w-4 shrink-0';
  if (status === 'flag') return <ArrowUpRight className={`${cls} text-accent-fg`} />;
  if (status === 'pending') return <Clock className={`${cls} text-fg`} />;
  return <Check className={`${cls} text-muted`} />;
};

export const HeroDigest: React.FC = () => (
  <div
    role="img"
    aria-label="Illustration of an agent run log: a bank reconciliation that flags exceptions and waits for a reviewer's approval"
    className="relative lg:pb-28"
  >
    <div aria-hidden="true" className="select-none">
      <motion.div
        variants={card}
        initial="hidden"
        animate="show"
        className="relative overflow-hidden rounded border border-line bg-surface shadow-2xl shadow-black/10 dark:shadow-black/50"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-line-strong" />
            <span className="h-2 w-2 rounded-full bg-line-strong" />
            <span className="h-2 w-2 rounded-full bg-line-strong" />
          </div>
          <span className="text-small font-medium text-fg">Run log</span>
          <Badge className="ml-auto whitespace-nowrap">
            <Clock className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reviewer approval pending</span>
            <span className="sm:hidden">Pending</span>
          </Badge>
        </div>

        {/* Job header */}
        <div className="flex items-start gap-3 px-5 pb-2 pt-5 sm:px-6">
          <FileSpreadsheet className="mt-0.5 h-5 w-5 shrink-0 text-accent-fg" />
          <div className="min-w-0">
            <p className="text-body font-medium text-fg">Bank statement vs ledger</p>
            <p className="mt-1 text-xs text-muted">Monthly reconciliation · sample data</p>
          </div>
        </div>

        {/* Log rows */}
        <motion.ul variants={list} className="px-5 pb-2 pt-2 sm:px-6">
          {ROWS.map((row, i) => (
            <motion.li
              key={`${row.time}-${i}`}
              variants={item}
              className="flex items-center gap-3 border-b border-line/60 py-2.5 last:border-b-0"
            >
              <span className="shrink-0 font-mono text-xs text-subtle">{row.time}</span>
              <StatusIcon status={row.status} />
              <span
                className={`min-w-0 flex-1 truncate text-small ${row.status === 'done' ? 'text-muted' : 'font-medium text-fg'}`}
              >
                {row.text}
              </span>
            </motion.li>
          ))}
        </motion.ul>

        {/* Footer */}
        <motion.div
          variants={item}
          className="mt-2 flex items-center justify-between gap-3 border-t border-line bg-surface-2/50 px-5 py-3 sm:px-6"
        >
          <span className="text-xs text-muted">Illustrative example</span>
          <span className="flex items-center gap-2">
            <span className="inline-flex h-8 items-center rounded border border-line px-3 text-xs font-medium text-fg">
              View log
            </span>
            <span className="inline-flex h-8 items-center rounded bg-fg px-3 text-xs font-medium text-bg">Approve</span>
          </span>
        </motion.div>
      </motion.div>

      {/* Secondary card: a WhatsApp request becoming a job (desktop only) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE, delay: 0.3 }}
        className="absolute -left-10 bottom-0 hidden w-64 rounded border border-line bg-surface p-4 shadow-xl shadow-black/10 dark:shadow-black/50 lg:block"
      >
        <p className="eyebrow flex items-center gap-2">
          <MessageSquare className="h-3.5 w-3.5" />
          WhatsApp desk
        </p>
        <p className="mt-3 rounded bg-surface-2 px-3 py-2 text-xs text-fg">Voice note: “Can you redo the bank rec for last month?”</p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
          <Check className="h-3.5 w-3.5" />
          Acknowledged · job logged · worker started
        </p>
      </motion.div>
    </div>
  </div>
);
