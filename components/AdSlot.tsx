import { getDictionary } from '@/lib/i18n';
import type { AdSlotVariant } from '@/types/blog';
import type { Locale } from '@/types/i18n';

export interface AdSlotProps {
  slot: AdSlotVariant;
  locale: Locale;
  label?: string;
  adSlotId?: string;
}

const ADSENSE_PUBLISHER_ID_PATTERN = /^ca-pub-\d{10,20}$/;

const SLOT_DIMENSION_CLASSES: Record<AdSlotVariant, string> = {
  leaderboard: 'min-h-[120px] py-4 px-5',
  'in-article': 'min-h-[250px] py-6 px-5',
  sidebar: 'min-h-[250px] py-6 px-5',
};

/**
 * Renders nothing while Google AdSense is disabled (no valid
 * NEXT_PUBLIC_ADSENSE_PUBLISHER_ID or no real adSlotId configured), so readers
 * never see empty dashed placeholder boxes in production.
 */
export function AdSlot({ slot, locale, label, adSlotId }: AdSlotProps) {
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim();

  if (
    !publisherId ||
    !ADSENSE_PUBLISHER_ID_PATTERN.test(publisherId) ||
    !adSlotId?.trim()
  ) {
    return null;
  }

  const dictionary = getDictionary(locale);
  const resolvedLabel = label ?? dictionary.ads.sponsorLabel;
  const dimensionClasses = SLOT_DIMENSION_CLASSES[slot];

  return (
    <aside
      aria-label={resolvedLabel}
      data-ad-slot={slot}
      className={`my-8 flex w-full flex-col items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-ad-slot)] text-center [contain:layout] ${dimensionClasses}`}
    >
      <ins
        className="adsbygoogle block w-full"
        style={{ display: 'block' }}
        data-ad-client={publisherId}
        data-ad-slot={adSlotId.trim()}
        data-ad-format={slot === 'in-article' ? 'fluid' : 'auto'}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
