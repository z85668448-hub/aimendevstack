import type { ComponentType } from 'react';
import type { Locale } from './i18n';
import type { ProductPromoVariant } from './product';

export type AdSlotVariant = 'in-article' | 'leaderboard' | 'sidebar';

export interface MdxProductPromoCardProps {
  productId?: string;
  variant?: ProductPromoVariant;
}

export interface MdxAdSlotProps {
  slot?: AdSlotVariant;
  label?: string;
  adSlotId?: string;
}

export interface MdxInjectedComponents {
  ProductPromoCard?: ComponentType<MdxProductPromoCardProps>;
  AdSlot?: ComponentType<MdxAdSlotProps>;
}

export type MdxCustomComponents = MdxInjectedComponents;

export interface BlogFrontmatter {
  title: string;
  description: string;
  date: string;
  category: string;
  readingTime: string;
  slug: string;
  linkedProductId?: string;
  draft?: boolean;
}

export interface BlogPostMeta extends BlogFrontmatter {
  locale: Locale;
  draft: boolean;
}

export interface PostQueryOptions {
  includeDrafts?: boolean;
}

export interface BlogPost {
  meta: BlogPostMeta;
  content: string;
}

export interface ArticleJsonLdAuthor {
  '@type': 'Person';
  name: string;
  url: string;
}

export interface ArticleJsonLdPublisher {
  '@type': 'Organization';
  name: string;
  url: string;
}

export interface ArticleJsonLdMainEntity {
  '@type': 'WebPage';
  '@id': string;
}

export interface ArticleJsonLd {
  '@context': 'https://schema.org';
  '@type': 'Article';
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
  inLanguage: Locale;
  articleSection: string;
  url: string;
  mainEntityOfPage: ArticleJsonLdMainEntity;
  author: ArticleJsonLdAuthor;
  publisher: ArticleJsonLdPublisher;
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}
