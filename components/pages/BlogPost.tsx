import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Page } from '../../types';
import { SITE_CONFIG } from '../../constants';
import {
  ArticleLayout,
  Callout,
  CalloutList,
  CompareTable,
  DefinitionGrid,
  FaqList,
  Steps,
} from '../layout/ArticleLayout';
import { Card } from '../ui/Card';
import { CtaLink } from '../ui/CtaLink';
import { Link } from '../ui/Link';

interface BlogPostProps {
  onNavigate?: (page: Page) => void;
}

const WEEK_ONE = 'Most of the time savings show up in week one, once your inbox and calendar move over.';

const TOC = [
  { id: 'paradox', label: 'The revenue–headcount paradox' },
  { id: 'org-charts', label: 'The end of the pyramid' },
  { id: 'founder-trap', label: "The founder's trap ($1M–$3M)" },
  { id: 'hitl', label: 'AI plus human review' },
  { id: 'exponent-model', label: 'How ExponentOS puts it together' },
  { id: 'tech-stack', label: 'The four-layer AI stack' },
  { id: 'team-resistance', label: 'Bringing the team with you' },
  { id: 'metrics', label: 'New metrics for service firms' },
  { id: 'roadmap', label: 'The 90-day roadmap' },
  { id: 'examples', label: 'Example workflows' },
  { id: 'faq', label: 'Questions' },
  { id: 'conclusion', label: 'Conclusion' },
];

const FAQ = [
  {
    q: 'Does AI replace my team?',
    a: "No. AI takes the repetitive, low-leverage tasks that drain your team. Your people steer the AI and do the strategic work instead of data entry. The people who lean in become more valuable, not less.",
  },
  {
    q: "What's the first step?",
    a: "Document your standard operating procedures. AI can't improve a process nobody has written down. Start by mapping your five most time-consuming workflows; that becomes the foundation for everything else.",
  },
  {
    q: 'What does it cost?',
    a: `If you build it yourself, software is the smaller cost. The real investment is time: mapping your processes and training your team. ExponentOS starts at ${SITE_CONFIG.priceFrom}, month-to-month.`,
  },
  {
    q: 'How long until I see results?',
    a: `${WEEK_ONE} Adoption across the whole firm, including the cultural shift, follows the 90-day roadmap above.`,
  },
  {
    q: 'What if my team resists?',
    a: "Resistance is natural. Position AI as a copilot that removes drudgery, not a replacement. Share the gains, for example through the bonus pool. When people see AI giving them time for creative work instead of data entry, adoption speeds up.",
  },
  {
    q: 'Is human review really necessary?',
    a: 'Yes. Pure automation is brittle and breaks when the context changes. Pure human execution is slow and expensive. Human-in-the-loop combines the speed and consistency of AI with human judgment and taste.',
  },
  {
    q: 'Which tools does ExponentOS work with?',
    a: 'Gmail, Outlook, Google Calendar, Slack, Notion, QuickBooks, Stripe, HubSpot, and most tools with an API or email access.',
  },
  {
    q: 'How is this different from hiring a COO?',
    a: `A COO costs ${SITE_CONFIG.cooCost}, takes months to become effective, and still needs managing. ExponentOS starts at ${SITE_CONFIG.priceFrom} and goes live in 48 hours. Hire a COO after you fix the operating model; otherwise you're adding leadership to a broken system.`,
  },
];

const PHASES = [
  {
    days: 'Days 1–30',
    title: 'Foundation',
    tasks: [
      'Document the five most time-consuming workflows',
      'Sort tasks into automate, augment and human-only',
      'Choose the starting AI stack (model plus orchestration)',
      'Train two or three early adopters as AI champions',
    ],
  },
  {
    days: 'Days 31–60',
    title: 'Pilot',
    tasks: [
      'Deploy the first two or three AI agents (content, research, reporting)',
      'Measure time saved per task',
      'Refine prompts and workflows based on output quality',
      'Extend to more of the team',
    ],
  },
  {
    days: 'Days 61–90',
    title: 'Scale',
    tasks: [
      'Roll out to the full team with training',
      'Add agents for finance, client communication and analytics',
      'Start a weekly report from your Pod Lead',
      'Set a regular cadence for improving the system',
    ],
  },
];

const EXAMPLE_WORKFLOWS = [
  'Client reporting decks without the late nights',
  'An inbox that sorts itself before you open it',
  'One talk, a month of thought leadership',
  'Receivables that get chased on time',
];

/** More revenue → more people → more management → smaller margins. */
const ParadoxFlow: React.FC = () => {
  const steps = ['More revenue', 'More people', 'More management', 'Smaller margins'];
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

const Roadmap: React.FC = () => (
  <div className="mt-8">
    <ol className="grid gap-px overflow-hidden rounded border border-line bg-line md:grid-cols-3">
      {PHASES.map((phase, i) => (
        <li key={phase.title} className="relative bg-surface p-6">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-full ${i === 0 ? 'bg-accent' : 'border border-line-strong bg-surface'}`}
            />
            <p className="font-mono text-eyebrow uppercase text-muted">{phase.days}</p>
          </div>
          <h3 className="mt-4 text-h3 text-fg">
            <span className="sr-only">Phase {i + 1}: </span>
            {phase.title}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {phase.tasks.map((task) => (
              <li key={task} className="flex gap-3 text-small text-muted">
                <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-subtle" />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  </div>
);

export const BlogPost: React.FC<BlogPostProps> = () => (
  <ArticleLayout
    breadcrumbs={[{ label: 'Home', to: 'home' }, { label: 'Resources' }, { label: 'Blueprint' }]}
    eyebrow="Guide"
    title="The Operational Sovereignty Blueprint"
    lede="How to scale a service business without adding headcount."
    date="May 22, 2025"
    dateTime="2025-05-22"
    readTime="15 min read"
    toc={TOC}
    related={[
      {
        to: 'cockpit-rule',
        title: 'The Cockpit Rule',
        description: 'An interactive framework for deciding what AI should run.',
      },
      {
        to: 'post-sovereignty',
        title: 'Operational Sovereignty',
        description: "The founder's guide to getting out of the admin loop.",
      },
    ]}
  >
    <p>
      <strong>
        For founders of $1M–$10M service businesses. This is the playbook behind the ExponentOS Chief of Staff tier.
      </strong>
    </p>

    <Callout label="Summary">
      <CalloutList
        items={[
          'Many service firms stall around $3M because complexity grows faster than revenue, and communication overhead eats the margin.',
          'AI-augmented operations turn the pyramid, which scales linearly, into a network.',
          'Human-in-the-loop is the key: AI brings speed and consistency, people bring judgment and taste.',
          'Revenue per employee is the metric that shows whether you are growing through leverage or through headcount.',
          'The 90-day path: document SOPs, deploy AI agents, train the team, measure leverage.',
          "You don't need more people. You need systems that turn an hour of input into far more output.",
        ]}
      />
    </Callout>

    <DefinitionGrid
      items={[
        {
          term: 'This is for you if',
          body: (
            <ul className="space-y-1.5">
              <li>You run a service firm doing $1M–$10M a year</li>
              <li>Growth means hiring, and hiring shrinks margins</li>
              <li>Your week goes to operational firefighting</li>
              <li>Quality drops when you step away</li>
            </ul>
          ),
        },
        {
          term: "This isn't for you if",
          body: (
            <ul className="space-y-1.5">
              <li>You're pre-revenue or still finding product–market fit</li>
              <li>You want AI to set your strategy (it can't)</li>
              <li>You want magic; this is systematic work</li>
              <li>Your team fundamentally resists change</li>
            </ul>
          ),
        },
      ]}
    />

    <h2 id="paradox">The revenue–headcount paradox</h2>
    <p>
      Picture Alex, a composite of founders we talk to. Alex runs a $2.5M marketing agency with about fifteen people. On
      paper, things look great: clients are renewing and the team is growing.
    </p>
    <p>
      In reality, Alex hasn't had a full weekend off in months. The inbox never hits zero, and every strategic
      conversation gets interrupted by an operational fire.
    </p>
    <blockquote>
      <p>
        It's late on a Tuesday. Dozens of unread Slack mentions. Three account managers are debating a brief in three
        different threads. A designer has just quit, citing burnout. A key client wants to know why their monthly report
        is late, and the board call tomorrow needs projections that don't exist yet.
      </p>
    </blockquote>
    <p>
      <strong>
        Alex isn't running the company. Alex is fighting fires in a building made of billable hours and communication
        debt.
      </strong>
    </p>
    <p>
      This is the <strong>revenue–headcount paradox</strong>, the quiet killer of service firms. Most run on the same
      equation:
    </p>

    <ParadoxFlow />

    <p>
      Firms hire to grow, then spend their time managing the people they hired. The founder becomes the bottleneck,
      margins compress, and the business becomes hard to sell because it can't run without them.
    </p>
    <p>
      AI changes the equation. For the first time, a service firm can grow revenue without growing headcount at the same
      rate. That is what we mean by <strong>Operational Sovereignty</strong>, and the rest of this guide shows how.
    </p>

    <h2 id="org-charts">The end of the pyramid</h2>
    <p>
      Traditional firms run as a pyramid: juniors do the work, managers supervise the juniors, seniors supervise the
      managers, and the founder supervises everyone.
    </p>
    <p>
      Pyramids scale linearly, and linear scaling buckles under communication overhead. The model that worked a decade
      ago is a liability now.
    </p>
    <blockquote>
      <p>
        AI won't replace service firms. It will replace badly run ones that scale by throwing junior hires at every
        problem.
      </p>
    </blockquote>

    <h3>The new model: a network</h3>
    <p>
      AI-first firms work as a hub and nodes instead. People sit at the centre and supply judgment, taste and strategy.
      AI agents are the execution nodes: research, drafts, analysis and reporting.
    </p>

    <CompareTable
      caption="Traditional firm compared with an AI-augmented firm"
      columns={['Area', 'Traditional firm', 'AI-augmented firm']}
      rows={[
        ['How it scales', 'Hire more junior staff', 'Add AI agents, checked by people'],
        ['Main cost', 'Salaries', 'Software and review time'],
        ['Quality control', 'Manual peer review', 'Automatic checks plus human review'],
        ['First drafts', 'Days to weeks', 'Minutes to hours'],
        ['Revenue per employee', 'Grows slowly, if at all', 'Grows as each person’s output multiplies'],
        ['Growth curve', 'Output rises with headcount', 'Output rises faster than headcount'],
      ]}
    />

    <p>
      <strong>Traditional org charts get heavier as they grow. AI-augmented ones get lighter.</strong>
    </p>

    <h2 id="founder-trap">The founder's trap ($1M–$3M)</h2>
    <p>The $3M ceiling isn't a sales problem. It's a communication problem, and the arithmetic shows why.</p>

    <CommunicationLines />

    <h3>The symptoms</h3>
    <ul>
      <li>
        <strong>Founder dependency:</strong> only the founder can close big deals, calm an angry client or make a
        strategic call.
      </li>
      <li>
        <strong>Quality drops:</strong> the moment the founder steps away, standards slip. The firm has expertise, not
        systems.
      </li>
      <li>
        <strong>Margin compression:</strong> every hire adds communication overhead, then layers of management are added
        to manage the complexity.
      </li>
      <li>
        <strong>No time to think:</strong> most of the founder's week goes to operational fires instead of strategy. It
        should be the other way round.
      </li>
    </ul>
    <p>This is why founders in this range spend their days talking about the work instead of doing it.</p>

    <Callout label="Pitfall: the COO mirage">
      <p>
        Hiring a COO into a structurally broken system speeds up margin compression. An executive costing{' '}
        {SITE_CONFIG.cooCost} can't fix a model problem; they become an expensive layer of management.{' '}
        <strong>Fix the model, then hire leadership.</strong>
      </p>
      <p className="text-small text-muted">A common pattern in growing agencies.</p>
    </Callout>

    <h2 id="hitl">AI plus human review: the new standard</h2>
    <p>
      Pure automation is brittle. Pure human execution is slow and expensive. The <strong>human-in-the-loop</strong>{' '}
      model fixes both.
    </p>

    <Callout label="Definition">
      <p>
        <strong>Human-in-the-loop (HITL)</strong> is an operating model where AI produces the first drafts, research and
        analysis, and people provide the final judgment, direction and quality check. The person doesn't do the work;
        they approve it.
      </p>
    </Callout>

    <DefinitionGrid
      items={[
        {
          term: 'What AI is good at',
          body: (
            <ul className="space-y-1.5">
              <li>Speed: near-instant first drafts</li>
              <li>Consistency: the same standard at 2am and 2pm</li>
              <li>Pattern recognition across lots of data</li>
              <li>Volume without burnout or sick days</li>
              <li>Capacity that grows without new hires</li>
            </ul>
          ),
        },
        {
          term: 'What people are good at',
          body: (
            <ul className="space-y-1.5">
              <li>Strategic judgment, context and nuance</li>
              <li>Empathy and taste</li>
              <li>Reading between the lines</li>
              <li>Building trust and relationships</li>
              <li>High-stakes decisions</li>
            </ul>
          ),
        },
      ]}
    />

    <p>
      <strong>Put them together and AI provides the draft while people provide the judgment.</strong>
    </p>

    <h3>Example: a content workflow</h3>
    <p>Here's how a content task that used to take an afternoon is split between AI and people.</p>

    <Steps
      items={[
        { title: 'The client sends a topic or brief' },
        { title: 'AI researches competitors and drafts an outline' },
        { title: 'AI writes a first draft in the brand voice' },
        { title: 'A person reviews, refines and approves it', meta: 'Human' },
        { title: 'AI formats, schedules and distributes it' },
      ]}
    />

    <h3>Automate, augment or keep it human?</h3>
    <DefinitionGrid
      cols={3}
      items={[
        { term: 'Automate', body: 'Repetitive, rule-based tasks: data entry, formatting, scheduling.' },
        { term: 'Augment', body: 'Creative or analytical work that needs taste: writing, design feedback, strategy.' },
        { term: 'Keep it human', body: 'High-stakes judgment, relationship moments and crises.' },
      ]}
    />
    <p>
      For a task-by-task version of this decision, try <Link to="cockpit-rule">the Cockpit Rule calculator</Link>.
    </p>

    <h2 id="exponent-model">How ExponentOS puts it together</h2>
    <p>ExponentOS treats your business like software: modular, testable and able to scale.</p>

    <DefinitionGrid
      cols={3}
      items={[
        { term: 'SOPs and playbooks', meta: 'The source code', body: 'How the work should be done, written down.' },
        { term: 'AI agents', meta: 'The functions', body: 'Each one does a specific job from the playbook.' },
        { term: 'People', meta: 'The architects', body: 'They set direction and check what the agents produce.' },
      ]}
    />

    <h3>The three pillars</h3>
    <Steps
      items={[
        {
          title: 'Written-down knowledge',
          body: "Your firm's expertise lives in documented SOPs, playbooks and knowledge bases, not in people's heads. When someone leaves, the knowledge stays.",
        },
        {
          title: 'Modular AI agents',
          body: 'Separate agents handle separate jobs: drafting, research, analysis, reporting, inbox. Each has one job and can be improved on its own.',
        },
        {
          title: 'One accountable Pod Lead',
          body: 'Your Pod Lead oversees everything the agents produce, approves or fixes it, and sends you a weekly report.',
        },
      ]}
    />

    <h2 id="tech-stack">The four-layer AI stack</h2>
    <p>Think of your AI setup as four layers, each with a specific job.</p>

    <Steps
      items={[
        { title: 'Intelligence (language models)', meta: 'GPT, Claude, Gemini', body: 'Understands and generates.' },
        { title: 'Orchestration', meta: 'Zapier, Make, n8n', body: 'Connects systems and triggers workflows.' },
        { title: 'Knowledge', meta: 'Airtable, Pinecone, Notion', body: 'Gives agents context and memory.' },
        { title: 'Interface', meta: 'Slack, email, client portals', body: 'Where people see and act on the output.' },
      ]}
    />
    <p>
      Tip: start with Zapier or Make for orchestration. It's easier than explaining a task to an intern for the fourth
      time.
    </p>

    <h2 id="team-resistance">Bringing the team with you</h2>
    <p>
      Technology rarely fails adoption; culture does. The biggest obstacle isn't the AI, it's people worried about being
      replaced.
    </p>

    <h3>From doing the task to steering it</h3>
    <p>
      Your team aren't engines doing grunt work. They steer the AI systems. The job moves from doing the task to
      directing the AI that does it.
    </p>
    <ol>
      <li>Frame AI as a copilot that removes drudgery, not a replacement.</li>
      <li>Start with a visible win: automate the task everyone hates most.</li>
      <li>Train the team on prompting.</li>
      <li>Share the gains, for example through the bonus pool.</li>
      <li>Celebrate people who find new uses for AI.</li>
    </ol>
    <p>When people see AI giving them time for creative work instead of data entry, resistance fades.</p>

    <h2 id="metrics">New metrics for service firms</h2>
    <p>Traditional firms track utilization. Modern firms track leverage.</p>

    <DefinitionGrid
      items={[
        {
          term: 'Revenue per employee',
          body: 'The clearest test of leverage: is revenue growing faster than headcount?',
        },
        {
          term: 'Gross margin',
          body: 'Should widen as AI takes on volume, instead of shrinking with every hire.',
        },
        {
          term: 'Time to first draft',
          body: 'How long it takes to go from a brief to something a person can react to.',
        },
        {
          term: 'Correction loops',
          body: 'Revisions per deliverable. Fewer rounds means the system has learned your standards.',
        },
      ]}
    />
    <p>Together these show whether your team is doing more with the same people.</p>

    <h2 id="roadmap">The 90-day roadmap</h2>
    <p>
      Your first modules go live in 48 hours. This roadmap is how the Chief of Staff tier systemizes the rest of the
      firm over the following 90 days.
    </p>

    <Roadmap />

    <Card className="mt-10">
      <p className="eyebrow">Chief of Staff tier</p>
      <h3 className="mt-3 text-h3 text-fg">Want this roadmap run for you?</h3>
      <p className="mt-2 max-w-[56ch] text-body text-muted">
        We apply this playbook to your firm, with one Pod Lead accountable for it. {SITE_CONFIG.guarantee.full}
      </p>
      <div className="mt-6">
        <CtaLink source="blueprint-mid" />
      </div>
    </Card>

    <h2 id="examples">Example workflows</h2>
    <p>
      What this looks like in practice. These are illustrative scenarios from our playbook, not client results.
    </p>
    <ul>
      {EXAMPLE_WORKFLOWS.map((title) => (
        <li key={title}>
          <Link to="casestudies">{title}</Link>
        </li>
      ))}
    </ul>
    <p>
      <Link to="casestudies">See all playbooks</Link>
    </p>

    <h2 id="faq">Frequently asked questions</h2>
    <FaqList items={FAQ} />

    <h2 id="conclusion">Conclusion: lean, systemized firms win</h2>
    <p>
      The firms that win the next decade won't be the largest. They'll be the leanest and the most systemized. Firms that
      keep answering growth with more hires will watch their margins erode while AI-augmented competitors take the
      market.
    </p>
    <p>
      <strong>Your job is to stop managing people and start designing the system.</strong>
    </p>

    <Callout label="The checklist">
      <CalloutList
        items={[
          'Break the link between revenue and headcount',
          'Use AI for drafts and execution, people for judgment and strategy',
          'Keep knowledge in systems, not in heads',
          'Track leverage, not utilization',
          'Build modular systems, not dependent silos',
          'Start with one workflow, prove it works, then expand',
          'Treat team resistance as change management, not a blocker',
        ]}
      />
    </Callout>
  </ArticleLayout>
);
