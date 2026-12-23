import type { Locale } from '@/types/i18n';
import type { DigitalProduct } from '@/types/product';

/**
 * Single source of truth for all digital products across the homepage,
 * Links Hub (`/[locale]/links`), and in-article/end-of-article promo cards.
 *
 * All titles, prices, URLs, and feature details are verified directly
 * against their live Payhip listings.
 */
const DIGITAL_PRODUCTS: readonly DigitalProduct[] = Object.freeze([
  {
    id: 'wordpress-nextjs-cursor-playbook',
    slug: 'wordpress-nextjs-cursor-playbook',
    badge: 'ebook',
    title: {
      ar: 'الدليل الشامل لبناء المواقع الإلكترونية بـ WordPress و Next.js باستخدام Cursor (PDF — 73 صفحة)',
      en: 'Building Websites with WordPress & Next.js Using Cursor: The Zero-to-Pro Engineering Playbook',
      fr: 'Guide Complet : Créer des Sites Web avec WordPress & Next.js grâce à Cursor (PDF — 43 pages)',
    },
    tagline: {
      ar: 'خارطة طريق متكاملة لدمج WordPress و Next.js App Router و Cursor AI IDE مع قواعد .cursor/rules و12 أمراً متقدماً و3 مشاريع كاملة.',
      en: 'A 16-chapter engineering handbook with 12 production labs, Cursor 4-mode workflows, .cursor/rules/*.mdc blueprints, and Headless WordPress + Next.js.',
      fr: 'Un guide pratique en 5 parties et 14 chapitres combinant WordPress, Next.js App Router et Cursor AI IDE avec 12 prompts prêts à copier et 3 projets complets.',
    },
    description: {
      ar: 'كتاب رقمي عربي في 73 صفحة (5 أجزاء و14 فصلاً) يجمع تطوير WordPress الاحترافي وNext.js App Router ومعمارية Headless مع قواعد .cursor/rules و.cursorignore و12 أمراً احترافياً لـ Cursor وقائمة فحص من 30 نقطة وخطة إتقان لـ 8 أسابيع.',
      en: 'An English PDF engineering playbook (16 chapters, 12 production labs) covering Cursor workflows (Tab, Inline Edit, Ask, Agent), scoped .cursor/rules/*.mdc packs, WordPress Block Themes & WooCommerce, Next.js App Router, Headless On-Demand ISR, and a complete Prompt Vault.',
      fr: 'Un guide PDF en français de 43 pages (5 parties, 14 chapitres) détaillant la configuration de Cursor (méthode R-C-T-C, .cursor/rules), WordPress sur mesure, Next.js App Router, Headless ISR, 3 projets complets et une checklist de mise en ligne en 30 points.',
    },
    highlights: {
      ar: [
        'ملفات .cursor/rules و.cursorignore جاهزة ومكتبة من 12 أمراً احترافياً متقدماً لـ Cursor AI IDE',
        'مسار WordPress (قوالب مخصصة، theme.json، إضافة PHP آمنة، WooCommerce) ومسار Next.js App Router الكامل',
        'معمارية Headless WordPress + Next.js مع On-Demand ISR عبر Webhooks و3 مشاريع تطبيقية كاملة',
        'قائمة فحص قبل الإطلاق (30 نقطة)، معجم تقني عربي/إنجليزي، وخطة إتقان لـ 8 أسابيع',
      ],
      en: [
        'Master Cursor 4 modes (Tab, Inline Edit, Ask, Agent) with .cursor/rules/*.mdc blueprints and a ready-to-paste Prompt Vault',
        'WordPress 6.x Block Themes, theme.json v3, WP-CLI, WooCommerce HPOS, and Next.js App Router + Server Actions + Edge Auth',
        'Headless WordPress + Next.js with WPGraphQL/REST, save_post On-Demand ISR webhooks, Docker Compose, and Vercel CI',
        'Includes 16 chapters, 12 hands-on production labs, and free personal/commercial use of all snippets and prompts',
      ],
      fr: [
        'Configuration complète de Cursor (Tab, Inline Edit, Agent, méthode R-C-T-C), .cursor/rules et 12 prompts avancés',
        'Parcours WordPress (LocalWP, theme.json, plugin PHP sécurisé, WooCommerce) et Next.js App Router moderne',
        'Architecture Headless WordPress + Next.js avec On-Demand ISR par Webhook et 3 projets complets à réaliser',
        'Checklist de mise en ligne en 30 points, aide-mémoire CLI, glossaire FR/EN et plan freelance sur 30 jours',
      ],
    },
    pricePlaceholder: {
      ar: '$12 USD',
      en: '$12 USD',
      fr: '12 $US',
    },
    checkoutUrl: {
      ar: 'https://payhip.com/b/NSLUs',
      en: 'https://payhip.com/b/QLfwE',
      fr: 'https://payhip.com/b/Xhkgc',
    },
    ctaLabel: {
      ar: 'احصل على الكتاب عبر Payhip',
      en: 'Get the Playbook on Payhip',
      fr: 'Obtenir le guide sur Payhip',
    },
    featured: true,
  },
  {
    id: 'practical-programming-projects-guide',
    slug: 'practical-programming-projects-guide',
    badge: 'guide',
    title: {
      ar: 'دليل مشاريع البرمجة العملية (PDF) — 17 مشروعاً متكاملاً في 80 صفحة',
      en: 'Practical Programming Projects Guide (PDF) — 17 Complete Projects in 80 Pages',
      fr: 'Guide Pratique des Projets de Programmation (PDF) — 17 Projets Complets en 80 Pages',
    },
    tagline: {
      ar: '17 مشروعاً برمجياً حقيقياً متدرجاً من المبتدئ إلى المتقدم مع هيكل الملفات والأكواد وخطة 12 أسبوعاً.',
      en: '17 real-world programming projects from beginner to advanced with folder structures, complete code examples, and a 12-week roadmap.',
      fr: '17 projets de programmation concrets du niveau débutant à avancé, avec structure de fichiers, exemples de code et plan sur 12 semaines.',
    },
    description: {
      ar: 'دليل تطبيقي في 80 صفحة بصيغة PDF ينقلك من مشاهدة الدروس إلى بناء مشاريع حقيقية لمعرض أعمالك عبر 6 مشاريع للمبتدئين، 6 للمتوسطين، و5 مشاريع متقدمة مع خطة تطبيق لمدة 12 أسبوعاً وملحق Docker والاختبارات والنشر.',
      en: 'An 80-page Arabic PDF handbook featuring 6 beginner, 6 intermediate, and 5 advanced hands-on projects—complete with MVP requirements, file architecture, code examples, testing checklists, a 12-week plan, and Docker/deployment appendices.',
      fr: 'Un guide PDF en arabe de 80 pages regroupant 6 projets débutants, 6 intermédiaires et 5 avancés, avec spécifications MVP, architecture, exemples de code, plan sur 12 semaines et annexes Docker/déploiement.',
    },
    highlights: {
      ar: [
        '17 مشروعاً متكاملاً: 6 للمبتدئين، 6 للمستوى المتوسط، و5 مشاريع متقدمة (مثل RAG وRedis وWebhooks)',
        'هيكل الملفات والمجلدات القياسي ومثال برمجي عملي وأبرز الأخطاء الشائعة في كل مشروع',
        'خطة تطبيق عملية لمدة 12 أسبوعاً مع قائمة تحقق واختبار قبل إغلاق كل مشروع',
        'ملحق شامل لكتابة README، الاختبارات الآلية، التغليف بـ Docker، النشر السحابي، وعرض المشاريع في المقابلات',
      ],
      en: [
        '17 structured projects: 6 beginner, 6 intermediate, and 5 advanced (including RAG, Redis API gateway, and webhooks)',
        'Standard folder architecture, step-by-step build instructions, code examples, and common pitfalls for every project',
        '12-week execution roadmap plus practical QA checklists before closing each project',
        'Full appendix covering READMEs, automated testing, Docker packaging, cloud deployment, and interview presentation',
      ],
      fr: [
        '17 projets complets : 6 débutants, 6 intermédiaires et 5 avancés (dont RAG, passerelle API Redis et webhooks)',
        'Architecture de fichiers standard, étapes numérotées, exemples de code et erreurs courantes à éviter',
        'Plan de mise en pratique sur 12 semaines et check-lists de vérification pour chaque projet',
        'Annexe dédiée au README, aux tests automatisés, à Docker, au déploiement cloud et aux entretiens techniques',
      ],
    },
    pricePlaceholder: {
      ar: '$9 USD',
      en: '$9 USD',
      fr: '9 $US',
    },
    checkoutUrl: 'https://payhip.com/b/y7HzX',
    ctaLabel: {
      ar: 'احصل على الدليل عبر Payhip',
      en: 'Get the Guide on Payhip',
      fr: 'Obtenir le guide sur Payhip',
    },
    featured: true,
  },
  {
    id: 'nextjs-security-auth-starter-kit',
    slug: 'nextjs-security-auth-starter-kit',
    badge: 'starter-kit',
    title: {
      ar: 'Next.js Security & Auth Starter Kit',
      en: 'Next.js Security & Auth Starter Kit',
      fr: 'Next.js Security & Auth Starter Kit',
    },
    tagline: {
      ar: 'طبقة حماية جاهزة للإنتاج في 6 ملفات TypeScript نظيفة ومتوافقة 100% مع Edge Runtime مع ترخيص تجاري.',
      en: 'Production-ready Next.js security layer in 6 standalone TypeScript modules, 100% Edge Runtime compatible, with commercial license.',
      fr: 'Couche de sécurité Next.js prête pour la production en 6 modules TypeScript autonomes, 100 % compatible Edge Runtime, avec licence commerciale.',
    },
    description: {
      ar: 'حزمة انطلاق عملية (ملف ZIP) توفر 6 وحدات أمنية جاهزة بدون فرض قاعدة بيانات أو مزود مصادقة محدد: فحص متغيرات البيئة بـ Zod، محدد معدل الطلبات O(1)، جلسات HMAC-SHA256 عبر Web Crypto API، صلاحيات RBAC وترويسات الأمان، تنقية XSS، ومغلّف Server Actions الآمن.',
      en: 'A lightweight ZIP starter kit delivering 6 database-agnostic security modules: Zod env validation, O(1) weighted sliding-window rate limiting, Edge HMAC-SHA256 sessions via Web Crypto API, RBAC + security headers, XSS sanitization schemas, and a safe Server Actions wrapper.',
      fr: 'Un kit de démarrage ZIP fournissant 6 modules de sécurité agnostiques : validation env avec Zod, rate limiting O(1), sessions HMAC-SHA256 compatibles Edge (Web Crypto API), RBAC + en-têtes de sécurité, schémas anti-XSS et wrapper Server Actions sécurisé.',
    },
    highlights: {
      ar: [
        '6 ملفات TypeScript مستقلة تعمل فوراً بدون قاعدة بيانات أو Redis وقابلة للربط بـ Supabase أو Clerk أو Auth.js أو jose',
        'جلسات موقّعة بـ HMAC-SHA256 عبر Web Crypto API وحماية Open Redirect مع أدوار USER / MODERATOR / ADMIN',
        'محدد معدل طلبات O(1) مع تنظيف تلقائي للذاكرة، وفحص صارم لمتغيرات .env بـ Zod، ومغلّف createSafeAction()',
        'يشمل ترخيصاً تجارياً (LICENSE.txt) للاستخدام في عدد غير محدود من مشاريعك الشخصية ومشاريع العملاء',
      ],
      en: [
        '6 standalone TypeScript modules with zero database lock-in (integrates with Supabase, Clerk, Auth.js, or jose)',
        'Edge-compatible HMAC-SHA256 sessions via Web Crypto API, Open Redirect protection, and USER / MODERATOR / ADMIN roles',
        'O(1) sliding-window rate limiter with memory cleanup, strict Zod env validation, XSS sanitization, and createSafeAction()',
        'Includes a commercial license (LICENSE.txt) for unlimited personal, commercial, and client projects',
      ],
      fr: [
        '6 modules TypeScript autonomes sans dépendance imposée (compatible Supabase, Clerk, Auth.js ou jose)',
        'Sessions HMAC-SHA256 via Web Crypto API, protection Open Redirect et rôles USER / MODERATOR / ADMIN',
        'Rate limiter O(1) avec nettoyage mémoire, validation .env via Zod, filtrage XSS et wrapper createSafeAction()',
        'Licence commerciale incluse (LICENSE.txt) pour un nombre illimité de projets personnels et clients',
      ],
    },
    pricePlaceholder: {
      ar: '$7 USD',
      en: '$7 USD',
      fr: '7 $US',
    },
    checkoutUrl: 'https://payhip.com/b/tEYQp',
    ctaLabel: {
      ar: 'احصل على الحزمة عبر Payhip',
      en: 'Get the Starter Kit on Payhip',
      fr: 'Obtenir le kit sur Payhip',
    },
    featured: true,
  },
  {
    id: 'html-css-complete-guide',
    slug: 'html-css-complete-guide',
    badge: 'ebook',
    title: {
      ar: 'الدليل الشامل لتعلم HTML و CSS من الصفر إلى الاحتراف (PDF — 87 صفحة)',
      en: 'Complete HTML & CSS Guide from Scratch (Arabic PDF — 87 Pages)',
      fr: 'Guide Complet HTML & CSS de Zéro à Pro (PDF Arabe — 87 Pages)',
    },
    tagline: {
      ar: 'كتاب رقمي مبسّط للمبتدئين في 10 وحدات تعليمية و10 ورش عمل ومشاريع متكاملة وبنك اختبارات ذاتية.',
      en: 'Beginner-friendly 87-page Arabic PDF featuring 10 structured units, 10 workshops, portfolio projects, and self-assessment quizzes.',
      fr: 'Livre numérique en arabe de 87 pages pour débutants : 10 unités, 10 ateliers pratiques, projets portfolio et quiz corrigés.',
    },
    description: {
      ar: 'كتاب رقمي بالعربية في 87 صفحة بصيغة PDF يأخذك خطوة بخطوة من أساسيات الويب وHTML5 وCSS3 (بما فيها Box Model وFlexbox وCSS Grid والتصميم المتجاوب) حتى بناء صفحة هبوط وموقع مطعم وكافيه مع 30 سؤال اختيار من متعدد و10 تحديات اكتشف الخطأ وخطة 30 يوماً للعمل الحر.',
      en: 'An 87-page Arabic PDF book taking complete beginners from HTML5 and CSS3 fundamentals (Box Model, Flexbox, CSS Grid, responsive design) to full portfolio projects, 30 MCQs, 10 debugging challenges, DevTools/SEO appendices, and a 30-day freelance plan.',
      fr: 'Un guide PDF en arabe de 87 pages guidant les débutants de HTML5 et CSS3 (Box Model, Flexbox, CSS Grid, responsive) jusqu’à des projets complets, avec 30 QCM, 10 défis de débogage, annexes DevTools/SEO et plan freelance 30 jours.',
    },
    highlights: {
      ar: [
        '10 وحدات تعليمية و10 ورش عمل تطبيقية تغطي HTML5 وCSS3 وFlexbox وCSS Grid والتصميم المتجاوب',
        'مشاريع متكاملة لمعرض الأعمال (صفحة هبوط، موقع مطعم وكافيه، و3 مشاريع مصغرة + 8 وصفات واجهات)',
        'بنك اختبارات ذاتية: 30 سؤال اختيار من متعدد و10 تحديات «اكتشف الخطأ» مع الحلول المشروحة',
        'ملاحق DevTools وSEO وقاموس المصطلحات وخطة 30 يوماً للانطلاق في العمل الحر',
      ],
      en: [
        '10 progressive units and 10 hands-on workshops covering HTML5, CSS3, Box Model, Flexbox, CSS Grid, and responsive layouts',
        'Portfolio projects: a landing page, a restaurant/café site, 3 mini-projects, plus 8 copy-ready UI recipes',
        'Self-assessment bank with 30 multiple-choice questions and 10 debugging challenges with explained solutions',
        'DevTools and SEO reference guide, HTML5/CSS3 cheat sheets, glossary, and a 30-day freelance launch plan',
      ],
      fr: [
        '10 unités progressives et 10 ateliers couvrant HTML5, CSS3, Box Model, Flexbox, CSS Grid et le design responsive',
        'Projets complets : page d’atterrissage, site de restaurant/café, 3 mini-projets et 8 recettes UI prêtes à copier',
        'Banque d’auto-évaluation : 30 QCM et 10 défis de débogage avec corrigés détaillés',
        'Annexes DevTools, SEO, glossaire et plan de 30 jours pour démarrer en freelance',
      ],
    },
    pricePlaceholder: {
      ar: '$8 USD',
      en: '$8 USD',
      fr: '8 $US',
    },
    checkoutUrl: 'https://payhip.com/b/6wyMh',
    ctaLabel: {
      ar: 'احصل على الكتاب عبر Payhip',
      en: 'Get the eBook on Payhip',
      fr: 'Obtenir le livre sur Payhip',
    },
    featured: false,
  },
  {
    id: 'ai-building-guide-non-programmers',
    slug: 'ai-building-guide-non-programmers',
    badge: 'guide',
    title: {
      ar: 'دليل البناء بالذكاء الاصطناعي لغير المبرمجين (PDF — 10 فصول)',
      en: 'AI Website Building Guide for Non-Programmers (Arabic PDF — 10 Chapters)',
      fr: 'Guide de Création Web par l’IA pour Non-Développeurs (PDF Arabe — 10 Chapitres)',
    },
    tagline: {
      ar: 'من فكرة إلى موقع عربي منشور خلال 48 ساعة باستخدام أدوات الذكاء الاصطناعي ومكتبة من 16 قالباً جاهزاً.',
      en: 'Go from idea to a published Arabic RTL website in 48 hours using AI tools, a Mini-PRD worksheet, and 16 ready-to-copy prompt templates.',
      fr: 'Passez d’une idée à un site arabe RTL publié en 48 heures grâce aux outils IA, au modèle Mini-PRD et à 16 prompts prêts à copier.',
    },
    description: {
      ar: 'دليل عملي بالعربية في 10 فصول بصيغة PDF يشرح خريطة الويب ومصفوفة اختيار أدوات الذكاء الاصطناعي (Bolt.new وLovable وv0 وClaude وGemini وCursor)، مع ورقة Mini-PRD ودليل الهوية العربية (RTL) و16 قالب أوامر وربط واتساب وFormspree وPayhip والنشر المجاني على Netlify وVercel.',
      en: 'A 10-chapter Arabic PDF handbook covering web fundamentals, choosing among Bolt.new, Lovable, v0, Claude, Gemini, and Cursor, a Mini-PRD worksheet, Arabic RTL design & fonts, 16 prompt templates, no-code Payhip/Formspree/WhatsApp integration, and free Netlify/Vercel publishing.',
      fr: 'Un guide PDF en arabe de 10 chapitres couvrant les bases du web, le choix entre Bolt.new, Lovable, v0, Claude, Gemini et Cursor, une fiche Mini-PRD, 16 modèles de prompts, l’intégration Payhip/Formspree/WhatsApp sans code et le déploiement gratuit sur Netlify et Vercel.',
    },
    highlights: {
      ar: [
        'مصفوفة اختيار أداة الذكاء الاصطناعي الأنسب بين Bolt.new وLovable وv0 وClaude وGemini وCursor',
        'ورقة عمل Mini-PRD، دليل الهوية العربية (RTL) مع 4 لوحات ألوان، ومكتبة من 16 قالب أوامر جاهز للنسخ',
        'مشروع تطبيقي كامل مع ربط واتساب وFormspree وزر بيع Payhip دون كتابة كود',
        'حلول لأشهر 8 مشاكل في المواقع العربية + خطوات النشر المجاني على Netlify وVercel وخطة الـ 48 ساعة',
      ],
      en: [
        'Decision matrix for choosing between Bolt.new, Lovable, v0, Claude, Gemini, and Cursor without overwhelm',
        'Mini-PRD worksheet, Arabic RTL visual identity guide with 4 color palettes, and 16 tested prompt templates',
        'Complete hands-on product page build with no-code WhatsApp, Formspree, and Payhip integrations',
        'Troubleshooting guide for 8 common Arabic site issues, free Netlify/Vercel publishing steps, and a 48-hour launch plan',
      ],
      fr: [
        'Matrice de choix entre Bolt.new, Lovable, v0, Claude, Gemini et Cursor selon votre projet',
        'Modèle Mini-PRD, guide d’identité visuelle arabe RTL (4 palettes) et 16 modèles de prompts prêts à copier',
        'Projet pratique complet avec intégration WhatsApp, Formspree et Payhip sans écrire de code',
        'Solutions aux 8 problèmes courants des sites arabes, déploiement gratuit Netlify/Vercel et plan 48 heures',
      ],
    },
    pricePlaceholder: {
      ar: '$5 USD',
      en: '$5 USD',
      fr: '5 $US',
    },
    checkoutUrl: 'https://payhip.com/b/jl50D',
    ctaLabel: {
      ar: 'احصل على الدليل عبر Payhip',
      en: 'Get the Guide on Payhip',
      fr: 'Obtenir le guide sur Payhip',
    },
    featured: true,
  },
]);

export function getAllProducts(): readonly DigitalProduct[] {
  return DIGITAL_PRODUCTS;
}

export function getFeaturedProducts(): readonly DigitalProduct[] {
  return DIGITAL_PRODUCTS.filter((product) => product.featured);
}

export function getProductById(id: string): DigitalProduct | undefined {
  return DIGITAL_PRODUCTS.find((product) => product.id === id);
}

export function resolveProductCheckoutUrl(
  product: DigitalProduct,
  locale: Locale
): string {
  if (typeof product.checkoutUrl === 'string') {
    return product.checkoutUrl;
  }

  return product.checkoutUrl[locale];
}
