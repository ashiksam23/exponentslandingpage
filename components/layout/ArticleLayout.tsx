import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Page } from '../../types';
import { PageHeader, type Breadcrumb } from './PageHeader';
import { buttonClasses } from '../ui/Button';
import { Card } from '../ui/Card';
import { CtaLink } from '../ui/CtaLink';
import { Eyebrow } from '../ui/Eyebrow';
import { Link } from '../ui/Link';

export interface TocItem {
  id: string;
  label: string;
}

export interface RelatedItem {
  to: Page;
  title: string;
  description: string;
}

export interface ArticleLayoutProps {
  breadcrumbs: Breadcrumb[];
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  lede?: React.ReactNode;
  /** Display date, e.g. "Jan 24, 2026". */
  date?: string;
  /** ISO date for the <time> element, e.g. "2026-01-24". */
  dateTime?: string;
  /** Display date of the last substantive update, e.g. "Nov 29, 2026". */
  updated?: string;
  /** ISO date for the updated <time> element. */
  updatedDateTime?: string;
  readTime?: string;
  /** `position` is a CSS object-position for the crop (the sources are square). */
  image?: { src: string; srcSet?: string; width: number; height: number; alt: string; position?: string };
  toc?: TocItem[];
  /** End-of-article booking card. Default true. */
  cta?: boolean;
  /** Up to two "Keep reading" cards. */
  related?: RelatedItem[];
  children?: React.ReactNode;
}

/**
 * Typography for the article body, applied via arbitrary selectors on the wrapper so content stays plain
 * semantic HTML. Paragraphs, lists and h3s are styled as direct children only, so callout cards and grids
 * inside the body keep their own (smaller) type without fighting selector specificity.
 */
const ARTICLE_BODY = [
  'article-body min-w-0 text-fg',
  '[&>*:first-child]:mt-0',
  '[&_h2]:text-h2 [&_h2]:text-fg [&_h2]:mt-16 [&_h2]:mb-4 [&_h2]:scroll-mt-24 [&_h2]:text-balance',
  '[&>h3]:text-h3 [&>h3]:text-fg [&>h3]:mt-10',
  '[&>p]:text-[1.125rem] [&>p]:leading-[1.7] [&>p]:text-fg/90 [&>p]:mt-5',
  '[&>ul]:mt-5 [&>ul]:space-y-2 [&>ul]:list-disc [&>ul]:pl-5 [&>ol]:mt-5 [&>ol]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-5',
  '[&>ul>li]:text-[1.0625rem] [&>ul>li]:leading-[1.7] [&>ul>li]:text-fg/90 [&>ul>li]:pl-1',
  '[&>ol>li]:text-[1.0625rem] [&>ol>li]:leading-[1.7] [&>ol>li]:text-fg/90 [&>ol>li]:pl-1',
  '[&_li::marker]:text-subtle',
  // Inline links only (inside p / li), so button-styled links such as <CtaLink> keep their own colours.
  '[&_p_a]:text-accent-fg [&_p_a]:underline [&_p_a]:underline-offset-4 [&_p_a:hover]:text-fg',
  '[&_li_a]:text-accent-fg [&_li_a]:underline [&_li_a]:underline-offset-4 [&_li_a:hover]:text-fg',
  '[&_strong]:text-fg [&_strong]:font-semibold',
  '[&>blockquote]:mt-8 [&>blockquote]:border-l-2 [&>blockquote]:border-accent [&>blockquote]:pl-5',
  '[&>blockquote]:text-body-lg [&>blockquote]:text-muted',
].join(' ');

/** Thin accent bar showing how far through the article the reader is. Hidden under reduced motion. */
const ReadingProgress: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = barRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-16 z-40 h-0.5 w-full origin-left bg-accent motion-reduce:hidden"
      style={{ transform: 'scaleX(0)' }}
    />
  );
};

/** Tracks which ToC heading is currently in view. */
function useActiveHeading(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(ids[0] ?? null);
  const key = ids.join('|');

  useEffect(() => {
    if (!ids.length || typeof IntersectionObserver === 'undefined') return;
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        const firstVisible = ids.find((id) => visible.get(id));
        if (firstVisible) {
          setActive(firstVisible);
          return;
        }
        // Nothing in the band: keep the last heading we scrolled past.
        let passed: string | null = null;
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top < 120) passed = id;
        }
        if (passed) setActive(passed);
      },
      { rootMargin: '-96px 0px -60% 0px', threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}

const TableOfContents: React.FC<{ items: TocItem[] }> = ({ items }) => {
  const active = useActiveHeading(items.map((i) => i.id));
  return (
    <nav aria-label="On this page" className="sticky top-24">
      <p className="eyebrow">On this page</p>
      <ul className="mt-4 space-y-1 border-l border-line">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => {
                  const el = document.getElementById(item.id);
                  if (!el) return;
                  e.preventDefault();
                  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
                  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
                  window.history.replaceState(null, '', `#${item.id}`);
                }}
                className={[
                  '-ml-px block border-l py-1.5 pl-4 text-small transition-colors duration-fast ease-premium',
                  isActive ? 'border-fg text-fg' : 'border-transparent text-muted hover:text-fg',
                ].join(' ')}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export const ArticleLayout: React.FC<ArticleLayoutProps> = ({
  breadcrumbs,
  eyebrow,
  title,
  lede,
  date,
  dateTime,
  updated,
  updatedDateTime,
  readTime,
  image,
  toc,
  cta = true,
  related,
  children,
}) => {
  const hasToc = !!toc && toc.length > 0;
  const metaParts: React.ReactNode[] = [];
  if (date) metaParts.push(dateTime ? <time dateTime={dateTime}>{date}</time> : <span>{date}</span>);
  if (updated)
    metaParts.push(
      <span>
        Updated {updatedDateTime ? <time dateTime={updatedDateTime}>{updated}</time> : updated}
      </span>,
    );
  if (readTime) metaParts.push(<span>{readTime}</span>);
  metaParts.push(<span>ExponentOS team</span>);

  const meta = (
    <>
      {metaParts.map((part, i) => (
        <React.Fragment key={i}>
          {i > 0 && (
            <span aria-hidden="true" className="text-line-strong">
              ·
            </span>
          )}
          {part}
        </React.Fragment>
      ))}
    </>
  );

  return (
    <>
      <ReadingProgress />
      <article>
        <PageHeader breadcrumbs={breadcrumbs} eyebrow={eyebrow} title={title} lede={lede} meta={meta} />

        {image && (
          <div className="mx-auto mt-10 w-full max-w-content px-6">
            <figure className="overflow-hidden rounded border border-line bg-surface-2">
              <img
                src={image.src}
                srcSet={image.srcSet}
                sizes="(min-width: 1200px) 1152px, calc(100vw - 3rem)"
                width={image.width}
                height={image.height}
                alt={image.alt}
                loading="eager"
                decoding="async"
                // React 18 doesn't know camelCase fetchPriority; pass the DOM attribute.
                {...({ fetchpriority: 'high' } as Record<string, string>)}
                className="aspect-[4/3] h-auto w-full object-cover sm:aspect-[16/9]"
                style={{ objectPosition: image.position ?? 'center' }}
              />
            </figure>
          </div>
        )}

        <div className="mx-auto w-full max-w-content px-6">
          <div
            className={`grid gap-16 py-16 ${hasToc ? 'lg:grid-cols-[minmax(0,68ch)_220px] lg:justify-center' : 'justify-center lg:grid-cols-[minmax(0,68ch)]'}`}
          >
            <div className={ARTICLE_BODY}>{children}</div>
            {hasToc && (
              <aside className="hidden lg:block">
                <TableOfContents items={toc!} />
              </aside>
            )}
          </div>
        </div>
      </article>

      {(cta || (related && related.length > 0)) && (
        <div className="mx-auto w-full max-w-content px-6 pb-24">
          {cta && (
            <Card className="mx-auto max-w-[calc(68ch+220px+4rem)]">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <Eyebrow accent>ExponentOS</Eyebrow>
                  <h2 className="mt-3 text-h3 text-fg">Want this installed in your firm?</h2>
                  <p className="mt-2 max-w-[56ch] text-body text-muted">
                    Book a call; we start with a free check of your workflows, then map, install and run the
                    agents for you.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                  <Link to="how-we-work" className={buttonClasses({ variant: 'outline' })}>
                    How we work
                  </Link>
                  <CtaLink source="article-end">Book a call</CtaLink>
                </div>
              </div>
            </Card>
          )}

          {related && related.length > 0 && (
            <section aria-labelledby="keep-reading" className="mx-auto mt-16 max-w-[calc(68ch+220px+4rem)]">
              <h2 id="keep-reading" className="text-h3 text-fg">
                Keep reading
              </h2>
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {related.slice(0, 2).map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group flex h-full flex-col rounded border border-line bg-surface p-6 transition-colors duration-fast ease-premium hover:border-line-strong"
                    >
                      <span className="text-h3 text-fg">{item.title}</span>
                      <span className="mt-2 text-small text-muted">{item.description}</span>
                      <span className="mt-6 inline-flex items-center gap-1.5 text-small font-medium text-fg">
                        Read
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform duration-fast ease-premium group-hover:translate-x-0.5"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </>
  );
};

/* ────────────────────────────────────────────────────────────────────────────
 * Article building blocks. Each renders a wrapping <div>, so the article-body
 * direct-child typography rules above never reach inside them.
 * ──────────────────────────────────────────────────────────────────────────── */

/** A quiet boxed aside: definition, key point, takeaway list. */
export const Callout: React.FC<{ label?: React.ReactNode; children?: React.ReactNode; className?: string }> = ({
  label,
  children,
  className = '',
}) => (
  <div className={`mt-8 rounded border border-line bg-surface p-6 md:p-7 ${className}`}>
    {label && <p className="eyebrow mb-3">{label}</p>}
    <div className="text-body text-fg/90 [&_p+p]:mt-3">{children}</div>
  </div>
);

/** Bulleted list inside a Callout (e.g. key takeaways). */
export const CalloutList: React.FC<{ items: React.ReactNode[] }> = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((item, i) => (
      <li key={i} className="flex gap-3 text-body text-fg/90">
        <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-subtle" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const GRID_COLS = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' } as const;

/** Hairline grid of term / description pairs. */
export const DefinitionGrid: React.FC<{
  items: { term: React.ReactNode; body: React.ReactNode; meta?: React.ReactNode }[];
  cols?: 2 | 3;
}> = ({ items, cols = 2 }) => (
  <div className="mt-8">
    <dl className={`grid gap-px overflow-hidden rounded border border-line bg-line ${GRID_COLS[cols]}`}>
      {items.map((item, i) => (
        <div key={i} className="bg-surface p-5">
          <dt className="text-body font-medium text-fg">{item.term}</dt>
          {item.meta && <p className="mt-1 font-mono text-eyebrow uppercase text-subtle">{item.meta}</p>}
          <dd className="mt-2 text-small text-muted">{item.body}</dd>
        </div>
      ))}
    </dl>
  </div>
);

/** Numbered steps with optional per-step bullet list. */
export const Steps: React.FC<{
  items: { title: React.ReactNode; body?: React.ReactNode; meta?: React.ReactNode; points?: React.ReactNode[] }[];
}> = ({ items }) => (
  <div className="mt-8">
    <ol className="divide-y divide-line rounded border border-line bg-surface">
      {items.map((item, i) => (
        <li key={i} className="flex gap-5 p-5 md:p-6">
          <span aria-hidden="true" className="font-mono text-small text-subtle">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="text-body font-medium text-fg">{item.title}</p>
              {item.meta && <p className="font-mono text-eyebrow uppercase text-subtle">{item.meta}</p>}
            </div>
            {item.body && <p className="mt-1.5 text-small text-muted">{item.body}</p>}
            {item.points && (
              <ul className="mt-3 space-y-1.5">
                {item.points.map((p, j) => (
                  <li key={j} className="flex gap-3 text-small text-muted">
                    <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-subtle" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  </div>
);

/** Simple comparison table. The last column is the highlighted ("ours") column. */
export const CompareTable: React.FC<{
  caption: string;
  columns: [string, string, string];
  rows: [React.ReactNode, React.ReactNode, React.ReactNode][];
}> = ({ caption, columns, rows }) => (
  <div className="mt-8 overflow-x-auto rounded border border-line">
    <table className="w-full min-w-[520px] border-collapse text-left text-small">
      <caption className="sr-only">{caption}</caption>
      <thead className="bg-surface-2/60">
        <tr>
          {columns.map((c, i) => (
            <th
              key={c}
              scope="col"
              className={`border-b border-line px-4 py-3 font-mono text-eyebrow font-medium uppercase ${i === 2 ? 'text-fg' : 'text-muted'}`}
            >
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="bg-surface">
        {rows.map((r, i) => (
          <tr key={i} className="border-b border-line last:border-0">
            <th scope="row" className="px-4 py-3 align-top font-medium text-fg">
              {r[0]}
            </th>
            <td className="px-4 py-3 align-top text-muted">{r[1]}</td>
            <td className="px-4 py-3 align-top text-fg">{r[2]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** Native disclosure FAQ list. */
export const FaqList: React.FC<{ items: { q: string; a: React.ReactNode }[] }> = ({ items }) => (
  <div className="mt-8 divide-y divide-line border-y border-line">
    {items.map((item, i) => (
      <details key={i} className="group py-1">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-sm py-4 text-body font-medium text-fg [&::-webkit-details-marker]:hidden">
          <span>{item.q}</span>
          <span
            aria-hidden="true"
            className="mt-0.5 font-mono text-body text-subtle transition-transform duration-fast ease-premium group-open:rotate-45"
          >
            +
          </span>
        </summary>
        <div className="pb-5 pr-10 text-body text-muted">{item.a}</div>
      </details>
    ))}
  </div>
);
