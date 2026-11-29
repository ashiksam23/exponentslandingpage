import React from 'react';
import type { Page } from '../../types';
import { PageHeader } from '../layout/PageHeader';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { CtaLink } from '../ui/CtaLink';
import { Reveal, revealDelay } from '../ui/Reveal';

interface CaseStudiesProps {
  onNavigate?: (page: Page) => void;
}

interface Playbook {
  id: string;
  businessType: string;
  title: string;
  problem: string;
  install: string;
  outcome: string;
}

/**
 * Illustrative scenarios from the ExponentOS playbook. Not client results: no client names,
 * no metrics beyond the product's own (24 hours, 42 pieces, 48 hours).
 */
const PLAYBOOKS: Playbook[] = [
  {
    id: 'client-reporting',
    businessType: 'Agency',
    title: 'Client reporting decks without the late nights',
    problem: 'Account leads rebuild the same monthly report deck by hand.',
    install: 'Notes-to-Deck: raw notes and exports in, an on-brand narrative deck out, checked by a person.',
    outcome: 'Client-ready decks back within 24 hours, so leads spend their time on the client, not the slides.',
  },
  {
    id: 'inbox-triage',
    businessType: 'Professional services firm',
    title: 'An inbox that sorts itself before you open it',
    problem: 'Partners lose the morning to intake emails, scheduling and follow-ups.',
    install: 'Inbox triage and a Daily Digest that separates what needs a partner from what the team can handle.',
    outcome: 'Mornings back for client work, and nothing important buried.',
  },
  {
    id: 'content-engine',
    businessType: 'Consultancy',
    title: 'One talk, a month of thought leadership',
    problem: "The founder's best ideas live in talks and calls that never get published.",
    install:
      'The content engine: one recording becomes a 42-piece, multi-platform calendar, edited by a person and scheduled for approval.',
    outcome: 'A consistent presence without the founder writing posts.',
  },
  {
    id: 'receivables',
    businessType: 'B2B services company',
    title: 'Receivables that get chased on time',
    problem: 'Invoices go overdue because following up is awkward and nobody owns it.',
    install: 'Polite, persistent invoice follow-ups on a schedule you approve, with a weekly A/R summary.',
    outcome: 'Fewer awkward conversations and a clear view of what is outstanding.',
  },
  {
    id: 'investor-updates',
    businessType: 'Founder-led startup',
    title: 'Investor updates that write themselves (almost)',
    problem: 'Monthly investor updates slip because pulling the numbers and the narrative takes a day.',
    install: 'A monthly prompt for your raw notes and metrics, turned into a draft update and deck for your review.',
    outcome: 'On-time updates you only have to approve.',
  },
  {
    id: 'ops-digest',
    businessType: 'Operations-heavy business',
    title: 'One digest instead of ten tools',
    problem: 'Decisions are scattered across email, Slack and spreadsheets.',
    install: 'A daily operations digest compiled from your connected tools, reviewed by your Pod Lead.',
    outcome: 'One place to see what needs you today.',
  },
];

const BLOCKS: { key: keyof Pick<Playbook, 'problem' | 'install' | 'outcome'>; label: string }[] = [
  { key: 'problem', label: 'The problem' },
  { key: 'install', label: 'What we install' },
  { key: 'outcome', label: 'What you get' },
];

export const CaseStudies: React.FC<CaseStudiesProps> = () => (
  <>
    <PageHeader
      breadcrumbs={[{ label: 'Home', to: 'home' }, { label: 'Resources' }, { label: 'Playbooks' }]}
      eyebrow="Playbooks"
      title="What we automate, and how"
      lede="Example workflows from the ExponentOS playbook. Illustrative scenarios, not client results."
    />

    <div className="mx-auto w-full max-w-content px-6 py-16 md:py-24">
      <ul className="grid gap-4 md:grid-cols-2">
        {PLAYBOOKS.map((pb, i) => (
          <Reveal as="li" key={pb.id} delay={revealDelay(i % 2)} className="flex">
            <Card as="article" aria-labelledby={`playbook-${pb.id}`} className="flex w-full flex-col">
              <div>
                <Badge>{pb.businessType}</Badge>
              </div>
              <h2 id={`playbook-${pb.id}`} className="mt-5 text-balance text-h3 text-fg">
                {pb.title}
              </h2>
              <dl className="mt-6 divide-y divide-line border-t border-line">
                {BLOCKS.map((block) => (
                  <div key={block.key} className="grid gap-2 py-4 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-6">
                    <dt className="eyebrow pt-0.5">{block.label}</dt>
                    <dd className={`text-body ${block.key === 'outcome' ? 'text-fg' : 'text-muted'}`}>{pb[block.key]}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-16">
        <Card className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-h3 text-fg">Ready to take admin off your plate?</h2>
            <p className="mt-2 max-w-[56ch] text-body text-muted">
              On a 15-minute call we map which of these fit your business, and which plan covers them.
            </p>
          </div>
          <CtaLink source="playbooks" className="shrink-0" />
        </Card>
      </Reveal>
    </div>
  </>
);
