import { LocalizedNotFound } from '@/components/LocalizedNotFound';
import { getDictionary } from '@/lib/i18n';
import type { Locale, NotFoundDictionary } from '@/types/i18n';

export default function LocaleNotFound() {
  const messages: Record<Locale, NotFoundDictionary> = {
    ar: getDictionary('ar').notFound,
    en: getDictionary('en').notFound,
    fr: getDictionary('fr').notFound,
  };

  return <LocalizedNotFound messages={messages} />;
}
