import type { HubLinkCategory, HubLinkItem } from '@/types/links';

/**
 * Single source of truth for verified social channels displayed in
 * the Links Hub (`/[locale]/links`).
 */
const HUB_LINKS: readonly HubLinkItem[] = Object.freeze([
  {
    id: 'tiktok',
    category: 'social',
    icon: 'tiktok',
    label: {
      ar: 'TikTok',
      en: 'TikTok',
      fr: 'TikTok',
    },
    handle: '@aimendev98',
    description: {
      ar: 'مقاطع تقنية سريعة، نصائح برمجية عملية، وأدوات الذكاء الاصطناعي للمطورين.',
      en: 'Short-form coding tips, practical developer workflows, and AI tools.',
      fr: 'Astuces de code rapides, outils IA et conseils pratiques pour développeurs.',
    },
    href: 'https://www.tiktok.com/@aimendev98',
    external: true,
  },
  {
    id: 'threads',
    category: 'social',
    icon: 'threads',
    label: {
      ar: 'Threads',
      en: 'Threads',
      fr: 'Threads',
    },
    handle: '@aimenkaour198',
    description: {
      ar: 'ملاحظات هندسية يومية، تحديثات الويب، ومناقشات سريعة حول البرمجة والمنتجات الرقمية.',
      en: 'Daily engineering notes, web development updates, and quick discussions.',
      fr: 'Notes techniques quotidiennes, actualités web et échanges sur le développement.',
    },
    href: 'https://www.threads.com/@aimenkaour198',
    external: true,
  },
  {
    id: 'facebook',
    category: 'social',
    icon: 'facebook',
    label: {
      ar: 'Facebook',
      en: 'Facebook',
      fr: 'Facebook',
    },
    handle: 'Aimen Kaour',
    description: {
      ar: 'متابعة أحدث المقالات والأدلة البرمجية والمنتجات الرقمية والتواصل المباشر.',
      en: 'Follow new technical articles, developer guides, and updates.',
      fr: 'Suivez les derniers articles techniques, guides et nouveautés.',
    },
    href: 'https://www.facebook.com/profile.php?id=100064009544755',
    external: true,
  },
]);

export function getAllHubLinks(): readonly HubLinkItem[] {
  return HUB_LINKS;
}

export function getLinksByCategory(
  category: HubLinkCategory
): readonly HubLinkItem[] {
  return HUB_LINKS.filter((item) => item.category === category);
}
