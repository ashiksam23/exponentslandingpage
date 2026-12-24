import { LIVE_ARTICLES } from 'virtual:articles';
import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Page } from '../../types';
import { BLOG_IMAGES } from '../../constants';
import seoRoutes from '../../seo/routes.json';
import { PageHeader } from '../layout/PageHeader';
import { Card } from '../ui/Card';
import { buttonClasses } from '../ui/Button';
import { CtaLink } from '../ui/CtaLink';
import { Link } from '../ui/Link';
import { Reveal, revealDelay } from '../ui/Reveal';

interface BlogProps {
  onNavigate?: (page: Page) => void;
}

interface PostCard {
  to: Page;
  title: string;
  excerpt: string;
  date: string;
  dateTime: string;
  readTime: string;
  category: string;
  image: { src: string; srcSet: string; width: number; height: number; alt: string; position?: string };
}

const POSTS: PostCard[] = [
  {
    to: 'post-sovereignty',
    title: 'Operational sovereignty: how to make your firm less owner-dependent',
    excerpt:
      "Why owner-dependent firms stall, why hiring alone doesn't fix it, and how tested engines with human approval take the owner out of the relay without losing control.",
    date: 'Jan 24, 2026',
    dateTime: '2026-01-24',
    readTime: '12 min read',
    category: 'Firm operations',
    image: {
      ...BLOG_IMAGES['operational-sovereignty'],
      alt: 'Red and black infinity symbol made of circuit traces, with a gear in each loop',
    },
  },
  {
    to: 'post-cos',
    title: 'AI chief of staff vs executive assistant: what each actually does',
    excerpt:
      'What an AI chief of staff does compared with an executive assistant, where people still matter, and how a managed inbox-and-calendar system differs from a self-serve app.',
    date: 'Jan 24, 2026',
    dateTime: '2026-01-24',
    readTime: '10 min read',
    category: 'Executive office',
    image: {
      ...BLOG_IMAGES['ai-chief-of-staff'],
      alt: 'Profile of a human head drawn as glowing red circuit lines on a dark background',
      position: 'center 35%',
    },
  },
];

const seoDescription = (page: Page): string =>
  (seoRoutes as { page: string; description: string }[]).find((r) => r.page === page)?.description ?? '';

const GUIDES: { to: Page; title: string; label: string; excerpt: string }[] = [
  {
    to: 'blueprint',
    label: 'Guide',
    title: 'The blueprint: systemise a professional-services firm with AI agents',
    excerpt: seoDescription('blueprint'),
  },
  {
    to: 'cockpit-rule',
    label: 'Interactive framework',
    title: 'The Cockpit Rule: a human-in-the-loop framework',
    excerpt: seoDescription('cockpit-rule'),
  },
];

const PostMeta: React.FC<{ post: PostCard }> = ({ post }) => (
  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-subtle">
    <span className="text-muted">{post.category}</span>
    <span aria-hidden="true" className="text-line-strong">
      ·
    </span>
    <time dateTime={post.dateTime}>{post.date}</time>
    <span aria-hidden="true" className="text-line-strong">
      ·
    </span>
    <span>{post.readTime}</span>
  </p>
);

const ReadMore: React.FC<{ label?: string }> = ({ label = 'Read article' }) => (
  <span className="mt-6 inline-flex items-center gap-1.5 text-small font-medium text-fg">
    {label}
    <ArrowRight
      aria-hidden="true"
      className="h-4 w-4 transition-transform duration-fast ease-premium group-hover:translate-x-0.5"
    />
  </span>
);

export const Blog: React.FC<BlogProps> = () => {
  const [featured, ...rest] = POSTS;

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: 'home' }, { label: 'Blog' }]}
        eyebrow="Resources"
        title="Guides on AI agents for accounting and professional-services firms"
        lede="Practical guides for accounting, CA and CPA firms, other professional-services firms and SMEs: what to hand to AI agents, how the work is checked, and who approves it."
      />

      <div className="mx-auto w-full max-w-content px-6 py-16 md:py-24">
        {/* Markdown articles (content/articles), newest first; scheduled ones appear on their date */}
        {LIVE_ARTICLES.length > 0 && (
          <section aria-labelledby="blog-handover" className="mb-20">
            <h2 id="blog-handover" className="text-h3 text-fg">
              App handover guides
            </h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {LIVE_ARTICLES.map((a, i) => (
                <Reveal as="li" key={a.page} delay={revealDelay(i)}>
                  <Link
                    to={a.page}
                    className="group flex h-full flex-col rounded border border-line bg-surface p-6 transition-colors duration-base ease-premium hover:border-line-strong md:p-8"
                  >
                    <p className="eyebrow">{a.eyebrow}</p>
                    <h3 className="mt-4 text-h3 text-fg">{a.title}</h3>
                    <p className="mt-3 text-body text-muted">{a.description}</p>
                    <p className="mt-4 text-small text-subtle">
                      <time dateTime={a.datePublished}>{a.datePublished}</time> · {a.readTime}
                    </p>
                    <div className="mt-auto">
                      <ReadMore label="Read the guide" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </section>
        )}

        {/* Featured */}
        <Reveal>
          <Link
            to={featured.to}
            className="group grid overflow-hidden rounded border border-line bg-surface transition-colors duration-base ease-premium hover:border-line-strong lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2 lg:aspect-auto lg:min-h-[440px] lg:border-b-0 lg:border-r">
              <img
                src={featured.image.src}
                srcSet={featured.image.srcSet}
                sizes="(min-width: 1200px) 576px, (min-width: 1024px) 50vw, calc(100vw - 3rem)"
                width={featured.image.width}
                height={featured.image.height}
                alt={featured.image.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-slow ease-premium group-hover:scale-[1.02]"
                style={{ objectPosition: featured.image.position ?? 'center' }}
              />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
              <p className="eyebrow">Featured</p>
              <h2 className="mt-4 text-balance text-h2 text-fg">{featured.title}</h2>
              <p className="mt-4 max-w-[52ch] text-body-lg text-muted">{featured.excerpt}</p>
              <div className="mt-6">
                <PostMeta post={featured} />
              </div>
              <ReadMore />
            </div>
          </Link>
        </Reveal>

        {/* Latest */}
        {rest.length > 0 && (
          <section aria-labelledby="blog-latest" className="mt-20">
            <h2 id="blog-latest" className="text-h3 text-fg">
              Latest
            </h2>
            <ul className={`mt-6 grid gap-4 ${rest.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {rest.map((post, i) => (
                <Reveal as="li" key={post.to} delay={revealDelay(i)}>
                  <Link
                    to={post.to}
                    className={`group flex h-full flex-col overflow-hidden rounded border border-line bg-surface transition-colors duration-base ease-premium hover:border-line-strong ${rest.length === 1 ? 'md:flex-row' : ''}`}
                  >
                    <div
                      className={`overflow-hidden border-b border-line bg-surface-2 ${rest.length === 1 ? 'md:w-2/5 md:shrink-0 md:border-b-0 md:border-r' : ''}`}
                    >
                      <img
                        src={post.image.src}
                        srcSet={post.image.srcSet}
                        sizes="(min-width: 1200px) 576px, (min-width: 768px) 50vw, calc(100vw - 3rem)"
                        width={post.image.width}
                        height={post.image.height}
                        alt={post.image.alt}
                        loading="lazy"
                        decoding="async"
                        className={`aspect-[16/9] w-full object-cover transition-transform ${rest.length === 1 ? 'md:h-full' : ''} duration-slow ease-premium group-hover:scale-[1.02]`}
                        style={{ objectPosition: post.image.position ?? 'center' }}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 md:p-8">
                      <PostMeta post={post} />
                      <h3 className="mt-3 text-balance text-h3 text-fg">{post.title}</h3>
                      <p className="mt-3 text-body text-muted">{post.excerpt}</p>
                      <div className="mt-auto">
                        <ReadMore />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </section>
        )}

        {/* Guides */}
        <section aria-labelledby="blog-guides" className="mt-20">
          <h2 id="blog-guides" className="text-h3 text-fg">
            Guides
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {GUIDES.map((guide, i) => (
              <Reveal as="li" key={guide.to} delay={revealDelay(i)}>
                <Link
                  to={guide.to}
                  className="group flex h-full flex-col rounded border border-line bg-surface p-6 transition-colors duration-base ease-premium hover:border-line-strong md:p-8"
                >
                  <p className="eyebrow">{guide.label}</p>
                  <h3 className="mt-4 text-h3 text-fg">{guide.title}</h3>
                  <p className="mt-3 text-body text-muted">{guide.excerpt}</p>
                  <div className="mt-auto">
                    <ReadMore label={guide.to === 'cockpit-rule' ? 'Try the framework' : 'Read the guide'} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <Reveal className="mt-20">
          <Card className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-h3 text-fg">Want this installed in your firm?</h2>
              <p className="mt-2 max-w-[56ch] text-body text-muted">
                We design, install and run AI agent systems for professional-services firms and SMEs. Pricing is in a
                written proposal after a free first check.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link to="how-we-work" className={buttonClasses({ variant: 'outline' })}>
                See how we work
              </Link>
              <CtaLink source="blog" />
            </div>
          </Card>
        </Reveal>
      </div>
    </>
  );
};
