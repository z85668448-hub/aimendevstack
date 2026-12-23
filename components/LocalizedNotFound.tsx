'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Home, Terminal } from 'lucide-react';
import { DEFAULT_LOCALE, isValidLocale } from '@/lib/i18n';
import type { Locale, NotFoundDictionary } from '@/types/i18n';

interface LocalizedNotFoundProps {
  messages: Record<Locale, NotFoundDictionary>;
}

function resolveLocaleFromPathname(pathname: string | null): Locale {
  if (!pathname) {
    return DEFAULT_LOCALE;
  }

  const firstSegment = pathname.split('/')[1] ?? '';
  return isValidLocale(firstSegment) ? firstSegment : DEFAULT_LOCALE;
}

export function LocalizedNotFound({ messages }: LocalizedNotFoundProps) {
  const pathname = usePathname();
  const locale = resolveLocaleFromPathname(pathname);
  const copy = messages[locale];

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 sm:py-20">
      <div className="surface-panel w-full rounded-2xl p-6 sm:p-12">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--tint-link-border)] bg-[var(--tint-link-bg)] text-[var(--accent-link)]">
          <Terminal aria-hidden="true" className="h-6 w-6" />
        </div>

        <p className="mt-5 font-mono text-sm font-semibold tracking-widest text-[var(--accent-link)] uppercase">
          {copy.code}
        </p>

        <h1 className="fluid-h2 mt-3 text-[var(--text-heading)]">
          {copy.title}
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
          {copy.description}
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href={`/${locale}`}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-cta)] px-5 py-2.5 text-sm font-semibold text-[var(--text-on-cta)] transition-colors duration-150 hover:bg-[var(--accent-cta-hover)] active:bg-[var(--accent-cta-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:w-auto"
          >
            <Home aria-hidden="true" className="h-4 w-4" />
            <span>{copy.backHomeLabel}</span>
          </Link>

          <Link
            href={`/${locale}/blog`}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-heading)] transition-colors duration-150 hover:border-[var(--border-hover-link)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--accent-link)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:w-auto"
          >
            <BookOpen aria-hidden="true" className="h-4 w-4" />
            <span>{copy.browseBlogLabel}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
