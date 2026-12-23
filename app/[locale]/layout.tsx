import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Cairo, Inter, JetBrains_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import { AdSenseScript } from '@/components/AdSenseScript';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import {
  getDictionary,
  getDirection,
  isValidLocale,
  LOCALES,
} from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types/i18n';
import '@/app/globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams(): Array<{ locale: Locale }> {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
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

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dir = getDirection(locale);
  const dictionary = getDictionary(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      data-theme="light"
      className={`${inter.variable} ${cairo.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-body)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:border focus:border-[var(--focus-ring)] focus:bg-[var(--bg-surface)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--text-heading)] focus:shadow-lg"
        >
          {dictionary.nav.skipToContent}
        </a>

        <Navbar locale={locale} dictionary={dictionary} />

        <main id="main-content" className="min-h-[calc(100vh-8rem)]">
          {children}
        </main>

        <Footer locale={locale} dictionary={dictionary} />
        <AdSenseScript />
        <Analytics />
      </body>
    </html>
  );
}
