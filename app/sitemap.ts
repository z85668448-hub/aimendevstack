import type { MetadataRoute } from 'next';
import { DEFAULT_LOCALE, LOCALES } from '@/lib/i18n';
import { getAllPostsMeta } from '@/lib/mdx';
import { buildLocalizedUrl } from '@/lib/seo';
import type { Locale } from '@/types/i18n';

type SitemapLanguageAlternates = Partial<Record<Locale | 'x-default', string>>;

function buildStaticLanguageAlternates(
  pathWithoutLocale: string
): SitemapLanguageAlternates {
  return {
    ar: buildLocalizedUrl('ar', pathWithoutLocale),
    en: buildLocalizedUrl('en', pathWithoutLocale),
    fr: buildLocalizedUrl('fr', pathWithoutLocale),
    'x-default': buildLocalizedUrl(DEFAULT_LOCALE, pathWithoutLocale),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const staticRoutes: readonly {
    path: string;
    changeFrequency: 'daily' | 'weekly' | 'monthly';
    priority: number;
  }[] = [
    { path: '', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/blog', changeFrequency: 'daily', priority: 0.9 },
    { path: '/links', changeFrequency: 'monthly', priority: 0.7 },
  ];

  for (const route of staticRoutes) {
    const languages = buildStaticLanguageAlternates(route.path);

    for (const locale of LOCALES) {
      entries.push({
        url: buildLocalizedUrl(locale, route.path),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {
          languages,
        },
      });
    }
  }

  const slugsByLocale = new Map<string, Set<Locale>>();
  const postsByLocale = new Map<Locale, ReturnType<typeof getAllPostsMeta>>();

  for (const locale of LOCALES) {
    const posts = getAllPostsMeta(locale, { includeDrafts: false });
    postsByLocale.set(locale, posts);

    for (const post of posts) {
      const existing = slugsByLocale.get(post.slug) ?? new Set<Locale>();
      existing.add(locale);
      slugsByLocale.set(post.slug, existing);
    }
  }

  for (const locale of LOCALES) {
    const posts = postsByLocale.get(locale) ?? [];

    for (const post of posts) {
      const availableLocales =
        slugsByLocale.get(post.slug) ?? new Set<Locale>([locale]);
      const postPath = `/blog/${post.slug}`;
      const languages: SitemapLanguageAlternates = {};
      const orderedAvailable: Locale[] = [];

      for (const availableLocale of LOCALES) {
        if (availableLocales.has(availableLocale)) {
          orderedAvailable.push(availableLocale);
          languages[availableLocale] = buildLocalizedUrl(
            availableLocale,
            postPath
          );
        }
      }

      const xDefaultLocale = availableLocales.has(DEFAULT_LOCALE)
        ? DEFAULT_LOCALE
        : (orderedAvailable[0] ?? locale);

      languages['x-default'] = buildLocalizedUrl(xDefaultLocale, postPath);

      const parsedDate = Date.parse(post.date);
      const lastModified = Number.isNaN(parsedDate)
        ? undefined
        : new Date(parsedDate);

      entries.push({
        url: buildLocalizedUrl(locale, postPath),
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.8,
        alternates: {
          languages,
        },
      });
    }
  }

  return entries;
}
