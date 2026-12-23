'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Home, Link2, Menu, X } from 'lucide-react';
import type { NavLinkItem } from '@/components/NavLinks';
import type { Locale } from '@/types/i18n';

interface MobileNavMenuProps {
  items: readonly NavLinkItem[];
  locale: Locale;
  openLabel: string;
  closeLabel: string;
  navAriaLabel: string;
}

function MobileNavItemIcon({ icon }: { icon: NavLinkItem['icon'] }) {
  switch (icon) {
    case 'home':
      return (
        <Home
          aria-hidden="true"
          className="h-4 w-4 text-[var(--accent-cta-text)]"
        />
      );
    case 'blog':
      return (
        <BookOpen
          aria-hidden="true"
          className="h-4 w-4 text-[var(--accent-link)]"
        />
      );
    case 'links':
      return (
        <Link2
          aria-hidden="true"
          className="h-4 w-4 text-[var(--accent-cta-text)]"
        />
      );
  }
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

export function MobileNavMenu({
  items,
  locale,
  openLabel,
  closeLabel,
  navAriaLabel,
}: MobileNavMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname() ?? `/${locale}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent): void => {
      const container = containerRef.current;
      if (container && !container.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={isOpen ? closeLabel : openLabel}
        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-heading)] transition-colors duration-150 hover:border-[var(--border-hover-cta)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--accent-cta-text)]"
      >
        {isOpen ? (
          <X aria-hidden="true" className="h-5 w-5" />
        ) : (
          <Menu aria-hidden="true" className="h-5 w-5" />
        )}
      </button>

      {isOpen ? (
        <nav
          id={menuId}
          aria-label={navAriaLabel}
          className="absolute end-0 top-full z-50 mt-2 w-56 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-dropdown)] p-2 shadow-xl backdrop-blur-md"
        >
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const isActive = isNavItemActive(pathname, item.href, locale);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`flex min-h-11 items-center gap-2.5 rounded-lg px-3 py-2.5 text-start text-sm transition-colors duration-150 ${
                      isActive
                        ? 'bg-[var(--tint-cta-bg)] font-semibold text-[var(--accent-cta-text)]'
                        : 'font-medium text-[var(--text-heading)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--accent-cta-text)]'
                    }`}
                  >
                    <MobileNavItemIcon icon={item.icon} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
