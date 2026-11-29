import React from 'react';
import type { Page } from '../../types';
import { BLOG_IMAGES, SITE_CONFIG } from '../../constants';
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

const UPGRADE_LINE = 'Your EA, upgraded: AI handles the volume so people can handle judgment.';
const WEEK_ONE = 'Most of the time savings show up in week one, once your inbox and calendar move over.';

const TOC = [
  { id: 'assistant-model', label: 'Where the assistant model falls short' },
  { id: 'what-it-is', label: 'What is an AI Chief of Staff?' },
  { id: 'five-areas', label: 'Five areas it covers' },
  { id: 'comparison', label: 'Human EA vs AI Chief of Staff' },
  { id: 'hybrid', label: 'Why AI plus people wins' },
  { id: 'getting-started', label: 'Getting started' },
  { id: 'faq', label: 'Questions' },
  { id: 'conclusion', label: 'Conclusion' },
];

const FAQ = [
  {
    q: 'Can I trust AI with sensitive business communication?',
    a: "You don't trust the AI alone. Every output is checked by a person before it goes out, so nothing sensitive leaves without a vetted operator reviewing it first.",
  },
  {
    q: 'Will I lose my voice?',
    a: 'No. The system learns from your existing emails, content and notes: your tone, your terms, your point of view. You approve anything that goes out in your name.',
  },
  {
    q: 'What happens to my existing EA or assistant?',
    a: 'They become more valuable. Instead of admin, they spend their time on judgment calls, relationships and reviewing output. They steer the system instead of doing the grunt work.',
  },
  {
    q: 'How is my data handled?',
    a: 'Access is tightly controlled and limited to the people running your account. Your business information stays yours.',
  },
  {
    q: "What's the learning curve?",
    a: `Minimal. You don't need to learn new software or change how you work; the system fits around your existing tools. ${WEEK_ONE}`,
  },
  {
    q: 'Which tools does it work with?',
    a: 'Gmail, Outlook, Google Calendar, Slack, Notion, QuickBooks, Stripe, HubSpot, and most tools with an API or email access.',
  },
];

export const PostCoS: React.FC<PostProps> = () => (
  <ArticleLayout
    breadcrumbs={[
      { label: 'Home', to: 'home' },
      { label: 'Blog', to: 'blog' },
      { label: 'The new Chief of Staff' },
    ]}
    eyebrow="AI leverage"
    title="The new Chief of Staff: how AI is redefining executive support"
    lede="What an AI Chief of Staff actually does, where people still matter, and how it changes executive support for founders."
    date="Jan 24, 2026"
    dateTime="2026-01-24"
    readTime="10 min read"
    image={{
      ...BLOG_IMAGES['ai-chief-of-staff'],
      alt: 'Profile of a human head drawn as glowing red circuit lines on a dark background',
      position: 'center 35%',
    }}
    toc={TOC}
    related={[
      {
        to: 'post-sovereignty',
        title: 'Operational Sovereignty',
        description: "The founder's guide to getting out of the admin loop.",
      },
      {
        to: 'blueprint',
        title: 'The Operational Sovereignty Blueprint',
        description: 'How to scale a service business without adding headcount.',
      },
    ]}
  >
    <Callout label="Key takeaways">
      <CalloutList
        items={[
          'Assistants work one task at a time; founders juggle many at once. That mismatch is the problem.',
          'An AI Chief of Staff manages context, not just tasks.',
          'It covers five areas: inbox, content, finance ops, decision support and calendar.',
          'AI handles the volume, and every output is checked by a person before it goes out.',
        ]}
      />
    </Callout>

    <p>
      <strong>{UPGRADE_LINE}</strong>
    </p>
    <p>
      For decades, the gold standard of founder support was a capable person outside the office door: managing the
      calendar, screening calls and handling correspondence. It worked when business moved at the speed of fax machines
      and quarterly board meetings.
    </p>
    <p>
      Today information doesn't trickle in; it floods. The founders who keep up have changed how the work gets done, not
      just who does it. That's the idea behind the AI Chief of Staff.
    </p>

    <h2 id="assistant-model">Where the assistant model falls short</h2>
    <p>
      The problem with the traditional executive assistant isn't talent or dedication. It's how the role is set up.
    </p>

    <DefinitionGrid
      items={[
        {
          term: 'The one-at-a-time problem',
          body: 'A human assistant handles one task, one conversation and one priority at a time. A founder is running several companies, content streams, investor relationships and time zones at once.',
        },
        {
          term: 'The context problem',
          body: 'Most assistants are trained to manage tasks: “Book this flight.” Founders need context managed: “Pull together three months of investor updates, compare them with our burn, and draft a reply to this acquisition inquiry.”',
        },
      ]}
    />

    <p>
      That gap is expensive. You hire smart people to help, but they can't keep up with the speed and complexity of the
      business, so you end up managing them instead of being supported by them.
    </p>

    <h2 id="what-it-is">What is an AI Chief of Staff?</h2>

    <Callout label="Definition">
      <p>
        An <strong>AI Chief of Staff</strong> is an operating layer between you and the world. It pairs the speed of
        large language models with human oversight. It doesn't just do things; it understands why they're being done.
      </p>
    </Callout>

    <p>
      An AI Chief of Staff, like the one ExponentOS runs, is not a chatbot, and it's not a virtual assistant that needs
      constant direction. It's a system that:
    </p>
    <ul>
      <li>Works from context, not just instructions</li>
      <li>Handles volume without getting tired</li>
      <li>Has every output checked by a person</li>
      <li>Gets better as it learns your preferences</li>
    </ul>

    <h2 id="five-areas">Five areas an AI Chief of Staff covers</h2>
    <p>Here's how the work changes across the five core areas of a founder's week.</p>

    <Steps
      items={[
        {
          title: 'Inbox',
          body: 'AI learns from your past communication, drafts replies in your voice, and surfaces what matters while holding back the noise.',
          points: ['Before: the inbox takes the best hours of the day.', 'After: you open an inbox that is already sorted.'],
        },
        {
          title: 'Content',
          body: 'Meeting transcripts, voice notes or podcast episodes become LinkedIn posts, threads, articles and newsletters.',
          points: [
            'Before: content takes hours you don’t have.',
            'After: one recording becomes a 42-piece calendar, edited by a person.',
          ],
        },
        {
          title: 'Finance ops',
          body: 'Transactions are reconciled, overdue invoices are followed up, and monthly P&L drafts are prepared for review.',
          points: ['Before: invoices and expenses eat your evenings.', 'After: far less time in spreadsheets.'],
        },
        {
          title: 'Decision support',
          body: 'Before each call you get a one-page brief: who this person is, what you last agreed, and what to watch for.',
          points: ['Before: walking into meetings without context.', 'After: every meeting starts with a brief.'],
        },
        {
          title: 'Calendar',
          body: 'Your focus hours are protected and low-priority requests are pushed back, based on how you like to work.',
          points: ['Before: a calendar full of low-value meetings.', 'After: a calendar that works for you.'],
        },
      ]}
    />

    <h2 id="comparison">Human EA vs AI Chief of Staff</h2>
    <p>
      This isn't about replacing people with machines. It's about seeing where each is strongest, and building a system
      that uses both.
    </p>

    <CompareTable
      caption="Human executive assistant compared with an AI Chief of Staff"
      columns={['Capability', 'Human EA', 'AI Chief of Staff']}
      rows={[
        ['Turnaround', 'Minutes to hours', 'Drafts in minutes, then checked by a person'],
        ['Availability', 'Business hours', 'Drafts around the clock'],
        ['Memory', 'Limited to what one person remembers', 'Searchable history of your past work'],
        ['Throughput', 'One task at a time', 'Many tasks in parallel'],
        ['Management', 'Training and feedback from you', 'Run by your Pod Lead'],
        ['Empathy and nuance', 'Excellent', 'Comes from the human review layer'],
        ['New situations', 'Strong judgment', 'Escalated to a person'],
        ['Monthly cost', 'A full-time salary', `From ${SITE_CONFIG.priceFrom}`],
      ]}
    />

    <h2 id="hybrid">Why AI plus people beats either alone</h2>
    <p>
      Pure automation is brittle: it fails on edge cases and lacks judgment. Pure human execution is slow and hard to
      scale. The answer is to combine them.
    </p>

    <Callout label="How ExponentOS works">
      <p>
        AI does the volume, vetted operators check every output, and one Pod Lead is accountable. Every output is checked
        by a person before it goes out, so you get the speed of AI with the judgment of an expert.
      </p>
    </Callout>

    <Steps
      items={[
        { title: 'AI drafts', body: 'The model takes in the context and produces a draft.' },
        { title: 'A person checks', body: 'An operator reviews it for accuracy and adds judgment.' },
        { title: 'It goes out', body: 'The checked result is delivered, or sent to you to approve.' },
      ]}
    />

    <h2 id="getting-started">Getting started</h2>
    <p>
      The switch happens in three stages. Your first modules go live within 48 hours; see{' '}
      <Link to="casestudies">example workflows</Link> for what that looks like in practice.
    </p>

    <Steps
      items={[
        {
          title: 'Intake',
          meta: 'Day 1',
          points: [
            'Review where your time currently goes',
            'Pick the top five admin drains',
            'Capture your communication patterns and voice',
          ],
        },
        {
          title: 'Setup',
          meta: 'Days 1–2',
          points: [
            'Switch on the inbox, content and finance modules',
            'Teach the system your past communication',
            'Set up the review workflow',
          ],
        },
        {
          title: 'Running',
          meta: 'Week 1 onward',
          points: [
            'The system takes on more of the volume',
            'Operators focus on review and edge cases',
            'It keeps improving from your feedback',
          ],
        },
      ]}
    />

    <h2 id="faq">Frequently asked questions</h2>
    <FaqList items={FAQ} />

    <h2 id="conclusion">The future of executive support</h2>
    <p>
      The founders who do best over the next decade won't be the ones with the biggest staffs. They'll be the ones with
      the best systems.
    </p>
    <p>
      The Chief of Staff role is becoming a system: AI that does the volume, people who check it, and one person
      accountable for the result, while you focus on the work only you can do.
    </p>
    <p>
      <strong>The question isn't whether to upgrade. It's how much longer you can afford not to.</strong>
    </p>
  </ArticleLayout>
);
