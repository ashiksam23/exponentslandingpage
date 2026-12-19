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
  { id: 'short-answer', label: 'The short answer' },
  { id: 'assistant-model', label: 'Where the assistant model strains' },
  { id: 'what-it-is', label: 'What is an AI chief of staff?' },
  { id: 'what-it-does', label: 'What it does each night' },
  { id: 'comparison', label: 'AI chief of staff vs executive assistant' },
  { id: 'together', label: 'Why the two work best together' },
  { id: 'managed-vs-app', label: 'Managed system or self-serve app?' },
  { id: 'faq', label: 'Questions' },
];

/** Exported: scripts/postbuild.mjs builds FAQPage JSON-LD from it (via entry-server.tsx). Keep {q, a}. */
export const FAQ = [
  {
    q: 'What is an AI chief of staff?',
    a: "An AI chief of staff is an AI system that handles the routine layer of an executive's inbox and calendar: triaging mail, drafting replies in the executive's voice and flagging calendar changes. A well-built one never sends anything on its own; the executive or their EA approves what goes out.",
  },
  {
    q: 'Will an AI chief of staff replace my executive assistant?',
    a: 'It should not. It takes the repetitive first pass (sorting, first drafts, watching for changes) off the EA, who keeps the judgement, the relationships and the final say on what goes out.',
  },
  {
    q: 'Can AI draft emails in my voice?',
    a: 'Yes, if it learns from what you actually send. In the system we run, drafts are saved inside each thread and a weekly job compares them with your sent replies, rewrites the voice rules from those pairs and drops rules the evidence no longer supports.',
  },
  {
    q: 'Does an AI chief of staff send emails automatically?',
    a: 'Ours never does. Every reply waits as a draft in your mailbox until you or your EA send it, and a guardrail blocks permanent mailbox deletes.',
  },
  {
    q: 'How is it priced?',
    a: 'It is set in a written proposal after a free first check, because the work depends on the mailboxes, calendars and watchers involved. Book a call to talk it through.',
  },
];

export const PostCoS: React.FC<PostProps> = () => (
  <ArticleLayout
    breadcrumbs={[
      { label: 'Home', to: 'home' },
      { label: 'Blog', to: 'blog' },
      { label: 'AI chief of staff vs executive assistant' },
    ]}
    eyebrow="Executive office"
    title="AI chief of staff vs executive assistant: what each actually does"
    lede="Where an AI system earns its place in an executive's inbox and calendar, where a person still matters, and how a managed system differs from a self-serve app."
    date="Jan 24, 2026"
    dateTime="2026-01-24"
    updated="Nov 29, 2026"
    updatedDateTime="2026-11-29"
    readTime="8 min read"
    image={{
      ...BLOG_IMAGES['ai-chief-of-staff'],
      alt: 'Profile of a human head drawn as glowing red circuit lines on a dark background',
      position: 'center 35%',
    }}
    toc={TOC}
    related={[
      {
        to: 'sol-cos',
        title: 'AI chief of staff for executives',
        description: 'Inbox triage and drafts in your voice, installed and run for you. Nothing is sent without you.',
      },
      {
        to: 'cockpit-rule',
        title: 'The Cockpit Rule',
        description: 'A human-in-the-loop framework for deciding what AI should run and what a person approves.',
      },
    ]}
  >
    <h2 id="short-answer">The short answer</h2>
    <p>
      <strong>
        An AI chief of staff handles the volume of an executive's inbox and calendar: it triages mail, drafts replies in
        the executive's voice and flags meetings that moved. An executive assistant handles the judgement: relationships,
        discretion, priorities and the final say on what goes out.
      </strong>{' '}
      The useful question is not which one to choose but which work each should own.
    </p>

    <Callout label="Key takeaways">
      <CalloutList
        items={[
          'An AI chief of staff is best at the repetitive first pass: sorting, first drafts and watching for changes.',
          'An executive assistant is best at judgement, relationships and anything new or sensitive.',
          'A well-built system never sends on its own. A person approves what goes out.',
          'A managed system learns from what you actually send; a self-serve app leaves the tuning to you.',
        ]}
      />
    </Callout>

    <h2 id="assistant-model">Where the assistant model strains</h2>
    <p>
      The problem is rarely the assistant's talent. It is the volume. A senior executive can receive hundreds of
      messages a week, of which a handful really matter, and calendar changes arrive as invitations nobody has time to
      read.
    </p>

    <DefinitionGrid
      items={[
        {
          term: 'The volume problem',
          body: 'Every message has to be read before anyone knows whether it matters. The few that do are buried among the hundreds that do not, and replies go out late or not at all.',
        },
        {
          term: 'The context problem',
          body: 'A good reply depends on history: what was agreed last time, how the executive usually answers this person, what changed since. Rebuilding that context for every thread is slow.',
        },
      ]}
    />

    <p>
      Neither problem is solved by working harder. Both are well suited to a system that reads everything, every
      night, and hands a person a short list and a set of drafts.
    </p>

    <h2 id="what-it-is">What is an AI chief of staff?</h2>

    <Callout label="Definition">
      <p>
        An <strong>AI chief of staff</strong> is a managed inbox-and-calendar system for executives: a nightly agent
        triages mail and writes reply drafts inside each thread in the executive's voice, watchers flag moved meetings
        and buried mail, and nothing is sent automatically.
      </p>
    </Callout>

    <p>It is not a chatbot you have to brief, and it is not a person. It is a system that:</p>
    <ul>
      <li>Reads the whole inbox, not just what someone has time to open</li>
      <li>Leaves drafts in the thread, so you edit and send as you always have</li>
      <li>Learns your voice from what you actually sent, not from a questionnaire</li>
      <li>Never sends anything without a person</li>
    </ul>

    <h2 id="what-it-does">What an AI chief of staff does each night</h2>
    <p>
      This is the system we install and run for executives, described in our{' '}
      <Link to="sol-cos">AI chief of staff</Link> service page.
    </p>

    <Steps
      items={[
        {
          title: 'Triage',
          body: "The day's mail is triaged so the few messages that matter are not lost among the rest.",
        },
        {
          title: 'Drafts in your voice',
          body: 'Reply drafts are written inside each thread in your mailbox. Nothing is sent; you edit, send or delete them.',
        },
        {
          title: 'Calendar and mail watchers',
          body: 'Moved or cancelled meetings are flagged, and important mail filed under Promotions is brought back.',
        },
        {
          title: 'A weekly voice rewrite',
          body: 'Drafts are compared with what you actually sent, the voice rules are rewritten from those pairs, and rules the evidence no longer supports are dropped.',
        },
      ]}
    />

    <h2 id="comparison">AI chief of staff vs executive assistant</h2>
    <p>
      This is not about replacing people. It is about seeing where each is strongest and giving each the work that
      fits.
    </p>

    <CompareTable
      caption="Executive assistant compared with an AI chief of staff"
      columns={['', 'Executive assistant', 'AI chief of staff']}
      rows={[
        ['Best at', 'Judgement, relationships, discretion', 'Volume: reading, sorting and first drafts'],
        ['Coverage', 'What one person has time to open', 'The whole inbox, every night'],
        ['Voice', 'Learns over months of working together', 'Rewritten weekly from your sent replies'],
        ['Calendar', 'Manages priorities and trade-offs', 'Flags moved or cancelled meetings'],
        ['New or sensitive situations', 'Handles them', 'Leaves them to a person'],
        ['Sending', 'Sends on your behalf when trusted to', 'Never sends; drafts wait for you'],
        ['How it is priced', 'Salary and benefits', 'Written proposal after a free check'],
      ]}
    />

    <h2 id="together">Why the two work best together</h2>
    <p>
      Automation alone is brittle: it misses context and has no judgement. A person alone is limited by the hours in
      the day. Together, the system takes the first pass and the assistant spends their time on the calls only a
      person can make.
    </p>

    <Steps
      items={[
        { title: 'The system drafts', body: 'Overnight, mail is triaged and drafts are left in each thread.' },
        { title: 'A person reviews', body: 'You or your EA read the short list, edit the drafts and decide what matters.' },
        { title: 'A person sends', body: 'Nothing goes out until someone sends it, and those edits teach the system.' },
      ]}
    />

    <h2 id="managed-vs-app">Managed system or self-serve app?</h2>
    <p>
      Self-serve AI email apps are a good fit if you enjoy setting up and tuning tools yourself. A managed system is
      installed on your existing inbox and run for you: someone watches the nightly runs, fixes failures and keeps
      improving the drafts from your real edits. It also carries the guardrails a mailbox needs: a health check,
      watchdogs, retries, a catch-up window, a pause switch and a block on permanent deletes.
    </p>
    <p>
      If a managed system sounds right, see the <Link to="sol-cos">AI chief of staff for executives</Link> page, or read{' '}
      <Link to="how-we-work">how we work</Link>: a free check, then we map and install the system, then we run it monthly.
    </p>

    <h2 id="faq">Frequently asked questions</h2>
    <FaqList items={FAQ} />
  </ArticleLayout>
);
