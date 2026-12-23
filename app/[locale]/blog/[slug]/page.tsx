import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronDown,
  Clock,
  Link2,
  List,
  Tag,
} from 'lucide-react';
import { notFound } from 'next/navigation';
import { AdSlot } from '@/components/AdSlot';
import { MdxContent } from '@/components/MdxContent';
import { ProductPromoCard } from '@/components/ProductPromoCard';
import { ReadingProgressBar } from '@/components/ReadingProgressBar';
import { getDictionary, isValidLocale, LOCALES } from '@/lib/i18n';
import {
  extractHeadings,
  getAllPostSlugs,
  getAllPostsMeta,
  getAvailableLocalesForSlug,
  getPostBySlug,
} from '@/lib/mdx';
import { getProductById } from '@/lib/products';
import {
  buildArticleJsonLd,
  buildLocalizedUrl,
  buildPageMetadata,
} from '@/lib/seo';
import type {
  MdxAdSlotProps,
  MdxCustomComponents,
  MdxProductPromoCardProps,
} from '@/types/blog';
import type { Locale } from '@/types/i18n';

interface BlogArticlePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

function createBoundProductPromoCard(
  locale: Locale,
  defaultProductId?: string
) {
  return function BoundMdxProductPromoCard({
    productId,
    variant = 'inline',
  }: MdxProductPromoCardProps) {
    return (
      <ProductPromoCard
        productId={productId ?? defaultProductId}
        locale={locale}
        variant={variant}
      />
    );
  };
}

function createBoundAdSlot(locale: Locale) {
  return function BoundMdxAdSlot({
    slot = 'in-article',
    label,
    adSlotId,
  }: MdxAdSlotProps) {
    return (
      <AdSlot
        slot={slot}
        locale={locale}
        label={label}
        adSlotId={adSlotId}
      />
    );
  };
}

function formatArticleDate(rawDate: string, locale: Locale): string {
  const timestamp = Date.parse(rawDate);
  if (Number.isNaN(timestamp)) {
    return rawDate;
  }

  const intlLocale =
    locale === 'ar' ? 'ar-EG' : locale === 'fr' ? 'fr-FR' : 'en-US';

  try {
    return new Intl.DateTimeFormat(intlLocale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(timestamp));
  } catch {
    return rawDate;
  }
}

export function generateStaticParams(): Array<{
  locale: Locale;
  slug: string;
}> {
  const paramsList: Array<{ locale: Locale; slug: string }> = [];

  for (const locale of LOCALES) {
    const slugs = getAllPostSlugs(locale);
    for (const slug of slugs) {
      paramsList.push({ locale, slug });
    }
  }

  return paramsList;
}

const DRAFT_LABELS: Record<Locale, string> = {
  ar: 'مسودة (تظهر في التطوير فقط)',
  en: 'Draft (Dev Only)',
  fr: 'Brouillon (Dev uniquement)',
};

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const post = getPostBySlug(locale, slug);
  if (!post) {
    return {};
  }

  const dictionary = getDictionary(locale);
  const availableLocales = getAvailableLocalesForSlug(post.meta.slug, LOCALES, {
    includeDrafts: post.meta.draft,
  });

  const metadata = buildPageMetadata({
    locale,
    pathWithoutLocale: `/blog/${post.meta.slug}`,
    title: `${post.meta.title} | ${dictionary.site.name}`,
    description: post.meta.description,
    type: 'article',
    publishedTime: post.meta.date,
    section: post.meta.category,
    availableLocales,
  });

  if (post.meta.draft) {
    return {
      ...metadata,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return metadata;
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const post = getPostBySlug(locale, slug);
  if (!post) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const canonicalUrl = buildLocalizedUrl(locale, `/blog/${post.meta.slug}`);
  const articleJsonLd = buildArticleJsonLd(post.meta, canonicalUrl);
  const headings = extractHeadings(post.content);
  const formattedDate = formatArticleDate(post.meta.date, locale);

  const allPosts = getAllPostsMeta(locale);
  const currentIndex = allPosts.findIndex(
    (item) => item.slug === post.meta.slug
  );
  const newerPost =
    currentIndex > 0 ? (allPosts[currentIndex - 1] ?? null) : null;
  const olderPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1
      ? (allPosts[currentIndex + 1] ?? null)
      : null;

  const linkedProduct = post.meta.linkedProductId
    ? getProductById(post.meta.linkedProductId)
    : undefined;

  const mdxCustomComponents: MdxCustomComponents = {
    ProductPromoCard: createBoundProductPromoCard(
      locale,
      post.meta.linkedProductId
    ),
    AdSlot: createBoundAdSlot(locale),
  };

  return (
    <>
      <ReadingProgressBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="mb-6 sm:mb-8">
          <Link
            href={`/${locale}/blog`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-body)] shadow-[var(--shadow-card)] transition-colors duration-150 hover:border-[var(--border-hover-cta)] hover:text-[var(--text-heading)]"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 text-[var(--accent-cta-text)] rtl:rotate-180"
            />
            <span>{dictionary.blogPost.backToBlog}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <article className="min-w-0 text-start lg:col-span-8">
            <header className="border-b border-[var(--border-subtle)] pb-7 sm:pb-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tint-link-border)] bg-[var(--tint-link-bg)] px-3 py-1 text-xs font-medium text-[var(--accent-link)]">
                  <Tag aria-hidden="true" className="h-3 w-3" />
                  <span>{post.meta.category}</span>
                </span>

                {post.meta.draft ? (
                  <span className="inline-flex items-center rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-[var(--text-heading)]">
                    {DRAFT_LABELS[locale]}
                  </span>
                ) : null}

                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-body)]">
                  <Calendar
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[var(--text-body)]"
                  />
                  <time dateTime={post.meta.date}>{formattedDate}</time>
                </span>

                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-body)]">
                  <Clock
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[var(--text-body)]"
                  />
                  <span>{post.meta.readingTime}</span>
                </span>
              </div>

              <h1 className="fluid-h1 mt-5">{post.meta.title}</h1>

              <p className="fluid-lead mt-4">{post.meta.description}</p>
            </header>

            {/* Mobile Collapsible Table of Contents (< lg) */}
            {headings.length > 0 ? (
              <details className="surface-panel group mt-6 rounded-2xl p-4 text-start lg:hidden">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-[var(--text-heading)] [&::-webkit-details-marker]:hidden">
                  <span className="inline-flex items-center gap-2">
                    <List
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--accent-cta-text)]"
                    />
                    <span>{dictionary.blogPost.tableOfContents}</span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--text-body)] transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>

                <nav
                  aria-label={dictionary.blogPost.onThisPage}
                  className="mt-3 border-t border-[var(--border-subtle)] pt-3"
                >
                  <ul className="space-y-1 text-sm">
                    {headings.map((heading) => (
                      <li
                        key={heading.id}
                        className={heading.level === 3 ? 'ps-4' : ''}
                      >
                        <a
                          href={`#${heading.id}`}
                          className="block rounded-md py-2 text-[var(--text-body)] transition-colors duration-150 hover:text-[var(--accent-link)]"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </details>
            ) : null}

            <div className="pt-8">
              <MdxContent
                source={post.content}
                locale={locale}
                customComponents={mdxCustomComponents}
              />
            </div>

            {linkedProduct ? (
              <ProductPromoCard
                product={linkedProduct}
                locale={locale}
                variant="end"
              />
            ) : null}

            <AdSlot slot="leaderboard" locale={locale} />

            {newerPost || olderPost ? (
              <nav
                aria-label={dictionary.footer.navigationTitle}
                className="mt-12 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2"
              >
                {olderPost ? (
                  <Link
                    href={`/${locale}/blog/${olderPost.slug}`}
                    className="surface-card group flex flex-col justify-between rounded-xl p-5 text-start"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-body)]">
                      <ArrowLeft
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-[var(--accent-cta-text)] rtl:rotate-180"
                      />
                      <span>{dictionary.blogPost.previousArticle}</span>
                    </span>
                    <span className="mt-2 font-semibold text-[var(--text-heading)] transition-colors duration-150 group-hover:text-[var(--accent-cta-text)]">
                      {olderPost.title}
                    </span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {newerPost ? (
                  <Link
                    href={`/${locale}/blog/${newerPost.slug}`}
                    className="surface-card group flex flex-col justify-between rounded-xl p-5 text-start sm:text-end"
                  >
                    <span className="inline-flex items-center justify-start gap-1.5 text-xs font-medium text-[var(--text-body)] sm:justify-end">
                      <span>{dictionary.blogPost.nextArticle}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-[var(--accent-cta-text)] rtl:rotate-180"
                      />
                    </span>
                    <span className="mt-2 font-semibold text-[var(--text-heading)] transition-colors duration-150 group-hover:text-[var(--accent-cta-text)]">
                      {newerPost.title}
                    </span>
                  </Link>
                ) : null}
              </nav>
            ) : null}
          </article>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              {/* Desktop Sticky Table of Contents (lg+) */}
              {headings.length > 0 ? (
                <details
                  open
                  className="surface-panel group hidden rounded-2xl p-5 text-start lg:block"
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-[var(--text-heading)] [&::-webkit-details-marker]:hidden">
                    <span className="inline-flex items-center gap-2">
                      <List
                        aria-hidden="true"
                        className="h-4 w-4 text-[var(--accent-cta-text)]"
                      />
                      <span>{dictionary.blogPost.tableOfContents}</span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--text-body)] transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>

                  <nav
                    aria-label={dictionary.blogPost.onThisPage}
                    className="mt-3 border-t border-[var(--border-subtle)] pt-3"
                  >
                    <ul className="space-y-1.5 text-sm">
                      {headings.map((heading) => (
                        <li
                          key={heading.id}
                          className={heading.level === 3 ? 'ps-4' : ''}
                        >
                          <a
                            href={`#${heading.id}`}
                            className="block rounded-md py-1.5 text-[var(--text-body)] transition-colors duration-150 hover:text-[var(--accent-link)]"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </details>
              ) : null}

              <div className="surface-panel rounded-2xl p-5 text-start">
                <p className="text-xs font-semibold tracking-wider text-[var(--accent-cta-text)] uppercase">
                  {dictionary.linksHub.eyebrow}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                  {dictionary.linksHub.subtitle}
                </p>
                <Link
                  href={`/${locale}/links`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] px-4 py-2 text-xs font-semibold text-[var(--accent-cta-text)] transition-colors duration-150 hover:border-[var(--border-hover-cta)]"
                >
                  <Link2 aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{dictionary.nav.links}</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
