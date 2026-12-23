import type { Locale } from './i18n';

export type AlternateLanguagesMap = Partial<Record<Locale | 'x-default', string>>;

export interface PageAlternates {
  canonical: string;
  languages: AlternateLanguagesMap;
}

export interface BuildPageMetadataOptions {
  locale: Locale;
  pathWithoutLocale: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  section?: string;
  availableLocales?: readonly Locale[];
  imagePath?: string;
}
