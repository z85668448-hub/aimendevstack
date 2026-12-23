'use client';

import { useState } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import { TikTokBrandIcon } from '@/components/SocialBrandIcons';
import type { TikTokVideoItem } from '@/lib/videos';
import type { Locale } from '@/types/i18n';

interface TikTokVideoCardProps {
  video: TikTokVideoItem;
  locale: Locale;
}

const VIDEO_UI_LABELS: Record<
  Locale,
  {
    playLabel: string;
    closeLabel: string;
    watchOnTikTok: string;
    clickToLoadNote: string;
  }
> = {
  ar: {
    playLabel: 'تشغيل الفيديو هنا',
    closeLabel: 'إغلاق المشغّل',
    watchOnTikTok: 'مشاهدة على TikTok',
    clickToLoadNote: 'يُحمَّل المشغّل عند النقر للحفاظ على سرعة الصفحة',
  },
  en: {
    playLabel: 'Play video here',
    closeLabel: 'Close player',
    watchOnTikTok: 'Watch on TikTok',
    clickToLoadNote: 'Loads on click to keep the page fast',
  },
  fr: {
    playLabel: 'Lire la vidéo ici',
    closeLabel: 'Fermer le lecteur',
    watchOnTikTok: 'Voir sur TikTok',
    clickToLoadNote: 'Chargement au clic pour préserver la vitesse',
  },
};

export function TikTokVideoCard({ video, locale }: TikTokVideoCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const labels = VIDEO_UI_LABELS[locale];
  const title = video.title[locale];
  const summary = video.summary[locale];
  const topic = video.topic[locale];

  return (
    <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-5 text-start sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-[var(--tint-link-border)] bg-[var(--tint-link-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent-link)]">
            {topic}
          </span>

          <span
            dir="ltr"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 font-mono text-xs text-[var(--text-body)]"
          >
            <TikTokBrandIcon className="h-3.5 w-3.5 text-[var(--text-heading)]" />
            <span>{video.handle}</span>
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold leading-snug text-[var(--text-heading)]">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
          {summary}
        </p>

        {isLoaded ? (
          <div className="mt-5 flex flex-col items-center">
            <div className="flex w-full max-w-[325px] justify-end pb-2">
              <button
                type="button"
                onClick={() => setIsLoaded(false)}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-body)] transition-colors duration-150 hover:border-[var(--border-hover-link)] hover:text-[var(--text-heading)]"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{labels.closeLabel}</span>
              </button>
            </div>

            <div className="w-full max-w-[325px] overflow-hidden rounded-2xl border border-[var(--border-code)] bg-[#070B14] shadow-md">
              <iframe
                src={video.embedUrl}
                title={title}
                width={325}
                height={578}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="block h-[578px] w-full border-0"
              />
            </div>
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/70 p-6 text-center">
            <button
              type="button"
              onClick={() => setIsLoaded(true)}
              className="group inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[var(--accent-cta)] px-5 py-2.5 text-sm font-semibold text-[var(--text-on-cta)] transition-colors duration-150 hover:bg-[var(--accent-cta-hover)] active:bg-[var(--accent-cta-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <Play aria-hidden="true" className="h-4 w-4 fill-current" />
              <span>{labels.playLabel}</span>
            </button>
            <p className="mt-2.5 text-xs text-[var(--text-body)]">
              {labels.clickToLoadNote}
            </p>
          </div>
        )}
      </div>

      <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5">
        <a
          href={video.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-[var(--accent-link)] transition-colors duration-150 hover:text-[var(--accent-link-hover)] sm:text-sm"
        >
          <span>{labels.watchOnTikTok}</span>
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>
    </article>
  );
}
