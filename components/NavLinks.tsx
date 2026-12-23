'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Locale } from '@/types/i18n';

export interface NavLinkItem {
  href: string;
  label: string;
  icon: 'home' | 'blog' | 'links';
}

interface NavLinksProps {
  items: readonly NavLinkItem[];
  locale: Locale;
  ariaLabel: string;
}

function isNavItemActive(
  pathname: string,
  href: string,
  locale: Locale
): boolean {
  const homePath = `/${locale}`;
  if (href === homePath) {
    return pathname === homePath || pathname === `${homePath}/`;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({ items, locale, ariaLabel }: NavLinksProps) {
  const pathname = usePathname() ?? `/${locale}`;

  return (
    <nav aria-label={ariaLabel} className="hidden items-center gap-1 md:flex">
      {items.map((item) => {
        const isActive = isNavItemActive(pathname, item.href, locale);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={`inline-flex min-h-10 items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
              isActive
                ? 'bg-[var(--tint-cta-bg)] font-semibold text-[var(--accent-cta-text)]'
                : 'text-[var(--text-body)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-heading)]'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
