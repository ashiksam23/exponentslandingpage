import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Page } from '../../types';
import {
  ArticleLayout,
  Callout,
  CalloutList,
  CompareTable,
  DefinitionGrid,
  FaqList,
  Steps,
} from '../layout/ArticleLayout';
import { buttonClasses } from '../ui/Button';
import { Card } from '../ui/Card';
import { CtaLink } from '../ui/CtaLink';
import { Link } from '../ui/Link';

interface BlogPostProps {
  onNavigate?: (page: Page) => void;
}

const TOC = [
  { id: 'paradox', label: 'The revenue–headcount paradox' },
  { id: 'owner-trap', label: 'Why firms stall' },
  { id: 'hitl', label: 'Human-in-the-loop, done properly' },
  { id: 'five-steps', label: 'The five steps' },
  { id: 'layers', label: 'What the system is made of' },
  { id: 'team', label: 'Bringing the team with you' },
  { id: 'metrics', label: 'What to measure' },
  { id: 'faq', label: 'Questions' },
  { id: 'conclusion', label: 'Conclusion' },
];

/** Exported: scripts/postbuild.mjs builds FAQPage JSON-LD from it (via entry-server.tsx). Keep {q, a}. */
export const FAQ = [
  {
    q: 'How do you systemise a professional-services firm with AI?',
    a: 'Map the workflows that route through people, put the numbers into tested engines, place agents in the channels the team already uses, decide where a person approves, then run and improve the system every month. Start with one workflow and expand once it works.',
  },
  {
    q: 'Does AI replace my team?',
    a: 'No. The system takes the relay work and the repetitive checking off the team, and people keep the judgement, the client relationships and the approvals. The people who learn to steer it become more valuable, not less.',
  },
  {
    q: "What's the first step?",
    a: 'Map the workflows that wait on someone: which requests are relayed, which checks are done by hand and where the review standard lives. That map shows which single workflow to build first.',
  },
  {
    q: 'What does it cost?',
    a: 'If you build it yourself, software is the smaller cost; the real investment is the time to map the work and test the engines. With ExponentOS, pricing is scoped after a paid Diagnostic of your workflows.',
  },
  {
    q: 'How long until we see results?',
    a: 'It depends on the workflow. The first workflow goes into use once its engines pass their tests and the people who approve the output are happy with it; the rest of the firm follows one workflow at a time.',
  },
  {
    q: 'Is human review really necessary?',
    a: 'Yes. Language models are fluent but not reliable on numbers or edge cases. Tested engines do the numbers, an independent reviewer checks anything bound for a client, and a person approves what matters.',
  },
  {
    q: 'How is this different from hiring a COO?',
    a: 'A COO adds leadership; a system changes how the work moves. If every request and check still routes through people by hand, a new leader inherits the same bottleneck. Fix the operating model first, then decide what leadership the firm needs.',
  },
];

/** More revenue → more people → more management → smaller margins. */
const ParadoxFlow: React.FC = () => {
  const steps = ['More clients', 'More people', 'More checking', 'Smaller margins'];
  return (
    <div className="mt-8">
      <ol className="grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-4" aria-label="The revenue–headcount paradox">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center justify-between gap-3 bg-surface p-4">
            <span className={`text-small font-medium ${i === steps.length - 1 ? 'text-accent-fg' : 'text-fg'}`}>{step}</span>
            {i < steps.length - 1 && <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-subtle" />}
          </li>
        ))}
      </ol>
    </div>
  );
};

/** n(n−1)/2 communication lines. Plain arithmetic, no outside data. */
const CommunicationLines: React.FC = () => (
  <div className="mt-8 rounded border border-line bg-surface p-6">
    <p className="eyebrow">Communication lines</p>
    <p className="mt-3 font-mono text-h3 text-fg">C = n(n − 1) / 2</p>
    <p className="mt-2 text-small text-muted">C is the number of person-to-person lines; n is team size.</p>
    <dl className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded border border-line bg-line text-center">
      {[
        { n: 5, c: 10 },
        { n: 15, c: 105 },
        { n: 30, c: 435 },
      ].map((row) => (
        <div key={row.n} className="bg-bg p-3">
          <dt className="text-small text-muted">{row.n} people</dt>
          <dd className="mt-1 font-mono text-body font-medium text-fg">{row.c} lines</dd>
        </div>
      ))}
    </dl>
  </div>
);

export const BlogPost: React.FC<BlogPostProps> = () => (
  <ArticleLayout
    breadcrumbs={[{ label: 'Home', to: 'home' }, { label: 'Resources' }, { label: 'Blueprint' }]}
    eyebrow="Guide"
    title="The blueprint: systemise a professional-services firm with AI agents"
    lede="A step-by-step playbook for professional-services firms and SMEs to systemise operations with AI agents, tested engines and human approval."
    date="May 22, 2025"
    dateTime="2025-05-22"
    updated="Nov 29, 2026"
    updatedDateTime="2026-11-29"
    readTime="12 min read"
    toc={TOC}
    related={[
      {
        to: 'cockpit-rule',
        title: 'The Cockpit Rule',
        description: 'A human-in-the-loop framework for deciding what AI should run.',
      },
      {
        to: 'post-sovereignty',
        title: 'Operational sovereignty',
        description: 'How to make your firm less owner-dependent.',
      },
    ]}
  >
    <p>
      <strong>
        To systemise a professional-services firm with AI, map the workflows that route through people, move the numbers
        into tested engines, place agents where the team already works, set the points where a person approves, then run
        and improve the system every month. This guide walks through each step.
      </strong>
    </p>

    <Callout label="Summary">
      <CalloutList
        items={[
          'Many firms stall because checking and relaying work grows faster than client work.',
          'Language models are fluent but not reliable with numbers, so tested engines do the numbers and AI works on top.',
          'Agents belong in the channels the team already uses, not in a new platform.',
          'A person approves what matters, and every output has a log behind it.',
          'Start with one workflow, prove it, then expand.',
        ]}
      />
    </Callout>

    <DefinitionGrid
      items={[
        {
          term: 'This is for you if',
          body: (
            <ul className="space-y-1.5">
              <li>You run an accounting, tax, advisory or other professional-services firm, or an SME</li>
              <li>Growth means hiring, and hiring means more checking</li>
              <li>Requests and reviews route through you or a few seniors</li>
              <li>Quality slips when the senior people step away</li>
            </ul>
          ),
        },
        {
          term: "This isn't for you if",
          body: (
            <ul className="space-y-1.5">
              <li>You want AI to set your strategy (it can't)</li>
              <li>You want results without writing down how the work is done</li>
              <li>You want outputs sent to clients with nobody approving them</li>
            </ul>
          ),
        },
      ]}
    />

    <h2 id="paradox">What is the revenue–headcount paradox?</h2>
    <p>
      It is the pattern where every new client needs more people, and every new person needs more checking, so margins
      shrink as the firm grows. Most professional-services firms run on the same equation:
    </p>

    <ParadoxFlow />

    <p>
      Picture a typical practice of fifteen people. Clients renew and the team grows, yet the principal spends evenings
      answering WhatsApp voice notes, checking workings and chasing missing documents. The firm has expertise, but the
      expertise lives in a few heads, and every request waits for one of them.
    </p>
    <p>
      AI changes the equation, but only if it is installed as a system rather than handed out as a chat window. The rest
      of this guide shows how.
    </p>

    <h2 id="owner-trap">Why do growing firms stall?</h2>
    <p>Because communication grows faster than headcount, and the arithmetic shows why.</p>

    <CommunicationLines />

    <h3>The symptoms</h3>
    <ul>
      <li>
        <strong>Owner dependency:</strong> only the principal can answer certain clients, sign off certain workings or
        make the call on a tax position.
      </li>
      <li>
        <strong>Quality drifts:</strong> when a senior reviewer is busy, the standard slips, because it was never
        written down.
      </li>
      <li>
        <strong>Relay work:</strong> someone reads every request, runs the work, checks it and posts it back.
      </li>
      <li>
        <strong>No time to think:</strong> the senior people's week goes to checking and chasing instead of client work.
      </li>
    </ul>

    <Callout label="Pitfall: hiring into the bottleneck">
      <p>
        Adding a manager or a COO to a firm where every check still routes through people by hand adds another layer
        to the queue. <strong>Fix how the work moves, then decide what leadership the firm needs.</strong>
      </p>
    </Callout>

    <h2 id="hitl">What does human-in-the-loop look like when it's done properly?</h2>
    <p>
      It means the system does the volume and a person approves what matters, with the numbers produced by code that can
      be tested. AI drafting alone is not enough: a language model can write a convincing working with the wrong total.
    </p>

    <Callout label="Definition">
      <p>
        <strong>Human-in-the-loop</strong> is an operating model where tested engines and AI agents produce the work, an
        independent check runs before anything leaves the firm, and a person provides the final judgement and approval.
      </p>
    </Callout>

    <DefinitionGrid
      items={[
        {
          term: 'What the system is good at',
          body: (
            <ul className="space-y-1.5">
              <li>Testing every line, not a sample</li>
              <li>Applying the same checks on every job</li>
              <li>Reading voice notes, PDFs and exports</li>
              <li>First drafts of observations and replies</li>
              <li>Keeping a log of what it did and why</li>
            </ul>
          ),
        },
        {
          term: 'What people are good at',
          body: (
            <ul className="space-y-1.5">
              <li>Professional judgement and context</li>
              <li>Client relationships</li>
              <li>Tax positions and sign-offs</li>
              <li>New or unusual situations</li>
              <li>Deciding what the findings mean</li>
            </ul>
          ),
        },
      ]}
    />

    <h3>Automate, have a person approve, or keep it human?</h3>
    <DefinitionGrid
      cols={3}
      items={[
        { term: 'Automate', body: 'Rule-based work with a testable answer: totals, matches, formatting, cover pages.' },
        {
          term: 'Person approves',
          body: 'Work a client or regulator will see: observations, client emails, reports.',
        },
        { term: 'Keep it human', body: 'Tax positions, difficult conversations and anything without precedent.' },
      ]}
    />
    <p>
      For a task-by-task version of this decision, try <Link to="cockpit-rule">the Cockpit Rule</Link>.
    </p>

    <h2 id="five-steps">What are the five steps?</h2>
    <p>Each step builds on the one before. Do them for one workflow first, then repeat.</p>

    <Steps
      items={[
        {
          title: 'Map the workflows',
          body: 'List the requests, checks and approvals that route through people, and where the review standard lives.',
          points: ['Which work is relayed by hand?', 'Which checks depend on whoever has time?', 'Which one hurts most?'],
        },
        {
          title: 'Build the engines',
          body: 'Put the numbers into deterministic code with its own tests: parsers for each export, totals, matches and threshold tests.',
          points: ['Every figure traceable to its source', 'Tests that fail loudly when something breaks'],
        },
        {
          title: 'Place agents in your channels',
          body: "Agents take requests where the team already works, such as WhatsApp, the inbox and the firm's own drive, and run the engines.",
          points: ['No new platform to learn', 'One acknowledgement and one result per job'],
        },
        {
          title: 'Set the approval points',
          body: 'Decide what an independent reviewer checks and what a person approves before anything reaches a client.',
          points: ['Client-facing output is reviewed', 'Tax positions and sign-offs stay with your people'],
        },
        {
          title: 'Run and improve',
          body: 'Monitor the system, fix what breaks, and turn every reviewer correction into a rule for every client.',
          points: ['The standard improves each month', 'Then add the next workflow'],
        },
      ]}
    />

    <Card className="mt-10">
      <p className="eyebrow">How we work</p>
      <h3 className="mt-3 text-h3 text-fg">Want these steps run for you?</h3>
      <p className="mt-2 max-w-[56ch] text-body text-muted">
        We follow this playbook with every firm: a paid Diagnostic maps your workflows, then we build and install the
        system and run it monthly.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <CtaLink source="blueprint-mid">Book a call</CtaLink>
        <Link to="how-we-work" className={buttonClasses({ variant: 'outline' })}>
          See how we work
        </Link>
      </div>
    </Card>

    <h2 id="layers">What is the system made of?</h2>
    <p>Four layers, each with one job. Keeping them separate is what makes the system testable.</p>

    <Steps
      items={[
        { title: 'Engines', meta: 'Deterministic code', body: 'Do the numbers: parsing, totals, matches and tests.' },
        { title: 'Agents', meta: 'Language models', body: 'Read requests, run the engines and draft text on top of the results.' },
        { title: 'Review', meta: 'Independent checks', body: 'A separate reviewer model and the people who approve.' },
        { title: 'Channels', meta: 'Where the team works', body: 'WhatsApp, the inbox and the firm’s own drive.' },
      ]}
    />
    <p>
      The order matters: engines first, agents on top. A system that lets the language model do the arithmetic will
      eventually produce a convincing wrong answer.
    </p>

    <h2 id="team">How do you bring the team with you?</h2>
    <p>
      By starting with the work everyone dislikes and keeping people in charge of the decisions. Most resistance comes
      from the fear of being replaced, and a system where people approve the output answers that directly.
    </p>
    <ol>
      <li>Start with a visible win: the task the team relays or rechecks most often.</li>
      <li>Keep approvals with the people who own the work.</li>
      <li>Turn their corrections into rules, so they see the system learn from them.</li>
      <li>Write down the best reviewer's method, so juniors get the same standard on every job.</li>
    </ol>
    <p>
      For that last step, see how we <Link to="sol-knowledge">turn expert judgement into a reusable skill</Link>.
    </p>

    <h2 id="metrics">What should you measure?</h2>
    <p>Traditional firms track utilisation. A systemised firm also tracks how much work moves without waiting on someone.</p>

    <DefinitionGrid
      items={[
        {
          term: 'Revenue per employee',
          body: 'Is client work growing faster than headcount?',
        },
        {
          term: 'Requests waiting on a person',
          body: 'How many jobs are queued for the principal or a senior at any time.',
        },
        {
          term: 'Corrections after delivery',
          body: 'How often the team has to fix work after it was delivered. It should fall as corrections become rules.',
        },
        {
          term: 'Checks passed before review',
          body: 'How much of the work arrives at the reviewer already tied out and tested.',
        },
      ]}
    />

    <h2 id="faq">Frequently asked questions</h2>
    <FaqList items={FAQ} />

    <h2 id="conclusion">Conclusion: systemised firms grow without the queue</h2>
    <p>
      The firms that do best will not be the ones with the most staff. They will be the ones where work moves to a
      known standard without waiting on one person, and where every output can be traced.
    </p>

    <Callout label="The checklist">
      <CalloutList
        items={[
          'Map the workflows that route through people',
          'Let tested engines do the numbers; let AI work on top',
          'Put agents where the team already works',
          'Decide what a person approves, and log everything',
          'Turn every correction into a rule',
          'Start with one workflow, prove it, then expand',
        ]}
      />
    </Callout>
  </ArticleLayout>
);
