import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowUpRight, Check, FileText, ShieldCheck } from 'lucide-react';
import { Badge } from '../ui/Badge';

const EASE = [0.16, 1, 0.3, 1] as const;

type Status = 'needs' | 'handled' | 'review';

interface DigestRow {
  text: string;
  meta: string;
}

interface DigestGroup {
  label: string;
  status: Status;
  rows: DigestRow[];
}

/** Generic, illustrative items only. No real customer names. */
const GROUPS: DigestGroup[] = [
  {
    label: 'Needs you',
    status: 'needs',
    rows: [
      { text: 'Approve: Q3 investor update draft', meta: 'Today' },
      { text: 'Decide: two proposals for Thursday’s offsite venue', meta: 'By Wed' },
    ],
  },
  {
    label: 'Handled',
    status: 'handled',
    rows: [
      { text: 'Rescheduled Thursday 2pm to resolve a conflict', meta: '6:58am' },
      { text: 'Sent reminders on 3 invoices past 14 days', meta: '7:10am' },
      { text: 'Drafted replies to 4 partner emails', meta: '7:32am' },
    ],
  },
  {
    label: 'Ready for review',
    status: 'review',
    rows: [{ text: 'Deck: client kickoff, 12 slides', meta: 'Deck' }],
  },
];

/** Headline count for each group, e.g. Handled (5): counts the work items, not rows. */
const COUNTS: Record<Status, number> = { needs: 2, handled: 5, review: 1 };

/** Squares in the content calendar that are filled (illustrative pattern). */
const FILLED = new Set([0, 2, 3, 5, 8, 9, 11, 13, 15, 16, 18, 20]);

const card: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE, when: 'beforeChildren', staggerChildren: 0.04 } },
};

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 4 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } },
};

const StatusIcon: React.FC<{ status: Status }> = ({ status }) => {
  const cls = 'h-4 w-4 shrink-0';
  if (status === 'needs') return <ArrowUpRight className={`${cls} text-accent-fg`} />;
  if (status === 'handled') return <Check className={`${cls} text-muted`} />;
  return <FileText className={`${cls} text-muted`} />;
};

export const HeroDigest: React.FC = () => (
  <div role="img" aria-label="Illustration of an ExponentOS Daily Digest" className="relative lg:pb-32">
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
          <span className="text-small font-medium text-fg">Daily Digest</span>
          <Badge className="ml-auto whitespace-nowrap">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Verified by your Pod Lead</span>
            <span className="sm:hidden">Verified</span>
          </Badge>
        </div>

        {/* Greeting */}
        <div className="px-5 pb-2 pt-5 sm:px-6">
          <p className="text-body font-medium text-fg">Good morning. Here is your day.</p>
          <p className="mt-1 text-xs text-muted">Prepared 7:45am · Reviewed by a human</p>
        </div>

        {/* Groups */}
        <motion.div variants={list} className="px-5 pb-2 sm:px-6">
          {GROUPS.map((group) => (
            <div key={group.label} className="mt-4 first:mt-3">
              <motion.div variants={item} className="flex items-center justify-between border-b border-line pb-2">
                <span className="eyebrow">
                  {group.label} ({COUNTS[group.status]})
                </span>
                {COUNTS[group.status] > group.rows.length && (
                  <span className="text-xs text-muted">+{COUNTS[group.status] - group.rows.length} more</span>
                )}
              </motion.div>
              <ul>
                {group.rows.map((row) => (
                  <motion.li
                    key={row.text}
                    variants={item}
                    className="flex items-center gap-3 border-b border-line/60 py-2.5 last:border-b-0"
                  >
                    <StatusIcon status={group.status} />
                    <span className="min-w-0 flex-1 truncate text-small text-fg">{row.text}</span>
                    <span className="shrink-0 font-mono text-xs text-muted">{row.meta}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.div
          variants={item}
          className="mt-2 flex items-center justify-end gap-3 border-t border-line bg-surface-2/50 px-5 py-3 sm:px-6"
        >
          <span className="text-xs text-muted">Illustrative example</span>
          <span className="inline-flex h-8 items-center rounded bg-fg px-3 text-xs font-medium text-bg">Approve all</span>
        </motion.div>
      </motion.div>

      {/* Secondary card: content calendar (desktop only) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE, delay: 0.3 }}
        className="absolute -left-10 bottom-0 hidden w-60 rounded border border-line bg-surface p-4 shadow-xl shadow-black/10 dark:shadow-black/50 lg:block"
      >
        <p className="eyebrow">Content calendar</p>
        <p className="mt-2 text-small font-medium text-fg">42 pieces scheduled</p>
        <div className="mt-3 grid grid-cols-7 gap-1">
          {Array.from({ length: 21 }, (_, i) => (
            <span
              key={i}
              className={`aspect-square rounded-sm ${FILLED.has(i) ? 'bg-accent/60' : 'bg-surface-2 ring-1 ring-inset ring-line'}`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);
