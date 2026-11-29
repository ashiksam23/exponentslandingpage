import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Page } from '../../types';
import { BLOG_IMAGES, SITE_CONFIG } from '../../constants';
import seoRoutes from '../../seo/routes.json';
import { PageHeader } from '../layout/PageHeader';
import { Card } from '../ui/Card';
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
  image: { src: string; width: number; height: number; alt: string; position?: string };
}

const POSTS: PostCard[] = [
  {
    to: 'post-sovereignty',
    title: "Operational Sovereignty: The Founder's Guide to Administrative Freedom",
    excerpt:
      'Stop being the bottleneck. What operational sovereignty means, why hiring alone does not fix it, and how to get your attention back from admin.',
    date: 'Jan 24, 2026',
    dateTime: '2026-01-24',
    readTime: '12 min read',
    category: 'Strategy',
    image: {
      ...BLOG_IMAGES['operational-sovereignty'],
      alt: 'Red and black infinity symbol made of circuit traces, with a gear in each loop',
    },
  },
  {
    to: 'post-cos',
    title: 'The New Chief of Staff: How AI Is Redefining Executive Support',
    excerpt:
      'What an AI Chief of Staff actually does, where people still matter, and how AI plus human review changes executive support for founders.',
    date: 'Jan 24, 2026',
    dateTime: '2026-01-24',
    readTime: '10 min read',
    category: 'AI leverage',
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
    title: 'The Operational Sovereignty Blueprint',
    excerpt: seoDescription('blueprint'),
  },
  {
    to: 'cockpit-rule',
    label: 'Interactive framework',
    title: 'The Cockpit Rule',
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
        title="Blog"
        lede="Practical plays for founders who want their time back: AI leverage, delegation and operating systems."
      />

      <div className="mx-auto w-full max-w-content px-6 py-16 md:py-24">
        {/* Featured */}
        <Reveal>
          <Link
            to={featured.to}
            className="group grid overflow-hidden rounded border border-line bg-surface transition-colors duration-base ease-premium hover:border-line-strong lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2 lg:aspect-auto lg:min-h-[440px] lg:border-b-0 lg:border-r">
              <img
                src={featured.image.src}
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
              <h2 className="text-h3 text-fg">Want this done for you?</h2>
              <p className="mt-2 max-w-[56ch] text-body text-muted">
                We run inbox, calendar, content and finance ops for founders. From {SITE_CONFIG.priceFrom}.
              </p>
            </div>
            <CtaLink source="blog" className="shrink-0" />
          </Card>
        </Reveal>
      </div>
    </>
  );
};
