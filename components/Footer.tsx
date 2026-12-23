import Link from 'next/link';
import { ArrowUpRight, Terminal } from 'lucide-react';
import { LOCALE_LABELS, LOCALES } from '@/lib/i18n';
import type { Dictionary, Locale } from '@/types/i18n';

export interface FooterProps {
  locale: Locale;
  dictionary: Dictionary;
}

const LOCALE_BADGE_CODES: Record<Locale, string> = {
  ar: 'AR',
  en: 'EN',
  fr: 'FR',
};

export function Footer({ locale, dictionary }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: `/${locale}`, label: dictionary.nav.home },
    { href: `/${locale}/blog`, label: dictionary.nav.blog },
    { href: `/${locale}/links`, label: dictionary.nav.links },
  ] as const;

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="text-start md:col-span-5">
            <Link
              href={`/${locale}`}
              className="inline-flex min-h-11 items-center gap-2.5 text-[var(--text-heading)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] text-[var(--accent-cta-text)]">
                <Terminal aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="text-base font-semibold tracking-tight">
                {dictionary.site.name}
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-body)]">
              {dictionary.footer.description}
            </p>
          </div>

          <div className="text-start md:col-span-4">
            <h2 className="text-xs font-semibold tracking-wider text-[var(--text-heading)] uppercase">
              {dictionary.footer.navigationTitle}
            </h2>
            <nav
              aria-label={dictionary.footer.navigationTitle}
              className="mt-3"
            >
              <ul className="space-y-1">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm text-[var(--text-body)] transition-colors duration-150 hover:text-[var(--accent-cta-text)]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 opacity-70 rtl:-scale-x-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="text-start md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-[var(--text-heading)] uppercase">
              {dictionary.nav.switchLanguage}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {LOCALES.map((localeItem) => {
                const isActive = localeItem === locale;
                return (
                  <li key={localeItem}>
                    <Link
                      href={`/${localeItem}`}
                      hrefLang={localeItem}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors duration-150 ${
                        isActive
                          ? 'border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] text-[var(--accent-cta-text)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-body)] hover:border-[var(--border-hover-link)] hover:text-[var(--text-heading)]'
                      }`}
                    >
                      <span className="font-mono font-semibold">
                        {LOCALE_BADGE_CODES[localeItem]}
                      </span>
                      <span>{LOCALE_LABELS[localeItem]}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-body)] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {dictionary.footer.copyright}.{' '}
            {dictionary.footer.allRightsReserved}
          </p>
          <p className="text-[var(--text-body)]">
            {dictionary.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
