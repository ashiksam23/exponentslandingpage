import React from 'react';
import type { Page } from '../../types';
import { BLOG_IMAGES } from '../../constants';
import {
  ArticleLayout,
  Callout,
  CalloutList,
  CompareTable,
  DefinitionGrid,
  FaqList,
  Steps,
} from '../layout/ArticleLayout';
import { Link } from '../ui/Link';

interface PostProps {
  onNavigate?: (page: Page) => void;
}

const TOC = [
  { id: 'owner-trap', label: 'Why owner-dependent firms stall' },
  { id: 'what-it-is', label: 'What is operational sovereignty?' },
  { id: 'three-pillars', label: 'The three pillars' },
  { id: 'vs-hiring', label: 'Why hiring alone falls short' },
  { id: 'hidden-cost', label: 'The hidden cost of the relay' },
  { id: 'first-steps', label: 'Where to start' },
  { id: 'faq', label: 'Questions' },
  { id: 'conclusion', label: 'Conclusion' },
];

/** Exported: scripts/postbuild.mjs builds FAQPage JSON-LD from it (via entry-server.tsx). Keep {q, a}. */
export const FAQ = [
  {
    q: 'What is an owner-dependent business?',
    a: "An owner-dependent business is one where work, quality or decisions stall when the owner is not involved. In a professional-services firm it usually shows up as the owner relaying requests, checking every output and holding the review standard in their head.",
  },
  {
    q: 'How do I make my firm less dependent on me?',
    a: "Write down the work you relay and the judgement you apply, then move each piece into a system: tested engines for the numbers, agents where the team already works, and an approval point for what still needs a person. Start with the one workflow that waits on you most often.",
  },
  {
    q: 'What if the AI makes mistakes?',
    a: 'That is what the checking layer is for. The numbers come from tested engines rather than a language model, an independent reviewer checks anything going to a client, and a person approves what matters, so a mistake is caught before it leaves the firm.',
  },
  {
    q: 'Does this replace my team?',
    a: 'No. It takes the relay work off the owner and the senior staff, so the team spends more time on client work and less time waiting for answers.',
  },
  {
    q: 'How is client data handled?',
    a: "The systems we install run inside the firm's own drive and channels rather than a new platform, and every output is logged. The specifics of access and where data is processed are agreed with each firm before anything is built.",
  },
];

export const PostSovereignty: React.FC<PostProps> = () => (
  <ArticleLayout
    breadcrumbs={[
      { label: 'Home', to: 'home' },
      { label: 'Blog', to: 'blog' },
      { label: 'Operational sovereignty' },
    ]}
    eyebrow="Firm operations"
    title="Operational sovereignty: how to make your firm less owner-dependent"
    lede="Why owner-dependent professional-services firms stall, why hiring alone doesn't fix it, and how tested engines with human approval take the owner out of the relay without losing control."
    date="Jan 24, 2026"
    dateTime="2026-01-24"
    updated="Nov 29, 2026"
    updatedDateTime="2026-11-29"
    readTime="9 min read"
    image={{
      ...BLOG_IMAGES['operational-sovereignty'],
      alt: 'Red and black infinity symbol made of circuit traces, with a gear in each loop',
    }}
    toc={TOC}
    related={[
      {
        to: 'ind-professional-services',
        title: 'AI for professional-services firms',
        description: 'Agents that work where your team already works, with a person approving what matters.',
      },
      {
        to: 'sol-knowledge',
        title: "Turn your best reviewer's judgement into a skill",
        description: 'Capture the method that lives in one head, and run it on every job.',
      },
    ]}
  >
    <p>
      <strong>
        A firm is owner-dependent when work, quality or decisions stall whenever the owner is not involved. The fix is
        not more effort or one more hire; it is moving the relay work and the review standard out of the owner's head and
        into a system the team can rely on.
      </strong>
    </p>

    <Callout label="Key takeaways">
      <CalloutList
        items={[
          'Operational sovereignty means the firm runs to its standard whether or not the owner is in the loop.',
          'Hiring alone swaps doing the task for managing the person doing it.',
          'It rests on three pillars: tested engines do the numbers, agents work where the team already works, and a person approves what matters.',
          'Start with the one workflow that waits on you most often.',
        ]}
      />
    </Callout>

    <p>
      Picture the owner of a tax, accounting or advisory practice late on a weekday. The team's WhatsApp group has a
      dozen voice notes waiting for an answer, two workings need a check before they go to clients, and the inbox is in
      the hundreds. The firm has good people, yet most of the work still passes through one desk.
    </p>
    <p>
      <strong>The problem isn't effort. It's how the work is set up.</strong>
    </p>

    <h2 id="owner-trap">Why do owner-dependent firms stall?</h2>
    <p>
      Because every request, check and approval routes through one person, and that person's hours are fixed. Most owners
      built their firm on personal execution and high standards. Past a certain size, that strength turns into the
      constraint.
    </p>
    <p>
      When every client query, working and sign-off has to pass through you, you haven't built a firm that runs without
      you. You've built a demanding job where you are both the principal and the relay.
    </p>

    <Callout label="The owner's loop">
      <p>
        The more you check, the more the team waits for you to check. The more they wait, the more you have to check. It
        looks like quality control, but it's a queue.
      </p>
    </Callout>

    <h2 id="what-it-is">What is operational sovereignty?</h2>

    <Callout label="Definition">
      <p>
        <strong>Operational sovereignty</strong> is the point where a firm's work runs to its own standard without the
        owner relaying it. You get there with a system rather than more effort: tested engines do the numbers, agents
        work where the team already works, a person approves what matters, and every output has a log behind it.
      </p>
    </Callout>

    <p>
      This isn't about the owner stepping away from the work. It's about spending the owner's hours on the calls only
      they can make: client relationships, difficult judgements and the direction of the firm.
    </p>

    <h2 id="three-pillars">What are the three pillars?</h2>
    <p>A firm that no longer depends on the owner for every step rests on three things working together.</p>

    <h3>1. Tested engines do the numbers</h3>
    <p>
      Reconciliations, ledger tests, workings and reports are produced by deterministic code that has its own tests, not
      by someone retyping figures or by a language model guessing. AI writes on top of results the engines have already
      proved.
    </p>
    <ul>
      <li>Reconciliations and ledger analysis</li>
      <li>Recurring workings and schedules</li>
      <li>Management reports that tie to the books</li>
    </ul>

    <h3>2. Agents work where the team already works</h3>
    <p>
      The team should not have to learn a new platform. Agents take requests in the channels the firm already uses, such
      as WhatsApp, the inbox and the firm's own drive, run the work and post it back.
    </p>
    <ul>
      <li>Team requests by voice note or message</li>
      <li>Inbox triage and drafts for the principal</li>
      <li>Background jobs that need no message at all</li>
    </ul>

    <h3>3. A person approves what matters</h3>
    <p>
      Speed without checking is a liability. An independent reviewer checks anything going to a client, and the people
      who own the decision approve it. The owner's review standard can itself be written down as a skill, so it applies
      even when the owner is not the one reviewing.{' '}
      <Link to="sol-knowledge">See how expert judgement becomes a reusable skill.</Link>
    </p>
    <ul>
      <li>Independent review before anything reaches a client</li>
      <li>Approval points for tax positions and sign-offs</li>
      <li>A log behind every output</li>
    </ul>

    <h2 id="vs-hiring">Why does hiring alone fall short?</h2>
    <p>
      Because a new hire moves the work without moving the standard. “Just hire someone” is the most common advice to an
      overloaded owner, and it is incomplete. Hiring swaps one kind of work (doing the task) for another (managing and
      checking the person doing it). You still have to:
    </p>
    <ul>
      <li>Explain each task and the standard behind it</li>
      <li>Answer questions and review the work</li>
      <li>Correct the same issues more than once</li>
      <li>Start again when someone leaves</li>
    </ul>

    <CompareTable
      caption="Hiring alone compared with a system for the firm's operations"
      columns={['', 'Hiring alone', 'A system with human approval']}
      rows={[
        ['Who checks the work', 'Usually the owner', 'Tested engines and an independent reviewer, then a person approves'],
        ['Throughput', 'Limited by people hours', "Not capped by one person's hours"],
        ['Consistency', 'Varies with the person', 'The same checks on every job'],
        ['When a reviewer corrects something', 'One person learns', 'The fix becomes a rule for every client'],
        ['When someone leaves', 'Their method leaves with them', 'The method stays written down as a skill'],
      ]}
    />

    <h2 id="hidden-cost">What does the relay really cost?</h2>
    <p>
      More than time. Every request the owner relays costs focus, slows the team and caps how much client work the firm
      can take on.
    </p>

    <DefinitionGrid
      cols={3}
      items={[
        {
          term: 'Focus',
          body: 'Constant interruptions break the concentration that difficult client work needs.',
        },
        {
          term: 'Decision quality',
          body: 'Dozens of small approvals wear down the attention needed for the big ones.',
        },
        {
          term: 'Room to grow',
          body: "A firm can't grow past what one person can check. The owner's hours become the firm's ceiling.",
        },
      ]}
    />

    <h2 id="first-steps">Where should an owner start?</h2>
    <p>With the workflow that waits on you most often. A sensible sequence looks like this.</p>

    <Steps
      items={[
        {
          title: 'Map what routes through you',
          body: 'List the requests, checks and approvals that wait on you. Your WhatsApp groups, inbox and review queue will show the pattern.',
        },
        {
          title: 'Pick one workflow',
          body: 'Choose the one that is most repetitive and most painful to check by hand.',
        },
        {
          title: 'Build the engine and the checks',
          body: 'Put the numbers in tested code, place the agent in the channel the team already uses, and decide where a person approves.',
        },
        {
          title: 'Run it and improve it',
          body: "Every correction becomes a rule, so the standard improves each month without the owner relaying it.",
        },
      ]}
    />

    <p>
      This is the same sequence we follow with clients: a paid Diagnostic maps the workflows, then we build and install
      the system and run it monthly. Read <Link to="how-we-work">how we work</Link>, or see{' '}
      <Link to="ind-professional-services">AI for professional-services firms</Link>.
    </p>

    <h2 id="faq">Frequently asked questions</h2>
    <FaqList items={FAQ} />

    <h2 id="conclusion">Stop being the relay</h2>
    <p>
      A firm can only grow as fast as the work can move without waiting on one person. If you are still the one who
      relays every request and checks every working, the firm's capacity is your capacity.
    </p>
    <p>
      For a step-by-step version, read{' '}
      <Link to="blueprint">the blueprint for systemising a professional-services firm with AI agents</Link>.
    </p>
  </ArticleLayout>
);
