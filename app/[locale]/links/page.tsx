import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Clock,
  Globe,
  Link2,
  Mail,
  MessageSquare,
  Package,
  PlayCircle,
  Send,
} from 'lucide-react';
import { notFound } from 'next/navigation';
import { ProductPromoCard } from '@/components/ProductPromoCard';
import { TikTokVideoCard } from '@/components/TikTokVideoCard';
import {
  FacebookBrandIcon,
  GitHubBrandIcon,
  LinkedInBrandIcon,
  ThreadsBrandIcon,
  TikTokBrandIcon,
  XBrandIcon,
  YouTubeBrandIcon,
} from '@/components/SocialBrandIcons';
import { getDictionary, isValidLocale, LOCALES } from '@/lib/i18n';
import { getLinksByCategory } from '@/lib/links';
import { getAllPostsMeta } from '@/lib/mdx';
import { getAllProducts } from '@/lib/products';
import { buildPageMetadata } from '@/lib/seo';
import { getFeaturedVideos } from '@/lib/videos';
import type { Locale } from '@/types/i18n';
import type { HubLinkItem, LinkIconName } from '@/types/links';

interface LinksHubPageProps {
  params: Promise<{ locale: string }>;
}

function HubLinkIcon({ icon }: { icon: LinkIconName }) {
  switch (icon) {
    case 'github':
      return <GitHubBrandIcon className="h-5 w-5" />;
    case 'youtube':
      return <YouTubeBrandIcon className="h-5 w-5" />;
    case 'twitter':
      return <XBrandIcon className="h-5 w-5" />;
    case 'linkedin':
      return <LinkedInBrandIcon className="h-5 w-5" />;
    case 'tiktok':
      return <TikTokBrandIcon className="h-5 w-5" />;
    case 'threads':
      return <ThreadsBrandIcon className="h-5 w-5" />;
    case 'facebook':
      return <FacebookBrandIcon className="h-5 w-5" />;
    case 'mail':
      return <Mail aria-hidden="true" className="h-5 w-5" />;
    case 'briefcase':
      return <Briefcase aria-hidden="true" className="h-5 w-5" />;
    case 'globe':
      return <Globe aria-hidden="true" className="h-5 w-5" />;
    case 'message-square':
      return <MessageSquare aria-hidden="true" className="h-5 w-5" />;
  }
}

interface CompactLinkCardProps {
  item: HubLinkItem;
  locale: Locale;
  actionLabel: string;
}

function CompactLinkCard({ item, locale, actionLabel }: CompactLinkCardProps) {
  const isContact = item.category === 'contact';

  return (
    <a
      href={item.href}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noopener noreferrer' : undefined}
      className="surface-card group flex h-full min-h-11 flex-col justify-between gap-4 rounded-2xl p-4 text-start sm:p-5"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <span
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-150 ${
              isContact
                ? 'border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] text-[var(--accent-cta-text)] group-hover:border-[var(--border-hover-cta)]'
                : 'border-[var(--tint-link-border)] bg-[var(--tint-link-bg)] text-[var(--accent-link)] group-hover:border-[var(--border-hover-link)]'
            }`}
          >
            <HubLinkIcon icon={item.icon} />
          </span>

          <span className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-body)] transition-colors duration-150 group-hover:border-[var(--border-hover-cta)] group-hover:text-[var(--accent-cta-text)]">
            <span>{actionLabel}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 rtl:-scale-x-100"
            />
          </span>
        </div>

        <div className="min-w-0">
          <h3 className="break-words text-base font-semibold text-[var(--text-heading)] transition-colors duration-150 group-hover:text-[var(--accent-cta-text)]">
            {item.label[locale]}
          </h3>
          <p
            dir="ltr"
            className="mt-0.5 max-w-full truncate font-mono text-xs text-[var(--accent-link)]"
          >
            {item.handle}
          </p>
          <p className="mt-2 break-words text-sm leading-relaxed text-[var(--text-body)]">
            {item.description[locale]}
          </p>
        </div>
      </div>
    </a>
  );
}

export function generateStaticParams(): Array<{ locale: Locale }> {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LinksHubPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const dictionary = getDictionary(locale);

  return buildPageMetadata({
    locale,
    pathWithoutLocale: '/links',
    title: `${dictionary.linksHub.title} | ${dictionary.site.name}`,
    description: dictionary.linksHub.subtitle,
    type: 'website',
  });
}

export default async function LinksHubPage({ params }: LinksHubPageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const recentPosts = getAllPostsMeta(locale).slice(0, 3);
  const products = getAllProducts();
  const featuredVideos = getFeaturedVideos();
  const socialLinks = getLinksByCategory('social');
  const contactLinks = getLinksByCategory('contact');

  const videosHeading: Record<Locale, string> = {
    ar: 'أبرز مقاطع TikTok',
    en: 'Featured TikTok Clips',
    fr: 'Extraits TikTok à la une',
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
      <header className="surface-panel editorial-grid-bg rounded-3xl p-5 text-start sm:p-8">
        <p className="inline-flex items-center gap-2 rounded-full border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] px-3.5 py-1 text-xs font-semibold tracking-wide text-[var(--accent-cta-text)]">
          <Link2 aria-hidden="true" className="h-3.5 w-3.5" />
          <span>{dictionary.linksHub.eyebrow}</span>
        </p>

        <h1 className="fluid-h1 mt-4">{dictionary.linksHub.title}</h1>

        <p className="mt-2 text-sm font-medium text-[var(--accent-link)]">
          {dictionary.site.authorRole}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)]">
          {dictionary.linksHub.bio}
        </p>
      </header>

      {/* Section 1: Recent Free Articles — Value & Trust First */}
      {recentPosts.length > 0 ? (
        <section
          aria-labelledby="links-articles-heading"
          className="mt-10 text-start"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BookOpen
                aria-hidden="true"
                className="h-4 w-4 text-[var(--accent-link)]"
              />
              <h2
                id="links-articles-heading"
                className="text-sm font-semibold tracking-wider text-[var(--text-heading)] uppercase"
              >
                {dictionary.linksHub.latestArticlesTitle}
              </h2>
            </div>

            <Link
              href={`/${locale}/blog`}
              className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-[var(--accent-cta-text)] transition-colors duration-150 hover:text-[var(--accent-cta-text-hover)]"
            >
              <span>{dictionary.articles.viewAllLabel}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 rtl:rotate-180"
              />
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/${locale}/blog/${post.slug}`}
                className="surface-card group flex items-center justify-between gap-4 rounded-2xl p-4 text-start sm:p-5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center rounded-full border border-[var(--tint-link-border)] bg-[var(--tint-link-bg)] px-2.5 py-0.5 font-medium text-[var(--accent-link)]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--text-body)]">
                      <Clock aria-hidden="true" className="h-3 w-3" />
                      <span>{post.readingTime}</span>
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-semibold leading-snug text-[var(--text-heading)] transition-colors duration-150 group-hover:text-[var(--accent-cta-text)]">
                    {post.title}
                  </h3>
                </div>

                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--text-body)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent-cta-text)] rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                />
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Section 2: Social Channels — sourced from lib/links.ts */}
      {socialLinks.length > 0 ? (
        <section
          aria-labelledby="links-social-heading"
          className="mt-10 border-t border-[var(--border-subtle)] pt-10 text-start"
        >
          <div className="flex items-center gap-2">
            <Globe
              aria-hidden="true"
              className="h-4 w-4 text-[var(--accent-link)]"
            />
            <h2
              id="links-social-heading"
              className="text-sm font-semibold tracking-wider text-[var(--text-heading)] uppercase"
            >
              {dictionary.linksHub.socialSectionTitle}
            </h2>
          </div>

          <div
            className={`mt-4 grid grid-cols-1 gap-3.5 ${
              socialLinks.length === 3
                ? 'sm:grid-cols-2 lg:grid-cols-3'
                : 'md:grid-cols-2'
            }`}
          >
            {socialLinks.map((item) => (
              <CompactLinkCard
                key={item.id}
                item={item}
                locale={locale}
                actionLabel={dictionary.linksHub.visitProfileLabel}
              />
            ))}
          </div>
        </section>
      ) : null}

      {/* Section 2.5: Featured TikTok Videos (Click-to-Load) */}
      {featuredVideos.length > 0 ? (
        <section
          aria-labelledby="links-videos-heading"
          className="mt-10 border-t border-[var(--border-subtle)] pt-10 text-start"
        >
          <div className="flex items-center gap-2">
            <PlayCircle
              aria-hidden="true"
              className="h-4 w-4 text-[var(--accent-link)]"
            />
            <h2
              id="links-videos-heading"
              className="text-sm font-semibold tracking-wider text-[var(--text-heading)] uppercase"
            >
              {videosHeading[locale]}
            </h2>
          </div>

          <div
            className={`mt-4 grid grid-cols-1 gap-4 ${
              featuredVideos.length === 3
                ? 'md:grid-cols-2 lg:grid-cols-3'
                : 'md:grid-cols-2'
            }`}
          >
            {featuredVideos.map((video) => (
              <TikTokVideoCard key={video.id} video={video} locale={locale} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Section 3: Digital Products (After Articles & Profiles) */}
      <section
        aria-labelledby="links-products-heading"
        className="mt-10 border-t border-[var(--border-subtle)] pt-10 text-start"
      >
        <div className="flex items-center gap-2">
          <Package
            aria-hidden="true"
            className="h-4 w-4 text-[var(--accent-cta-text)]"
          />
          <h2
            id="links-products-heading"
            className="text-sm font-semibold tracking-wider text-[var(--text-heading)] uppercase"
          >
            {dictionary.linksHub.featuredProductsTitle}
          </h2>
        </div>

        <div className="mt-4 space-y-4">
          {products.map((product) => (
            <ProductPromoCard
              key={product.id}
              product={product}
              locale={locale}
              variant="compact"
            />
          ))}
        </div>
      </section>

      {/* Section 4: Direct Contact — rendered only when contact channels are configured */}
      {contactLinks.length > 0 ? (
        <section
          aria-labelledby="links-contact-heading"
          className="mt-10 border-t border-[var(--border-subtle)] pt-10 text-start"
        >
          <div className="flex items-center gap-2">
            <Send
              aria-hidden="true"
              className="h-4 w-4 text-[var(--accent-cta-text)]"
            />
            <h2
              id="links-contact-heading"
              className="text-sm font-semibold tracking-wider text-[var(--text-heading)] uppercase"
            >
              {dictionary.linksHub.contactSectionTitle}
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {contactLinks.map((item) => (
              <CompactLinkCard
                key={item.id}
                item={item}
                locale={locale}
                actionLabel={dictionary.linksHub.emailCtaLabel}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
