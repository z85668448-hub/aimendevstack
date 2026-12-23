'use client';

import { useState } from 'react';
import { Filter, Search, X } from 'lucide-react';
import { ArticleCard } from '@/components/ArticleCard';
import type { BlogPostMeta } from '@/types/blog';
import type { Locale } from '@/types/i18n';

export interface ArticleFilterGridProps {
  posts: readonly BlogPostMeta[];
  categories: readonly string[];
  locale: Locale;
  allLabel: string;
  readMoreLabel: string;
  emptyLabel: string;
  emptyDescription?: string;
  filterAriaLabel?: string;
  searchPlaceholder?: string;
  showFeaturedLead?: boolean;
  headingLevel?: 'h2' | 'h3';
}

const ALL_CATEGORY_KEY = '__all__';

const CLEAR_SEARCH_LABELS: Record<Locale, string> = {
  ar: 'مسح البحث',
  en: 'Clear search',
  fr: 'Effacer la recherche',
};

export function ArticleFilterGrid({
  posts,
  categories,
  locale,
  allLabel,
  readMoreLabel,
  emptyLabel,
  emptyDescription,
  filterAriaLabel,
  searchPlaceholder,
  showFeaturedLead = true,
  headingLevel = 'h3',
}: ArticleFilterGridProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<string>(ALL_CATEGORY_KEY);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === ALL_CATEGORY_KEY ||
      post.category === selectedCategory;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.description.toLowerCase().includes(normalizedQuery) ||
      post.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const shouldRenderFeaturedLead =
    showFeaturedLead &&
    selectedCategory === ALL_CATEGORY_KEY &&
    normalizedQuery.length === 0 &&
    filteredPosts.length >= 2;

  const leadPost = shouldRenderFeaturedLead ? filteredPosts[0] : undefined;
  const gridPosts = shouldRenderFeaturedLead
    ? filteredPosts.slice(1)
    : filteredPosts;

  const gridColumnsClass =
    gridPosts.length === 2
      ? 'grid-cols-1 gap-5 md:grid-cols-2'
      : 'grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="space-y-6 sm:space-y-7">
      {categories.length > 0 || searchPlaceholder ? (
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
          {categories.length > 0 ? (
            <div
              role="group"
              aria-label={filterAriaLabel ?? allLabel}
              className="flex flex-wrap items-center gap-2"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)]"
              >
                <Filter className="h-4 w-4" />
              </span>

              <button
                type="button"
                aria-pressed={selectedCategory === ALL_CATEGORY_KEY}
                onClick={() => setSelectedCategory(ALL_CATEGORY_KEY)}
                className={`inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                  selectedCategory === ALL_CATEGORY_KEY
                    ? 'border-[var(--accent-cta)] bg-[var(--accent-cta)] text-[var(--text-on-cta)] hover:bg-[var(--accent-cta-hover)] active:bg-[var(--accent-cta-active)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:border-[var(--border-hover-cta)] hover:text-[var(--text-heading)] active:bg-[var(--bg-surface-elevated)]'
                }`}
              >
                {allLabel}
              </button>

              {categories.map((category) => {
                const isSelected = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                      isSelected
                        ? 'border-[var(--accent-cta)] bg-[var(--accent-cta)] text-[var(--text-on-cta)] hover:bg-[var(--accent-cta-hover)] active:bg-[var(--accent-cta-active)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:border-[var(--border-hover-cta)] hover:text-[var(--text-heading)] active:bg-[var(--bg-surface-elevated)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          ) : null}

          {searchPlaceholder ? (
            <div className="relative w-full lg:w-72 xl:w-80">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-body)]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="min-h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 ps-10 pe-9 text-sm text-[var(--text-heading)] shadow-[var(--shadow-card)] placeholder:text-[var(--text-body)] focus:border-[var(--accent-link)] focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={CLEAR_SEARCH_LABELS[locale]}
                  className="absolute end-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[var(--text-body)] transition-colors duration-150 hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-heading)]"
                >
                  <X aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      {filteredPosts.length > 0 ? (
        <div className="space-y-5 sm:space-y-6">
          {leadPost ? (
            <ArticleCard
              post={leadPost}
              locale={locale}
              readMoreLabel={readMoreLabel}
              featured
              headingLevel={headingLevel}
            />
          ) : null}

          {gridPosts.length > 0 ? (
            <div className={`grid ${gridColumnsClass}`}>
              {gridPosts.map((post) => (
                <ArticleCard
                  key={post.slug}
                  post={post}
                  locale={locale}
                  readMoreLabel={readMoreLabel}
                  headingLevel={headingLevel}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <div className="surface-panel rounded-2xl p-10 text-center">
          <h3 className="text-lg font-semibold text-[var(--text-heading)]">
            {emptyLabel}
          </h3>
          {emptyDescription ? (
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-body)]">
              {emptyDescription}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
