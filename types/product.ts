import type { Locale } from './i18n';

export type LocalizedText = Record<Locale, string>;

export type LocalizedStringList = Record<Locale, readonly string[]>;

export type ProductBadge = 'starter-kit' | 'ebook' | 'guide';

export type ProductCheckoutUrl = string | LocalizedText;

export interface DigitalProduct {
  id: string;
  slug: string;
  badge: ProductBadge;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedStringList;
  pricePlaceholder: LocalizedText;
  checkoutUrl: ProductCheckoutUrl;
  ctaLabel: LocalizedText;
  featured: boolean;
}

export type ProductPromoVariant = 'inline' | 'end' | 'card' | 'compact';
