import type { Metadata } from 'next';
import { BookOpen, Layers } from 'lucide-react';
import { notFound } from 'next/navigation';
import { ArticleFilterGrid } from '@/components/ArticleFilterGrid';
import { getDictionary, isValidLocale, LOCALES } from '@/lib/i18n';
import { getAllPostsMeta, getCategories } from '@/lib/mdx';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types/i18n';

interface BlogIndexPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams(): Array<{ locale: Locale }> {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: BlogIndexPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const dictionary = getDictionary(locale);

  return buildPageMetadata({
    locale,
    pathWithoutLocale: '/blog',
    title: `${dictionary.articles.sectionTitle} | ${dictionary.site.name}`,
    description: dictionary.articles.sectionSubtitle,
    type: 'website',
  });
}

export default async function BlogIndexPage({ params }: BlogIndexPageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const posts = getAllPostsMeta(locale);
  const categories = getCategories(locale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <header className="max-w-3xl text-start">
        <p className="inline-flex items-center gap-2 rounded-full border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] px-3.5 py-1 text-xs font-semibold tracking-wide text-[var(--accent-cta-text)]">
          <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
          <span>{dictionary.articles.sectionEyebrow}</span>
        </p>

        <h1 className="fluid-h1 mt-4">{dictionary.articles.sectionTitle}</h1>

        <p className="fluid-lead mt-4">{dictionary.articles.sectionSubtitle}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[var(--text-body)]">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[var(--text-heading)] shadow-[var(--shadow-card)]">
            <Layers
              aria-hidden="true"
              className="h-3.5 w-3.5 text-[var(--accent-cta-text)]"
            />
            <span>
              {posts.length} {dictionary.articles.countLabel}
            </span>
          </span>
        </div>
      </header>

      <section
        aria-label={dictionary.articles.sectionTitle}
        className="mt-10 border-t border-[var(--border-subtle)] pt-10"
      >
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
          headingLevel="h2"
        />
      </section>
    </div>
  );
}
