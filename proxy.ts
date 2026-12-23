import { NextResponse, type NextRequest } from 'next/server';
import {
  DEFAULT_LOCALE,
  isValidLocale,
  LOCALE_COOKIE_NAME,
} from '@/lib/i18n';
import type { Locale } from '@/types/i18n';

const EXCLUDED_EXACT_PATHS = new Set<string>([
  '/sitemap.xml',
  '/robots.txt',
  '/ads.txt',
  '/favicon.ico',
  '/icon',
  '/apple-icon',
  '/manifest.webmanifest',
  '/opengraph-image',
  '/twitter-image',
]);

const EXCLUDED_PREFIXES: readonly string[] = [
  '/_next',
  '/_vercel',
  '/api',
  '/icon',
  '/apple-icon',
  '/opengraph-image',
  '/twitter-image',
];

const FILE_EXTENSION_REGEX = /\.[^/]+$/;

function shouldBypassLocaleRedirect(pathname: string): boolean {
  if (EXCLUDED_EXACT_PATHS.has(pathname)) {
    return true;
  }

  for (const prefix of EXCLUDED_PREFIXES) {
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      return true;
    }
  }

  return FILE_EXTENSION_REGEX.test(pathname);
}

function hasLocalePrefix(pathname: string): boolean {
  const firstSegment = pathname.split('/')[1] ?? '';
  return isValidLocale(firstSegment);
}

function parseAcceptLanguage(headerValue: string | null): Locale | null {
  if (!headerValue) {
    return null;
  }

  const candidates = headerValue
    .split(',')
    .map((entry) => {
      const parts = entry.trim().split(';');
      const rawLang = (parts[0] ?? '').trim().toLowerCase();
      const baseLang = rawLang.split('-')[0] ?? '';

      let quality = 1;
      for (const param of parts.slice(1)) {
        const trimmed = param.trim();
        if (trimmed.startsWith('q=')) {
          const parsed = Number.parseFloat(trimmed.slice(2));
          if (!Number.isNaN(parsed)) {
            quality = parsed;
          }
        }
      }

      return { baseLang, quality };
    })
    .sort((a, b) => b.quality - a.quality);

  for (const candidate of candidates) {
    if (isValidLocale(candidate.baseLang)) {
      return candidate.baseLang;
    }
  }

  return null;
}

function detectPreferredLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
  if (cookieLocale && isValidLocale(cookieLocale)) {
    return cookieLocale;
  }

  const headerLocale = parseAcceptLanguage(
    request.headers.get('accept-language')
  );
  if (headerLocale) {
    return headerLocale;
  }

  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  if (shouldBypassLocaleRedirect(pathname) || hasLocalePrefix(pathname)) {
    return NextResponse.next();
  }

  const preferredLocale = detectPreferredLocale(request);
  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname =
    pathname === '/' ? `/${preferredLocale}` : `/${preferredLocale}${pathname}`;

  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: [
    '/((?!_next|_vercel|api|sitemap\\.xml|robots\\.txt|ads\\.txt|favicon\\.ico|icon|apple-icon|manifest\\.webmanifest|opengraph-image|twitter-image|.*\\.[^/]+$).*)',
  ],
};
