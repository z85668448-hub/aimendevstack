import Script from 'next/script';

const ADSENSE_PUBLISHER_ID_PATTERN = /^ca-pub-\d{10,20}$/;

/**
 * Loads the Google AdSense script using next/script `afterInteractive`.
 *
 * TODO: Set NEXT_PUBLIC_ADSENSE_PUBLISHER_ID="ca-pub-XXXXXXXXXXXXXXXX"
 * in your `.env.local` (and hosting environment) once your AdSense account is
 * approved. While unset or left as a placeholder, no network request is made.
 */
export function AdSenseScript() {
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim();

  if (!publisherId || !ADSENSE_PUBLISHER_ID_PATTERN.test(publisherId)) {
    return null;
  }

  return (
    <Script
      id="google-adsense-script"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publisherId)}`}
    />
  );
}
