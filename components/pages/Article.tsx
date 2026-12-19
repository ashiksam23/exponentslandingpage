import React from 'react';
import type { ArticlePageKey, Page } from '../../types';
import { ARTICLE_BY_PAGE, type Block, plain } from '../../content/articles';
import { PROOF_BY_ID } from '../../content';
import { SEO_ROUTES } from '../../lib/seo';
import { getPageFromPath } from '../../lib/router';
import { ArticleLayout, Callout, CalloutList, FaqList } from '../layout/ArticleLayout';
import { ProofItem } from '../templates/blocks/ProofItem';
import { Link } from '../ui/Link';
import { NotFound } from './NotFound';

/**
 * /blog/<slug>: one Markdown article from content/articles, rendered into ArticleLayout.
 * Scheduled articles (date after the build date) render the 404 page; postbuild writes no HTML for them.
 */

/** **bold** and [text](/path) to React. Internal links use <Link>; anything else is a plain <a>. */
function inline(s: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1] !== undefined) out.push(<strong key={k++}>{inline(m[1])}</strong>);
    else {
      const [path, hash] = m[3].split('#');
      const page = getPageFromPath(path);
      out.push(
        page !== 'notfound' && !/^https?:/.test(m[3]) ? (
          <Link key={k++} to={page} hash={hash}>
            {m[2]}
          </Link>
        ) : (
          <a key={k++} href={m[3]} rel="noopener">
            {m[2]}
          </a>
        )
      );
    }
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

function renderBlock(b: Block, i: number): React.ReactNode {
  switch (b.t) {
    case 'h2':
      return (
        <h2 key={i} id={b.id}>
          {inline(b.text)}
        </h2>
      );
    case 'h3':
      return <h3 key={i}>{inline(b.text)}</h3>;
    case 'p':
      return <p key={i}>{inline(b.text)}</p>;
    case 'ul':
    case 'ol': {
      const Tag = b.t;
      return (
        <Tag key={i}>
          {b.items.map((it, j) => (
            <li key={j}>{inline(it)}</li>
          ))}
        </Tag>
      );
    }
    case 'takeaways':
      return (
        <Callout key={i} label="Key takeaways">
          <CalloutList items={b.items.map((it) => inline(it))} />
        </Callout>
      );
    case 'proof':
      return (
        <div key={i} className="mt-6">
          <ProofItem proof={PROOF_BY_ID[b.id]} />
        </div>
      );
    case 'table':
      return (
        <div key={i} className="mt-8 overflow-x-auto rounded border border-line">
          <table className="w-full min-w-[560px] border-collapse text-left text-small">
            <thead className="bg-surface-2">
              <tr>
                {b.head.map((h, j) => (
                  <th key={j} scope="col" className="border-b border-line px-4 py-3 font-semibold text-fg">
                    {inline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, j) => (
                <tr key={j} className="border-b border-line last:border-b-0 align-top">
                  {r.map((c, n) =>
                    n === 0 ? (
                      <th key={n} scope="row" className="px-4 py-3 font-medium text-fg">
                        {inline(c)}
                      </th>
                    ) : (
                      <td key={n} className="px-4 py-3 text-muted">
                        {inline(c)}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

const relatedItem = (p: Page) => {
  const r = SEO_ROUTES.find((x) => x.page === p);
  return { to: p, title: (r?.title ?? '').replace(/ \| ExponentOS$/, ''), description: r?.description ?? '' };
};

export const Article: React.FC<{ page: ArticlePageKey }> = ({ page }) => {
  const a = ARTICLE_BY_PAGE[page];
  if (!a || !a.live) return <NotFound />;
  const toc = a.blocks
    .filter((b): b is Extract<Block, { t: 'h2' }> => b.t === 'h2')
    .map((b) => ({ id: b.id, label: plain(b.text) }));
  if (a.faq.length) toc.push({ id: 'faq', label: 'Questions' });

  return (
    <ArticleLayout
      breadcrumbs={[{ label: 'Home', to: 'home' }, { label: 'Blog', to: 'blog' }, { label: plain(a.title) }]}
      eyebrow={a.eyebrow}
      title={a.title}
      lede={a.lede}
      date={fmtDate(a.datePublished)}
      dateTime={a.datePublished}
      {...(a.dateModified !== a.datePublished
        ? { updated: fmtDate(a.dateModified), updatedDateTime: a.dateModified }
        : {})}
      readTime={a.readTime}
      toc={toc}
      related={a.related.map(relatedItem)}
    >
      {a.blocks.map(renderBlock)}
      {a.faq.length > 0 && (
        <>
          <h2 id="faq">Questions</h2>
          <FaqList items={a.faq.map((f) => ({ q: plain(f.q), a: <>{f.a.map((p, j) => <p key={j}>{inline(p)}</p>)}</> }))} />
        </>
      )}
    </ArticleLayout>
  );
};

export default Article;
