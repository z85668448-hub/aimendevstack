'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';
import {
  isValidLocale,
  LOCALE_COOKIE_NAME,
  LOCALE_LABELS,
  LOCALES,
} from '@/lib/i18n';
import type { Locale } from '@/types/i18n';

export interface LanguageSwitcherProps {
  currentLocale: Locale;
  label: string;
}

const LOCALE_SHORT_CODES: Record<Locale, string> = {
  ar: 'AR',
  en: 'EN',
  fr: 'FR',
};

function buildSwitchedPath(pathname: string, targetLocale: Locale): string {
  const safePath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const segments = safePath.split('/');
  const leadingSegment = segments[1] ?? '';

  if (isValidLocale(leadingSegment)) {
    segments[1] = targetLocale;
    return segments.join('/') || `/${targetLocale}`;
  }

  return safePath === '/'
    ? `/${targetLocale}`
    : `/${targetLocale}${safePath}`;
}

function persistLocaleCookie(targetLocale: Locale): void {
  if (typeof document === 'undefined') {
    return;
  }
  document.cookie = `${LOCALE_COOKIE_NAME}=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;
}

export function LanguageSwitcher({
  currentLocale,
  label,
}: LanguageSwitcherProps) {
  const pathname = usePathname() ?? `/${currentLocale}`;
  const router = useRouter();

  const handleSelectLocale = (targetLocale: Locale): void => {
    if (targetLocale === currentLocale) {
      return;
    }

    persistLocaleCookie(targetLocale);

    const nextPath = buildSwitchedPath(pathname, targetLocale);
    const search =
      typeof window !== 'undefined' ? window.location.search : '';
    const hash = typeof window !== 'undefined' ? window.location.hash : '';

    router.push(`${nextPath}${search}${hash}`);
  };

  return (
    <div
      role="group"
      aria-label={label}
      dir="ltr"
      className="inline-flex h-11 shrink-0 items-center gap-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 sm:gap-1 sm:p-1"
    >
      <Globe
        aria-hidden="true"
        className="ms-1.5 me-0.5 hidden h-3.5 w-3.5 text-[var(--text-body)] sm:block"
      />
      {LOCALES.map((localeItem, index) => {
        const isActive = localeItem === currentLocale;
        return (
          <span key={localeItem} className="inline-flex h-full items-center">
            {index > 0 ? (
              <span
                aria-hidden="true"
                className="mx-0 select-none text-[10px] text-[var(--border-strong)] sm:mx-0.5"
              >
                |
              </span>
            ) : null}
            <button
              type="button"
              onClick={() => handleSelectLocale(localeItem)}
              aria-current={isActive ? 'true' : undefined}
              aria-label={`${label}: ${LOCALE_LABELS[localeItem]}`}
              title={LOCALE_LABELS[localeItem]}
              className={`inline-flex h-full min-w-[26px] cursor-pointer items-center justify-center rounded-md px-1 font-mono text-[11px] transition-colors duration-150 sm:min-w-[34px] sm:px-2 sm:text-xs ${
                isActive
                  ? 'border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] font-semibold text-[var(--accent-cta-text)]'
                  : 'border border-transparent font-medium text-[var(--text-body)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-heading)]'
              }`}
            >
              {LOCALE_SHORT_CODES[localeItem]}
            </button>
          </span>
        );
      })}
    </div>
  );
}
