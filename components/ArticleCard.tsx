import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import type { BlogPostMeta } from '@/types/blog';
import type { Dictionary, Locale } from '@/types/i18n';

export interface ArticleCardProps {
  post: BlogPostMeta;
  locale: Locale;
  dictionary?: Dictionary;
  readMoreLabel?: string;
  featured?: boolean;
  headingLevel?: 'h2' | 'h3';
}

function formatPostDate(rawDate: string, locale: Locale): string {
  const timestamp = Date.parse(rawDate);
  if (Number.isNaN(timestamp)) {
    return rawDate;
  }

  const intlLocale =
    locale === 'ar' ? 'ar-EG' : locale === 'fr' ? 'fr-FR' : 'en-US';

  try {
    return new Intl.DateTimeFormat(intlLocale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(timestamp));
  } catch {
    return rawDate;
  }
}

const DRAFT_CARD_LABELS: Record<Locale, string> = {
  ar: 'مسودة',
  en: 'Draft',
  fr: 'Brouillon',
};

const FEATURED_ARTICLE_LABELS: Record<Locale, string> = {
  ar: 'أحدث دليل تقني',
  en: 'Featured Guide',
  fr: 'Article à la une',
};

export function ArticleCard({
  post,
  locale,
  dictionary,
  readMoreLabel,
  featured = false,
  headingLevel = 'h3',
}: ArticleCardProps) {
  const articleHref = `/${locale}/blog/${post.slug}`;
  const formattedDate = formatPostDate(post.date, locale);
  const resolvedReadMoreLabel =
    readMoreLabel ?? dictionary?.articles.readMoreLabel ?? 'Read article';
  const HeadingTag = headingLevel;

  if (featured) {
    return (
      <article className="surface-card group relative overflow-hidden rounded-2xl p-6 text-start sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-[var(--ambient-link)] blur-3xl transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] px-3 py-0.5 text-xs font-semibold text-[var(--accent-cta-text)]">
                <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{FEATURED_ARTICLE_LABELS[locale]}</span>
              </span>

              <span className="inline-flex items-center rounded-full border border-[var(--tint-link-border)] bg-[var(--tint-link-bg)] px-3 py-0.5 text-xs font-medium text-[var(--accent-link)]">
                {post.category}
              </span>

              {post.draft ? (
                <span className="inline-flex items-center rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-[var(--text-heading)]">
                  {DRAFT_CARD_LABELS[locale]}
                </span>
              ) : null}
            </div>

            <HeadingTag className="mt-4 text-xl font-bold leading-snug text-[var(--text-heading)] transition-colors duration-150 group-hover:text-[var(--accent-cta-text)] sm:text-2xl">
              <Link
                href={articleHref}
                className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                {post.title}
              </Link>
            </HeadingTag>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
              {post.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[var(--text-body)]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                <time dateTime={post.date}>{formattedDate}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{post.readingTime}</span>
              </span>
            </div>
          </div>

          <div className="shrink-0">
            <Link
              href={articleHref}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-cta)] px-5 py-2.5 text-sm font-semibold text-[var(--text-on-cta)] transition-colors duration-150 hover:bg-[var(--accent-cta-hover)] active:bg-[var(--accent-cta-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] lg:w-auto"
            >
              <span>{resolvedReadMoreLabel}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="surface-card group flex h-full flex-col justify-between rounded-2xl p-5 text-start sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-[var(--tint-link-border)] bg-[var(--tint-link-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent-link)]">
              {post.category}
            </span>

            {post.draft ? (
              <span className="inline-flex items-center rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-[var(--text-heading)]">
                {DRAFT_CARD_LABELS[locale]}
              </span>
            ) : null}
          </div>

          <span className="inline-flex items-center gap-1 text-xs text-[var(--text-body)]">
            <Clock aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{post.readingTime}</span>
          </span>
        </div>

        <HeadingTag className="mt-4 text-lg font-semibold leading-snug text-[var(--text-heading)] transition-colors duration-150 group-hover:text-[var(--accent-cta-text)]">
          <Link
            href={articleHref}
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            {post.title}
          </Link>
        </HeadingTag>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-body)]">
          {post.description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5">
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-body)]">
          <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
          <time dateTime={post.date}>{formattedDate}</time>
        </span>

        <Link
          href={articleHref}
          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-[var(--accent-cta-text)] transition-colors duration-150 hover:text-[var(--accent-cta-text-hover)]"
        >
          <span>{resolvedReadMoreLabel}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}
