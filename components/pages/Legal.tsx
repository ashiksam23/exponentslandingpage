import React from 'react';
import { SITE_CONFIG } from '../../constants';
import { Link } from '../ui/Link';

/**
 * /privacy and /terms. FOUNDER TO CONFIRM: drafted 2026-12-12 from what the site actually does (Vercel
 * hosting and analytics, a Google Calendar booking link, email). Not legal advice; have it reviewed,
 * and add the legal entity name and governing law once confirmed.
 */
type LegalPage = 'privacy' | 'terms';

const UPDATED = '14 December 2026';

const COPY: Record<LegalPage, { title: string; intro: string; sections: { heading: string; body: string[] }[] }> = {
  privacy: {
    title: 'Privacy',
    intro: 'This page explains what personal data ExponentOS handles through this website, on WhatsApp and in client work, and why.',
    sections: [
      {
        heading: 'This website',
        body: [
          'The site is hosted on Vercel. We count page views and button clicks with Vercel Analytics and our own counter on Cloudflare. Neither uses cookies, stores your IP address or builds a profile of you; the counter keeps only the page, the button, the referring website and your country.',
          'When you book a call, the booking is handled by Google Calendar, and Google receives the details you enter there. When you email us, we keep the email to reply and to follow up on the conversation.',
        ],
      },
      {
        heading: 'WhatsApp',
        body: [
          'When you message our WhatsApp business number, Meta delivers your message, your phone number and your WhatsApp profile name to us through the WhatsApp Business Platform. We keep them in our own Cloudflare account to reply to you and to follow up on the conversation, and we use them for nothing else.',
          'We only start a WhatsApp conversation with people who have given us their number for that purpose. You can ask us to stop messaging you, or to delete your messages, at any time.',
        ],
      },
      {
        heading: 'Client work',
        body: [
          'In an engagement, the agents work only in the accounts, apps and folders a client connects, and every action is logged. Client data is used only to do the work the client has asked for.',
          'Where client data is stored and processed, including which AI model providers are used, is agreed for each workflow before anything is installed, and is set out in the client’s written agreement.',
        ],
      },
      {
        heading: 'Case material on this site',
        body: [
          'Results shown on this site are anonymised and published with the client’s consent. We do not name clients, people or organisations.',
        ],
      },
      {
        heading: 'Your choices',
        body: [
          'You can ask us what we hold about you, to correct it or to delete it, by emailing the address below. We do not sell personal data.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of use',
    intro: 'These terms cover your use of this website. Client engagements are governed by their own written agreement, which takes precedence.',
    sections: [
      {
        heading: 'Information on this site',
        body: [
          'The site describes how we work and what we have built. It is general information, not an offer, and it is not professional, legal or tax advice for your situation.',
          'Every figure carries an evidence label that says how we know it. Results from one engagement do not guarantee the same result in another.',
        ],
      },
      {
        heading: 'Products and trademarks',
        body: [
          'Product names such as Quickbase, Airtable, Smartsheet, Tally, Zoho Books, QuickBooks, Xero and WhatsApp belong to their owners. Naming a product does not imply a partnership with its vendor.',
        ],
      },
      {
        heading: 'Content',
        body: [
          'The text, design and illustrations on this site belong to ExponentOS. You may quote or link to them with attribution.',
        ],
      },
      {
        heading: 'Changes',
        body: ['We may update these terms. The date below shows when they last changed.'],
      },
    ],
  },
};

export const Legal: React.FC<{ page: LegalPage }> = ({ page }) => {
  const c = COPY[page];
  return (
    <article className="mx-auto w-full max-w-narrow px-6 pb-24 pt-32 md:pt-40">
      <p className="eyebrow">ExponentOS</p>
      <h1 className="mt-4 text-h1 text-fg">{c.title}</h1>
      <p className="mt-6 text-body-lg text-muted">{c.intro}</p>
      {c.sections.map((s) => (
        <section key={s.heading} className="mt-10 border-t border-line pt-6">
          <h2 className="text-h3 text-fg">{s.heading}</h2>
          {s.body.map((p) => (
            <p key={p} className="mt-3 text-body text-muted">
              {p}
            </p>
          ))}
        </section>
      ))}
      <section className="mt-10 border-t border-line pt-6">
        <h2 className="text-h3 text-fg">Contact</h2>
        <p className="mt-3 text-body text-muted">
          {SITE_CONFIG.contactEmail ? (
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-medium text-fg underline underline-offset-4">
              {SITE_CONFIG.contactEmail}
            </a>
          ) : (
            'Book a call from any page.'
          )}
        </p>
        <p className="mt-6 text-small text-subtle">Last updated {UPDATED}.</p>
      </section>
      <p className="mt-10 text-small">
        <Link to={page === 'privacy' ? 'terms' : 'privacy'} className="font-medium text-fg underline-offset-4 hover:underline">
          {page === 'privacy' ? 'Terms of use' : 'Privacy'}
        </Link>
      </p>
    </article>
  );
};
