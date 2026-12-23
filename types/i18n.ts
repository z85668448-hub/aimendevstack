export type Locale = 'ar' | 'en' | 'fr';

export type TextDirection = 'rtl' | 'ltr';

export interface LocaleParams {
  locale: Locale;
}

export interface SiteDictionary {
  name: string;
  tagline: string;
  description: string;
  authorName: string;
  authorRole: string;
}

export interface NavDictionary {
  home: string;
  blog: string;
  products: string;
  links: string;
  switchLanguage: string;
  toggleTheme: string;
  openMenu: string;
  closeMenu: string;
  skipToContent: string;
}

export interface FooterDictionary {
  description: string;
  navigationTitle: string;
  resourcesTitle: string;
  socialTitle: string;
  copyright: string;
  builtWith: string;
  allRightsReserved: string;
}

export interface HeroStatsDictionary {
  articlesLabel: string;
  productsLabel: string;
  languagesLabel: string;
}

export interface HeroDictionary {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  stats: HeroStatsDictionary;
}

export interface ProductBadgeLabelsDictionary {
  'starter-kit': string;
  ebook: string;
  guide: string;
}

export interface ProductsDictionary {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionSubtitle: string;
  featuredBadge: string;
  viewAllLabel: string;
  inlinePromoLabel: string;
  endPromoTitle: string;
  endPromoSubtitle: string;
  badgeLabels: ProductBadgeLabelsDictionary;
}

export interface ArticlesDictionary {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionSubtitle: string;
  viewAllLabel: string;
  readMoreLabel: string;
  searchPlaceholder: string;
  allCategoriesLabel: string;
  noResultsTitle: string;
  noResultsDescription: string;
  minutesReadSuffix: string;
  countLabel: string;
}

export interface BlogPostDictionary {
  backToBlog: string;
  tableOfContents: string;
  onThisPage: string;
  publishedOn: string;
  readingTimeLabel: string;
  categoryLabel: string;
  shareLabel: string;
  relatedProductTitle: string;
  previousArticle: string;
  nextArticle: string;
}

export interface LinksHubDictionary {
  eyebrow: string;
  title: string;
  subtitle: string;
  bio: string;
  socialSectionTitle: string;
  contactSectionTitle: string;
  featuredProductsTitle: string;
  latestArticlesTitle: string;
  visitProfileLabel: string;
  emailCtaLabel: string;
}

export interface AdsDictionary {
  sponsorLabel: string;
  placeholderNote: string;
}

export interface NotFoundDictionary {
  code: string;
  title: string;
  description: string;
  backHomeLabel: string;
  browseBlogLabel: string;
}

export interface CodeBlockDictionary {
  copy: string;
  copied: string;
  copyAriaLabel: string;
  languageFallback: string;
}

export interface Dictionary {
  site: SiteDictionary;
  nav: NavDictionary;
  footer: FooterDictionary;
  hero: HeroDictionary;
  products: ProductsDictionary;
  articles: ArticlesDictionary;
  blogPost: BlogPostDictionary;
  linksHub: LinksHubDictionary;
  ads: AdsDictionary;
  notFound: NotFoundDictionary;
  codeBlock: CodeBlockDictionary;
}
