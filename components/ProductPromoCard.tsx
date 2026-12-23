import { CheckCircle2, ExternalLink, Package, Sparkles } from 'lucide-react';
import { getDictionary } from '@/lib/i18n';
import { getProductById, resolveProductCheckoutUrl } from '@/lib/products';
import type { Locale } from '@/types/i18n';
import type { DigitalProduct, ProductPromoVariant } from '@/types/product';

export interface ProductPromoCardProps {
  product?: DigitalProduct;
  productId?: string;
  locale: Locale;
  variant?: ProductPromoVariant;
  eyebrowLabel?: string;
  headingLabel?: string;
  subtitleLabel?: string;
}

export function ProductPromoCard({
  product,
  productId,
  locale,
  variant = 'card',
  eyebrowLabel,
  headingLabel,
  subtitleLabel,
}: ProductPromoCardProps) {
  const resolvedProduct =
    product ?? (productId ? getProductById(productId) : undefined);

  if (!resolvedProduct) {
    return null;
  }

  const dictionary = getDictionary(locale);
  const badgeText = dictionary.products.badgeLabels[resolvedProduct.badge];
  const title = resolvedProduct.title[locale];
  const tagline = resolvedProduct.tagline[locale];
  const description = resolvedProduct.description[locale];
  const highlights = resolvedProduct.highlights[locale];
  const priceLabel = resolvedProduct.pricePlaceholder[locale];
  const ctaLabel = resolvedProduct.ctaLabel[locale];
  const checkoutUrl = resolveProductCheckoutUrl(resolvedProduct, locale);

  if (variant === 'compact') {
    return (
      <article className="surface-card group flex flex-col gap-4 rounded-2xl p-4 text-start sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent-cta-text)]">
              <Package aria-hidden="true" className="h-3 w-3" />
              <span>{badgeText}</span>
            </span>

            <span className="inline-flex items-center rounded-full border border-[var(--tint-link-border)] bg-[var(--tint-link-bg)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--accent-link)]">
              {priceLabel}
            </span>
          </div>

          <h3 className="text-base font-semibold leading-snug text-[var(--text-heading)] transition-colors duration-150 group-hover:text-[var(--accent-cta-text)]">
            {title}
          </h3>

          <p className="text-sm leading-relaxed text-[var(--text-body)]">
            {tagline}
          </p>
        </div>

        <div className="shrink-0">
          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-cta-text)] no-underline transition-colors duration-150 hover:border-[var(--accent-cta)] hover:bg-[var(--accent-cta)] hover:text-[var(--text-on-cta)] active:bg-[var(--accent-cta-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:w-auto"
          >
            <span>{ctaLabel}</span>
            <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </article>
    );
  }

  if (variant === 'inline') {
    const resolvedEyebrow = eyebrowLabel ?? dictionary.products.inlinePromoLabel;

    return (
      <aside
        aria-label={resolvedEyebrow}
        className="my-7 rounded-2xl border border-[var(--border-subtle)] border-s-2 border-s-[var(--accent-cta)] bg-[var(--bg-surface)] p-4 text-start shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-[var(--border-hover-cta)] sm:p-5"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-cta-text)]">
                <Package aria-hidden="true" className="h-3 w-3" />
                <span>{resolvedEyebrow}</span>
              </span>

              <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-body-strong)]">
                {badgeText}
              </span>

              <span className="inline-flex items-center rounded-full border border-[var(--tint-link-border)] bg-[var(--tint-link-bg)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--accent-link)]">
                {priceLabel}
              </span>
            </div>

            <h3 className="mt-3 mb-0 text-base font-semibold leading-snug text-[var(--text-heading)] sm:text-lg">
              {title}
            </h3>

            <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[var(--text-body)]">
              {tagline}
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] px-4 py-2 text-xs font-semibold text-[var(--accent-cta-text)] no-underline transition-colors duration-150 hover:border-[var(--accent-cta)] hover:bg-[var(--accent-cta)] hover:text-[var(--text-on-cta)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:w-auto sm:text-sm"
            >
              <span>{ctaLabel}</span>
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </aside>
    );
  }

  if (variant === 'end') {
    const resolvedEyebrow = eyebrowLabel ?? dictionary.blogPost.relatedProductTitle;
    const resolvedHeading = headingLabel ?? dictionary.products.endPromoTitle;
    const resolvedSubtitle = subtitleLabel ?? dictionary.products.endPromoSubtitle;

    return (
      <aside
        aria-label={resolvedEyebrow}
        className="surface-card mt-12 rounded-2xl p-5 text-start sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] px-3 py-1 text-xs font-semibold text-[var(--accent-cta-text)]">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{resolvedEyebrow}</span>
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-body-strong)]">
              {badgeText}
            </span>
            <span className="inline-flex items-center rounded-full border border-[var(--tint-link-border)] bg-[var(--tint-link-bg)] px-3 py-0.5 font-mono text-xs font-medium text-[var(--accent-link)]">
              {priceLabel}
            </span>
          </div>
        </div>

        <p className="mt-4 text-xs font-semibold text-[var(--accent-link)]">
          {resolvedHeading}
        </p>

        <h2 className="mt-1.5 text-xl font-bold leading-snug text-[var(--text-heading)] sm:text-2xl">
          {title}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)]">
          {description}
        </p>

        <p className="mt-2 text-xs leading-relaxed text-[var(--text-body)]">
          {resolvedSubtitle}
        </p>

        <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-sm text-[var(--text-body-strong)]"
            >
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cta-text)]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-cta)] px-5 py-3 text-sm font-semibold text-[var(--text-on-cta)] no-underline transition-colors duration-150 hover:bg-[var(--accent-cta-hover)] active:bg-[var(--accent-cta-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:w-auto"
          >
            <span>{ctaLabel}</span>
            <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </aside>
    );
  }

  const cardHighlights = highlights.slice(0, 3);

  return (
    <article className="surface-card group flex h-full flex-col justify-between rounded-2xl p-5 text-start sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-body-strong)]">
            <Package
              aria-hidden="true"
              className="h-3.5 w-3.5 text-[var(--accent-cta-text)]"
            />
            <span>{badgeText}</span>
          </span>

          <span className="inline-flex items-center rounded-full border border-[var(--tint-link-border)] bg-[var(--tint-link-bg)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--accent-link)]">
            {priceLabel}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold leading-snug text-[var(--text-heading)] transition-colors duration-150 group-hover:text-[var(--accent-cta-text)]">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
          {tagline}
        </p>

        <ul className="mt-4 space-y-2">
          {cardHighlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-body-strong)] sm:text-sm"
            >
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cta-text)]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
        <a
          href={checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--tint-cta-border)] bg-[var(--tint-cta-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-cta-text)] no-underline transition-colors duration-150 hover:border-[var(--accent-cta)] hover:bg-[var(--accent-cta)] hover:text-[var(--text-on-cta)] active:bg-[var(--accent-cta-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
        >
          <span>{ctaLabel}</span>
          <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />
        </a>
      </div>
    </article>
  );
}
