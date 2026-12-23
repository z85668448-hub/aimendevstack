import type { Metadata } from 'next';
import { DEFAULT_LOCALE, getDictionary, LOCALES } from '@/lib/i18n';
import type { ArticleJsonLd, BlogPostMeta } from '@/types/blog';
import type { Locale } from '@/types/i18n';
import type {
  AlternateLanguagesMap,
  BuildPageMetadataOptions,
  PageAlternates,
} from '@/types/seo';

export type {
  AlternateLanguagesMap,
  BuildPageMetadataOptions,
  PageAlternates,
} from '@/types/seo';

export const DEFAULT_OG_IMAGE_PATH = '/images/aimen-dev-stack-og.jpg';
export const DEFAULT_OG_IMAGE_WIDTH = 1024;
export const DEFAULT_OG_IMAGE_HEIGHT = 768;

const DEFAULT_GOOGLE_VERIFICATIONS: readonly string[] = [
  'U5QfcOVUJjUmA9HROqhzhIdrxyE0MNDXqTCpRD9w3cw',
  'hJ-5fsI-OhFz5zW6pRXCmGN0vKLzn21STMdAzk77_yw',
];

function resolveGoogleVerifications(): string[] {
  const fromEnv = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.split(',')
    .map((token) => token.trim())
    .filter(Boolean);

  const tokens =
    fromEnv && fromEnv.length > 0 ? fromEnv : [...DEFAULT_GOOGLE_VERIFICATIONS];

  return Array.from(new Set(tokens));
}

const GOOGLE_SITE_VERIFICATIONS = resolveGoogleVerifications();

const LOCAL_FALLBACK_URL = 'http://localhost:3000';

function normalizeOrigin(rawValue: string | undefined): string | null {
  const trimmed = rawValue?.trim();
  if (!trimmed) {
    return null;
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (
      parsed.hostname.toLowerCase() === 'example.com' ||
      parsed.hostname.toLowerCase().endsWith('.example.com')
    ) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export function resolveSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ];

  for (const candidate of candidates) {
    const normalized = normalizeOrigin(candidate);
    if (normalized) {
      return normalized;
    }
  }

  return LOCAL_FALLBACK_URL;
}

export const SITE_URL = resolveSiteUrl();

const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  ar: 'ar_AR',
  en: 'en_US',
  fr: 'fr_FR',
};

function normalizePathWithoutLocale(pathWithoutLocale: string): string {
  if (!pathWithoutLocale || pathWithoutLocale === '/') {
    return '';
  }

  return pathWithoutLocale.startsWith('/')
    ? pathWithoutLocale
    : `/${pathWithoutLocale}`;
}

export function buildAbsoluteUrl(pathname: string): string {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SITE_URL}${normalizedPath}`;
}

export function buildLocalizedUrl(
  locale: Locale,
  pathWithoutLocale: string
): string {
  const normalizedPath = normalizePathWithoutLocale(pathWithoutLocale);
  return `${SITE_URL}/${locale}${normalizedPath}`;
}

export function buildAlternates(
  locale: Locale,
  pathWithoutLocale: string,
  availableLocales: readonly Locale[] = LOCALES
): PageAlternates {
  const normalizedPath = normalizePathWithoutLocale(pathWithoutLocale);
  const resolvedLocales: Locale[] =
    availableLocales.length > 0 ? [...availableLocales] : [locale];

  if (!resolvedLocales.includes(locale)) {
    resolvedLocales.push(locale);
  }

  const languages: AlternateLanguagesMap = {};
  for (const availableLocale of LOCALES) {
    if (resolvedLocales.includes(availableLocale)) {
      languages[availableLocale] = `${SITE_URL}/${availableLocale}${normalizedPath}`;
    }
  }

  const xDefaultLocale = resolvedLocales.includes(DEFAULT_LOCALE)
    ? DEFAULT_LOCALE
    : (resolvedLocales[0] ?? locale);

  languages['x-default'] = `${SITE_URL}/${xDefaultLocale}${normalizedPath}`;

  return {
    canonical: `${SITE_URL}/${locale}${normalizedPath}`,
    languages,
  };
}

export function buildPageMetadata(options: BuildPageMetadataOptions): Metadata {
  const {
    locale,
    pathWithoutLocale,
    title,
    description,
    type = 'website',
    publishedTime,
    section,
    availableLocales = LOCALES,
    imagePath = DEFAULT_OG_IMAGE_PATH,
  } = options;

  const dictionary = getDictionary(locale);
  const alternates = buildAlternates(
    locale,
    pathWithoutLocale,
    availableLocales
  );
  const alternateOpenGraphLocales = availableLocales
    .filter((item) => item !== locale)
    .map((item) => OPEN_GRAPH_LOCALES[item]);

  const ogImageUrl = buildAbsoluteUrl(imagePath);
  const ogImageAlt = title.includes(dictionary.site.name)
    ? title
    : `${dictionary.site.name} — ${title}`;
  const sharedImage = {
    url: ogImageUrl,
    width: DEFAULT_OG_IMAGE_WIDTH,
    height: DEFAULT_OG_IMAGE_HEIGHT,
    alt: ogImageAlt,
  };

  const openGraphBase = {
    title,
    description,
    url: alternates.canonical,
    siteName: dictionary.site.name,
    locale: OPEN_GRAPH_LOCALES[locale],
    alternateLocale: alternateOpenGraphLocales,
    images: [sharedImage],
  };

  const openGraph: Metadata['openGraph'] =
    type === 'article'
      ? {
          ...openGraphBase,
          type: 'article',
          publishedTime,
          section,
          authors: [dictionary.site.authorName],
        }
      : {
          ...openGraphBase,
          type: 'website',
        };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates,
    verification: {
      google: GOOGLE_SITE_VERIFICATIONS,
    },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildArticleJsonLd(
  post: BlogPostMeta,
  url: string,
  imagePath: string = DEFAULT_OG_IMAGE_PATH
): ArticleJsonLd {
  const dictionary = getDictionary(post.locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: buildAbsoluteUrl(imagePath),
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: post.locale,
    articleSection: post.category,
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Person',
      name: dictionary.site.authorName,
      url: buildLocalizedUrl(post.locale, '/links'),
    },
    publisher: {
      '@type': 'Organization',
      name: dictionary.site.name,
      url: SITE_URL,
    },
  };
}
