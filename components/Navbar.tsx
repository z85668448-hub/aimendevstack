import Link from 'next/link';
import { Terminal } from 'lucide-react';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { MobileNavMenu } from '@/components/MobileNavMenu';
import { NavLinks, type NavLinkItem } from '@/components/NavLinks';
import { ThemeToggle } from '@/components/ThemeToggle';
import type { Dictionary, Locale } from '@/types/i18n';

export interface NavbarProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function Navbar({ locale, dictionary }: NavbarProps) {
  const navItems: readonly NavLinkItem[] = [
    { href: `/${locale}`, label: dictionary.nav.home, icon: 'home' },
    { href: `/${locale}/blog`, label: dictionary.nav.blog, icon: 'blog' },
    { href: `/${locale}/links`, label: dictionary.nav.links, icon: 'links' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-1.5 px-3 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-start transition-opacity duration-150 hover:opacity-95 sm:gap-2.5"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] text-[var(--accent-cta-text)] transition-colors duration-150 group-hover:border-[var(--border-hover-cta)] sm:h-9 sm:w-9">
            <Terminal aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <span className="whitespace-nowrap text-[15px] font-semibold tracking-tight text-[var(--text-heading)] sm:text-base">
            {dictionary.site.name}
          </span>
        </Link>

        <NavLinks
          items={navItems}
          locale={locale}
          ariaLabel={dictionary.footer.navigationTitle}
        />

        <div className="flex shrink-0 items-center gap-1 sm:gap-2.5">
          <LanguageSwitcher
            currentLocale={locale}
            label={dictionary.nav.switchLanguage}
          />

          <ThemeToggle locale={locale} label={dictionary.nav.toggleTheme} />

          <MobileNavMenu
            items={navItems}
            locale={locale}
            openLabel={dictionary.nav.openMenu}
            closeLabel={dictionary.nav.closeMenu}
            navAriaLabel={dictionary.footer.navigationTitle}
          />
        </div>
      </div>
    </header>
  );
}
