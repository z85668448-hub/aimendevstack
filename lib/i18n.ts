import type { Dictionary, Locale, TextDirection } from '@/types/i18n';

export const LOCALES: readonly Locale[] = ['ar', 'en', 'fr'] as const;

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_COOKIE_NAME = 'NEXT_LOCALE';

export const LOCALE_LABELS: Record<Locale, string> = {
  ar: 'العربية',
  en: 'English',
  fr: 'Français',
};

export function isValidLocale(value: string): value is Locale {
  return value === 'ar' || value === 'en' || value === 'fr';
}

export function getDirection(locale: Locale): TextDirection {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

const dictionaries: Record<Locale, Dictionary> = {
  en: {
    site: {
      name: 'Aimen.dev Stack',
      tagline: 'Engineering Notes, Architecture Guides & Digital Products',
      description:
        'A trilingual software engineering blog and digital products hub covering Next.js, TypeScript, system architecture, and practical developer starter kits.',
      authorName: 'Aimen Kaour',
      authorRole: 'Full-Stack Architect & Technical Writer',
    },
    nav: {
      home: 'Home',
      blog: 'Articles',
      products: 'Products',
      links: 'Links',
      switchLanguage: 'Switch language',
      toggleTheme: 'Toggle color theme',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      skipToContent: 'Skip to main content',
    },
    footer: {
      description:
        'Practical software engineering guides, production-ready starter kits, and deep technical writing in Arabic, English, and French.',
      navigationTitle: 'Navigation',
      resourcesTitle: 'Resources',
      socialTitle: 'Connect',
      copyright: 'Aimen.dev Stack',
      builtWith: 'Built with Next.js, TypeScript & Tailwind CSS.',
      allRightsReserved: 'All rights reserved.',
    },
    hero: {
      eyebrow: 'Engineering Blog & Digital Products',
      title: 'Ship resilient web systems with clarity and speed.',
      subtitle:
        'Deep-dive technical articles on modern architecture, Next.js, and TypeScript—paired with curated starter kits and field-tested engineering guides.',
      primaryCta: 'Explore Articles',
      secondaryCta: 'Browse Digital Products',
      stats: {
        articlesLabel: 'Technical Guides',
        productsLabel: 'Digital Products',
        languagesLabel: 'Languages',
      },
    },
    products: {
      sectionEyebrow: 'Digital Products',
      sectionTitle: 'Production-Ready Kits & Engineering Guides',
      sectionSubtitle:
        'Accelerate your workflow with opinionated templates, architecture playbooks, and handbooks built from real-world shipping experience.',
      featuredBadge: 'Featured',
      viewAllLabel: 'Explore all resources',
      inlinePromoLabel: 'Recommended Resource',
      endPromoTitle: 'Take the next step in your build',
      endPromoSubtitle:
        'Pair what you just read with a structured resource designed to save hours of setup and architectural guesswork.',
      badgeLabels: {
        'starter-kit': 'Starter Kit',
        ebook: 'E-Book',
        guide: 'Field Guide',
      },
    },
    articles: {
      sectionEyebrow: 'Technical Writing',
      sectionTitle: 'Latest Engineering Articles',
      sectionSubtitle:
        'Hands-on walkthroughs, architectural patterns, and performance benchmarks written for developers who build for production.',
      viewAllLabel: 'View all articles',
      readMoreLabel: 'Read article',
      searchPlaceholder: 'Search articles by title, topic, or keyword...',
      allCategoriesLabel: 'All',
      noResultsTitle: 'No matching articles found',
      noResultsDescription:
        'Try adjusting your search query or selecting a different category filter.',
      minutesReadSuffix: 'read',
      countLabel: 'articles',
    },
    blogPost: {
      backToBlog: 'Back to all articles',
      tableOfContents: 'Table of Contents',
      onThisPage: 'On this page',
      publishedOn: 'Published on',
      readingTimeLabel: 'Reading time',
      categoryLabel: 'Category',
      shareLabel: 'Share this article',
      relatedProductTitle: 'Resource mentioned in this guide',
      previousArticle: 'Previous article',
      nextArticle: 'Next article',
    },
    linksHub: {
      eyebrow: 'Links & Channels',
      title: 'Everything in One Place',
      subtitle:
        'Follow my engineering work across platforms, explore digital resources, or reach out for technical collaboration.',
      bio: 'Building fast, maintainable web applications and sharing distilled architecture lessons across Arabic, English, and French.',
      socialSectionTitle: 'Platforms & Profiles',
      contactSectionTitle: 'Direct Contact & Inquiries',
      featuredProductsTitle: 'Featured Digital Products',
      latestArticlesTitle: 'Recent Articles',
      visitProfileLabel: 'Open link',
      emailCtaLabel: 'Send a message',
    },
    ads: {
      sponsorLabel: 'Advertisement',
      placeholderNote: 'Reserved AdSense placement — activates once Publisher ID is configured.',
    },
    notFound: {
      code: '404',
      title: 'Page not found',
      description:
        'The page or article you are looking for may have moved, changed locale, or does not exist.',
      backHomeLabel: 'Return home',
      browseBlogLabel: 'Browse articles',
    },
    codeBlock: {
      copy: 'Copy',
      copied: 'Copied',
      copyAriaLabel: 'Copy code snippet to clipboard',
      languageFallback: 'text',
    },
  },
  fr: {
    site: {
      name: 'Aimen.dev Stack',
      tagline: 'Notes d’ingénierie, guides d’architecture et produits numériques',
      description:
        'Un blog trilingue d’ingénierie logicielle et un espace de produits numériques dédié à Next.js, TypeScript, l’architecture web et aux kits de démarrage.',
      authorName: 'Aimen Kaour',
      authorRole: 'Architecte Full-Stack & Rédacteur Technique',
    },
    nav: {
      home: 'Accueil',
      blog: 'Articles',
      products: 'Produits',
      links: 'Liens',
      switchLanguage: 'Changer de langue',
      toggleTheme: 'Changer de thème',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      skipToContent: 'Aller au contenu principal',
    },
    footer: {
      description:
        'Guides pratiques d’ingénierie logicielle, kits prêts pour la production et articles techniques approfondis en arabe, anglais et français.',
      navigationTitle: 'Navigation',
      resourcesTitle: 'Ressources',
      socialTitle: 'Réseaux',
      copyright: 'Aimen.dev Stack',
      builtWith: 'Conçu avec Next.js, TypeScript et Tailwind CSS.',
      allRightsReserved: 'Tous droits réservés.',
    },
    hero: {
      eyebrow: 'Blog d’ingénierie & Produits numériques',
      title: 'Concevez des applications web fiables avec clarté et rapidité.',
      subtitle:
        'Des articles techniques approfondis sur l’architecture moderne, Next.js et TypeScript—accompagnés de kits de démarrage et de guides éprouvés en production.',
      primaryCta: 'Lire les articles',
      secondaryCta: 'Découvrir les produits',
      stats: {
        articlesLabel: 'Guides techniques',
        productsLabel: 'Produits numériques',
        languagesLabel: 'Langues',
      },
    },
    products: {
      sectionEyebrow: 'Produits numériques',
      sectionTitle: 'Kits prêts pour la production & Guides d’ingénierie',
      sectionSubtitle:
        'Accélérez vos projets grâce à des bases de code structurées, des manuels d’architecture et des guides issus de l’expérience terrain.',
      featuredBadge: 'En vedette',
      viewAllLabel: 'Voir toutes les ressources',
      inlinePromoLabel: 'Ressource recommandée',
      endPromoTitle: 'Passez à l’étape suivante de votre projet',
      endPromoSubtitle:
        'Complétez votre lecture avec une ressource concrète pensée pour économiser des heures de configuration et d’hésitations techniques.',
      badgeLabels: {
        'starter-kit': 'Kit de démarrage',
        ebook: 'Livre numérique',
        guide: 'Guide pratique',
      },
    },
    articles: {
      sectionEyebrow: 'Articles techniques',
      sectionTitle: 'Derniers articles d’ingénierie',
      sectionSubtitle:
        'Études de cas concrètes, modèles d’architecture et optimisations de performance pour les développeurs exigeants.',
      viewAllLabel: 'Voir tous les articles',
      readMoreLabel: 'Lire l’article',
      searchPlaceholder: 'Rechercher par titre, sujet ou mot-clé...',
      allCategoriesLabel: 'Tous',
      noResultsTitle: 'Aucun article correspondant',
      noResultsDescription:
        'Essayez de modifier votre recherche ou de sélectionner une autre catégorie.',
      minutesReadSuffix: 'de lecture',
      countLabel: 'articles',
    },
    blogPost: {
      backToBlog: 'Retour à tous les articles',
      tableOfContents: 'Table des matières',
      onThisPage: 'Sur cette page',
      publishedOn: 'Publié le',
      readingTimeLabel: 'Temps de lecture',
      categoryLabel: 'Catégorie',
      shareLabel: 'Partager cet article',
      relatedProductTitle: 'Ressource associée à ce guide',
      previousArticle: 'Article précédent',
      nextArticle: 'Article suivant',
    },
    linksHub: {
      eyebrow: 'Liens & Canaux',
      title: 'Tout au même endroit',
      subtitle:
        'Suivez mes publications techniques, explorez mes ressources numériques ou prenez contact pour une collaboration.',
      bio: 'Conception d’applications web rapides et maintenables, et partage de retours d’architecture en arabe, anglais et français.',
      socialSectionTitle: 'Plateformes & Profils',
      contactSectionTitle: 'Contact direct & Demandes',
      featuredProductsTitle: 'Produits numériques phares',
      latestArticlesTitle: 'Articles récents',
      visitProfileLabel: 'Ouvrir le lien',
      emailCtaLabel: 'Envoyer un message',
    },
    ads: {
      sponsorLabel: 'Publicité',
      placeholderNote:
        'Emplacement AdSense réservé — s’active dès la configuration de votre identifiant éditeur.',
    },
    notFound: {
      code: '404',
      title: 'Page introuvable',
      description:
        'La page ou l’article que vous recherchez a peut-être été déplacé, n’existe pas ou appartient à une autre langue.',
      backHomeLabel: 'Retour à l’accueil',
      browseBlogLabel: 'Parcourir les articles',
    },
    codeBlock: {
      copy: 'Copier',
      copied: 'Copié',
      copyAriaLabel: 'Copier l’extrait de code dans le presse-papiers',
      languageFallback: 'texte',
    },
  },
  ar: {
    site: {
      name: 'Aimen.dev Stack',
      tagline: 'مقالات هندسة البرمجيات، أدلة المعمارية والمنتجات الرقمية',
      description:
        'مدونة هندسة برمجيات ثلاثية اللغات ومنصة للمنتجات الرقمية تغطي Next.js وTypeScript ومعمارية الأنظمة وحزم الانطلاق العملية للمطورين.',
      authorName: 'Aimen Kaour',
      authorRole: 'مهندس معماري متكامل وكاتب تقني',
    },
    nav: {
      home: 'الرئيسية',
      blog: 'المقالات',
      products: 'المنتجات',
      links: 'الروابط',
      switchLanguage: 'تغيير اللغة',
      toggleTheme: 'تبديل المظهر',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    },
    footer: {
      description:
        'أدلة عملية في هندسة البرمجيات، وحزم انطلاق جاهزة للإنتاج، ومقالات تقنية معمّقة باللغات العربية والإنجليزية والفرنسية.',
      navigationTitle: 'التنقل',
      resourcesTitle: 'الموارد',
      socialTitle: 'التواصل',
      copyright: 'Aimen.dev Stack',
      builtWith: 'تم البناء باستخدام Next.js وTypeScript وTailwind CSS.',
      allRightsReserved: 'جميع الحقوق محفوظة.',
    },
    hero: {
      eyebrow: 'مدونة هندسة البرمجيات والمنتجات الرقمية',
      title: 'ابنِ أنظمة ويب متينة بوضوح وسرعة عالية.',
      subtitle:
        'مقالات تقنية معمّقة حول المعمارية الحديثة وNext.js وTypeScript—مصحوبة بحزم انطلاق عملية وأدلة هندسية مجرّبة في بيئات الإنتاج.',
      primaryCta: 'استكشف المقالات',
      secondaryCta: 'تصفّح المنتجات الرقمية',
      stats: {
        articlesLabel: 'أدلة تقنية',
        productsLabel: 'منتجات رقمية',
        languagesLabel: 'لغات',
      },
    },
    products: {
      sectionEyebrow: 'المنتجات الرقمية',
      sectionTitle: 'حزم جاهزة للإنتاج وأدلة هندسية متخصصة',
      sectionSubtitle:
        'سرّع وتيرة عملك بقوالب منظّمة وأدلة معمارية وكتيّبات عملية مبنية على خبرة حقيقية في إطلاق المشاريع.',
      featuredBadge: 'مميز',
      viewAllLabel: 'استعراض جميع الموارد',
      inlinePromoLabel: 'مورد موصى به',
      endPromoTitle: 'انتقل بمشروعك إلى المستوى التالي',
      endPromoSubtitle:
        'عزّز ما قرأته بمورد عملي منظّم يوفر عليك ساعات من التهيئة والقرارات المعمارية المرهقة.',
      badgeLabels: {
        'starter-kit': 'حزمة انطلاق',
        ebook: 'كتاب رقمي',
        guide: 'دليل عملي',
      },
    },
    articles: {
      sectionEyebrow: 'الكتابة التقنية',
      sectionTitle: 'أحدث المقالات الهندسية',
      sectionSubtitle:
        'شروحات تطبيقية وأنماط معمارية ومقارنات أداء مكتوبة بعناية للمطورين الذين يبنون أنظمة حقيقية للإنتاج.',
      viewAllLabel: 'عرض كل المقالات',
      readMoreLabel: 'اقرأ المقال',
      searchPlaceholder: 'ابحث في المقالات بالعنوان أو الموضوع أو الكلمة المفتاحية...',
      allCategoriesLabel: 'الكل',
      noResultsTitle: 'لم يتم العثور على مقالات مطابقة',
      noResultsDescription:
        'جرّب تعديل عبارة البحث أو اختيار تصنيف مختلف.',
      minutesReadSuffix: 'قراءة',
      countLabel: 'مقالات',
    },
    blogPost: {
      backToBlog: 'العودة إلى جميع المقالات',
      tableOfContents: 'جدول المحتويات',
      onThisPage: 'في هذه الصفحة',
      publishedOn: 'تاريخ النشر',
      readingTimeLabel: 'مدة القراءة',
      categoryLabel: 'التصنيف',
      shareLabel: 'مشاركة المقال',
      relatedProductTitle: 'المورد المذكور في هذا الدليل',
      previousArticle: 'المقال السابق',
      nextArticle: 'المقال التالي',
    },
    linksHub: {
      eyebrow: 'الروابط والقنوات',
      title: 'كل ما تحتاجه في مكان واحد',
      subtitle:
        'تابع أعمالي الهندسية على المنصات المختلفة، واستكشف الموارد الرقمية، أو تواصل معي للتعاون التقني.',
      bio: 'أبني تطبيقات ويب سريعة وقابلة للصيانة، وأشارك خلاصة الدروس المعمارية باللغات العربية والإنجليزية والفرنسية.',
      socialSectionTitle: 'المنصات والحسابات',
      contactSectionTitle: 'التواصل المباشر والاستفسارات',
      featuredProductsTitle: 'أبرز المنتجات الرقمية',
      latestArticlesTitle: 'أحدث المقالات',
      visitProfileLabel: 'فتح الرابط',
      emailCtaLabel: 'أرسل رسالة',
    },
    ads: {
      sponsorLabel: 'إعلان',
      placeholderNote:
        'مساحة محجوزة لإعلانات AdSense — تتفعّل فور إضافة معرّف الناشر الخاص بك.',
    },
    notFound: {
      code: '404',
      title: 'الصفحة غير موجودة',
      description:
        'ربما تم نقل الصفحة أو المقال الذي تبحث عنه، أو تغيّر مساره، أو أنه غير متاح بهذه اللغة.',
      backHomeLabel: 'العودة إلى الرئيسية',
      browseBlogLabel: 'تصفّح المقالات',
    },
    codeBlock: {
      copy: 'نسخ',
      copied: 'تم النسخ',
      copyAriaLabel: 'نسخ مقطع الكود إلى الحافظة',
      languageFallback: 'نص',
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
