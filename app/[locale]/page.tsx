import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Globe,
  Package,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { notFound } from 'next/navigation';
import { ArticleFilterGrid } from '@/components/ArticleFilterGrid';
import { ProductPromoCard } from '@/components/ProductPromoCard';
import { TikTokVideoCard } from '@/components/TikTokVideoCard';
import { getDictionary, isValidLocale, LOCALES } from '@/lib/i18n';
import { getAllPostsMeta, getCategories } from '@/lib/mdx';
import { getFeaturedProducts } from '@/lib/products';
import { buildPageMetadata } from '@/lib/seo';
import { getFeaturedVideos } from '@/lib/videos';
import type { Locale } from '@/types/i18n';

interface LocaleHomePageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams(): Array<{ locale: Locale }> {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleHomePageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const dictionary = getDictionary(locale);

  return buildPageMetadata({
    locale,
    pathWithoutLocale: '',
    title: `${dictionary.site.name} — ${dictionary.site.tagline}`,
    description: dictionary.site.description,
    type: 'website',
  });
}

export default async function LocaleHomePage({ params }: LocaleHomePageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const featuredProducts = getFeaturedProducts();
  const featuredVideos = getFeaturedVideos();
  const posts = getAllPostsMeta(locale);
  const categories = getCategories(locale);

  const videosSectionCopy: Record<
    Locale,
    { eyebrow: string; title: string; subtitle: string; followLabel: string }
  > = {
    ar: {
      eyebrow: 'مقاطع برمجية قصيرة',
      title: 'أبرز شروحات TikTok العملية',
      subtitle:
        'مقاطع قصيرة وسريعة عالية التفاعل حول أدوات الذكاء الاصطناعي وأساسيات الويب — تُحمّل عند النقر فقط للحفاظ على سرعة التصفح.',
      followLabel: 'تابع @aimendev98 على TikTok',
    },
    en: {
      eyebrow: 'Short Coding Clips',
      title: 'Popular Practical TikTok Walkthroughs',
      subtitle:
        'Bite-sized developer clips on AI coding tools and web fundamentals—loaded only when clicked so the blog stays fast.',
      followLabel: 'Follow @aimendev98 on TikTok',
    },
    fr: {
      eyebrow: 'Vidéos courtes de code',
      title: 'Extraits TikTok pratiques les plus appréciés',
      subtitle:
        'Formats courts sur les outils IA et les bases du web — chargés uniquement au clic pour préserver la vitesse du site.',
      followLabel: 'Suivre @aimendev98 sur TikTok',
    },
  };
  const videosCopy = videosSectionCopy[locale];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      {/* Compact Editorial Hero — Reader-First */}
      <section
        aria-labelledby="home-hero-heading"
        className="surface-panel editorial-grid-bg relative overflow-hidden rounded-3xl p-5 text-start sm:p-8 lg:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-20 -top-20 h-60 w-60 rounded-full bg-[var(--ambient-link)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -start-16 h-56 w-56 rounded-full bg-[var(--ambient-cta)] blur-3xl"
        />

        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] px-3.5 py-1 text-xs font-semibold tracking-wide text-[var(--accent-cta-text)]">
              <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{dictionary.site.authorRole}</span>
            </p>

            <h1 id="home-hero-heading" className="fluid-hero mt-4">
              {dictionary.hero.title}
            </h1>

            <p className="fluid-lead mt-3.5 max-w-2xl">
              {dictionary.hero.subtitle}
            </p>

            <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#articles"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-cta)] px-5 py-2.5 text-sm font-semibold text-[var(--text-on-cta)] transition-colors duration-150 hover:bg-[var(--accent-cta-hover)] active:bg-[var(--accent-cta-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:w-auto"
              >
                <BookOpen aria-hidden="true" className="h-4 w-4" />
                <span>{dictionary.hero.primaryCta}</span>
              </a>

              <Link
                href={`/${locale}/blog`}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-heading)] transition-colors duration-150 hover:border-[var(--border-hover-link)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--accent-link)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:w-auto"
              >
                <span>{dictionary.articles.viewAllLabel}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 rtl:rotate-180"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:grid-cols-1">
              <a
                href="#articles"
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-3.5 transition-colors duration-150 hover:border-[var(--border-hover-link)] sm:p-4 lg:flex-row lg:items-center"
              >
                <div className="flex items-center gap-2.5">
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--tint-link-border)] bg-[var(--tint-link-bg)] text-[var(--accent-link)] lg:inline-flex">
                    <BookOpen aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-medium text-[var(--text-body)]">
                    {dictionary.hero.stats.articlesLabel}
                  </span>
                </div>
                <span className="mt-1 font-mono text-lg font-bold text-[var(--text-heading)] transition-colors duration-150 group-hover:text-[var(--accent-link)] lg:mt-0">
                  {posts.length}
                </span>
              </a>

              <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-3.5 sm:p-4 lg:flex-row lg:items-center">
                <div className="flex items-center gap-2.5">
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-heading)] lg:inline-flex">
                    <Globe aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-medium text-[var(--text-body)]">
                    {dictionary.hero.stats.languagesLabel}
                  </span>
                </div>
                <span className="mt-1 font-mono text-lg font-bold text-[var(--text-heading)] lg:mt-0">
                  {LOCALES.length}
                </span>
              </div>

              <a
                href="#products"
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-3.5 transition-colors duration-150 hover:border-[var(--border-hover-cta)] sm:p-4 lg:flex-row lg:items-center"
              >
                <div className="flex items-center gap-2.5">
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] text-[var(--accent-cta-text)] lg:inline-flex">
                    <Package aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-medium text-[var(--text-body)]">
                    {dictionary.hero.stats.productsLabel}
                  </span>
                </div>
                <span className="mt-1 font-mono text-lg font-bold text-[var(--text-heading)] transition-colors duration-150 group-hover:text-[var(--accent-cta-text)] lg:mt-0">
                  {featuredProducts.length}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Content First: Latest Engineering Articles */}
      <section
        id="articles"
        aria-labelledby="latest-articles-heading"
        className="mt-10 sm:mt-14 lg:mt-16"
      >
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl text-start">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-link)] uppercase">
              <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{dictionary.articles.sectionEyebrow}</span>
            </p>
            <h2 id="latest-articles-heading" className="fluid-h2 mt-2">
              {dictionary.articles.sectionTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
              {dictionary.articles.sectionSubtitle}
            </p>
          </div>

          <Link
            href={`/${locale}/blog`}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--accent-cta-text)] transition-colors duration-150 hover:text-[var(--accent-cta-text-hover)]"
          >
            <span>{dictionary.articles.viewAllLabel}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 rtl:rotate-180"
            />
          </Link>
        </div>

        <div className="mt-6 sm:mt-8">
          <ArticleFilterGrid
            posts={posts}
            categories={categories}
            locale={locale}
            allLabel={dictionary.articles.allCategoriesLabel}
            readMoreLabel={dictionary.articles.readMoreLabel}
            emptyLabel={dictionary.articles.noResultsTitle}
            emptyDescription={dictionary.articles.noResultsDescription}
            filterAriaLabel={dictionary.articles.sectionTitle}
            searchPlaceholder={dictionary.articles.searchPlaceholder}
            showFeaturedLead
            headingLevel="h3"
          />
        </div>
      </section>

      {/* Short TikTok Coding Clips (After Articles, Click-to-Load) */}
      {featuredVideos.length > 0 ? (
        <section
          id="videos"
          aria-labelledby="featured-videos-heading"
          className="mt-14 border-t border-[var(--border-subtle)] pt-12 sm:mt-16 sm:pt-14"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl text-start">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-link)] uppercase">
                <PlayCircle aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{videosCopy.eyebrow}</span>
              </p>
              <h2 id="featured-videos-heading" className="fluid-h2 mt-2">
                {videosCopy.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                {videosCopy.subtitle}
              </p>
            </div>

            <a
              href="https://www.tiktok.com/@aimendev98"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--accent-link)] transition-colors duration-150 hover:text-[var(--accent-link-hover)]"
            >
              <span>{videosCopy.followLabel}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 rtl:rotate-180"
              />
            </a>
          </div>

          <div
            className={`mt-6 grid grid-cols-1 gap-5 sm:mt-8 ${
              featuredVideos.length === 3
                ? 'md:grid-cols-2 lg:grid-cols-3'
                : 'md:grid-cols-2'
            }`}
          >
            {featuredVideos.map((video) => (
              <TikTokVideoCard key={video.id} video={video} locale={locale} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Secondary Section (After Articles): Curated Digital Resources */}
      <section
        id="products"
        aria-labelledby="featured-products-heading"
        className="mt-14 border-t border-[var(--border-subtle)] pt-12 sm:mt-20 sm:pt-16"
      >
        <div className="surface-muted rounded-3xl p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl text-start">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-cta-text)] uppercase">
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{dictionary.products.sectionEyebrow}</span>
              </p>
              <h2 id="featured-products-heading" className="fluid-h2 mt-2">
                {dictionary.products.sectionTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                {dictionary.products.sectionSubtitle}
              </p>
            </div>

            <Link
              href={`/${locale}/links`}
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--accent-link)] transition-colors duration-150 hover:text-[var(--accent-link-hover)]"
            >
              <span>{dictionary.products.viewAllLabel}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 rtl:rotate-180"
              />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2">
            {featuredProducts.map((product) => (
              <ProductPromoCard
                key={product.id}
                product={product}
                locale={locale}
                variant="card"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
