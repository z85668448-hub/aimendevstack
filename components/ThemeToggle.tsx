'use client';

import { useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import type { Locale } from '@/types/i18n';

export interface ThemeToggleProps {
  locale: Locale;
  label?: string;
}

const THEME_TOGGLE_LABELS: Record<Locale, string> = {
  ar: 'تبديل المظهر',
  en: 'Toggle color theme',
  fr: 'Changer de thème',
};

export function ThemeToggle({ locale, label }: ThemeToggleProps) {
  const resolvedLabel = label ?? THEME_TOGGLE_LABELS[locale];

  useEffect(() => {
    const root = document.documentElement;
    let storedTheme: string | null = null;
    try {
      storedTheme = window.localStorage.getItem('theme');
    } catch {
      storedTheme = null;
    }
    const resolvedTheme = storedTheme === 'dark' ? 'dark' : 'light';
    if (root.getAttribute('data-theme') !== resolvedTheme) {
      root.setAttribute('data-theme', resolvedTheme);
    }
    root.style.colorScheme = resolvedTheme;
  }, [locale]);

  const handleToggleTheme = (): void => {
    const root = document.documentElement;
    const isDark = root.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';

    root.setAttribute('data-theme', nextTheme);
    root.style.colorScheme = nextTheme;

    try {
      window.localStorage.setItem('theme', nextTheme);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggleTheme}
      aria-label={resolvedLabel}
      title={resolvedLabel}
      className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-heading)] transition-colors duration-150 hover:border-[var(--border-hover-link)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--accent-link)]"
    >
      <Moon aria-hidden="true" className="theme-icon-moon h-5 w-5" />
      <Sun aria-hidden="true" className="theme-icon-sun h-5 w-5" />
    </button>
  );
}
