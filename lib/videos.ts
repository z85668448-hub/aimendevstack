import type { LocalizedText } from '@/types/product';

export interface TikTokVideoItem {
  id: string;
  tiktokVideoId: string;
  handle: string;
  watchUrl: string;
  embedUrl: string;
  topic: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
}

/**
 * Verified TikTok coding videos from @aimendev98.
 * Rendered via Click-to-Load facade so third-party iframes never slow down
 * initial page load or hurt Core Web Vitals.
 */
const TIKTOK_VIDEOS: readonly TikTokVideoItem[] = Object.freeze([
  {
    id: 'codeium-vscode-ai',
    tiktokVideoId: '7653453033262664968',
    handle: '@aimendev98',
    watchUrl: 'https://www.tiktok.com/@aimendev98/video/7653453033262664968',
    embedUrl:
      'https://www.tiktok.com/player/v1/7653453033262664968?embed_from=webapp_share&music_info=1&description=1&autoplay=1',
    topic: {
      ar: 'أدوات الذكاء الاصطناعي',
      en: 'AI Coding Tools',
      fr: 'Outils IA',
    },
    title: {
      ar: 'تسريع البرمجة داخل VS Code باستخدام Codeium',
      en: 'Speed Up Your VS Code Workflow with Codeium',
      fr: 'Accélérez votre code dans VS Code avec Codeium',
    },
    summary: {
      ar: 'استعراض عملي لإضافة Codeium: التثبيت السريع، الإكمال التلقائي الذكي بضغطة Tab، الدردشة التفاعلية لتصحيح الأخطاء، وفهم سياق المشروع.',
      en: 'A practical look at Codeium in VS Code: quick setup, smart Tab autocomplete, interactive debugging chat, and project-wide context.',
      fr: 'Présentation pratique de Codeium dans VS Code : installation rapide, complétion Tab intelligente, chat de débogage et compréhension du projet.',
    },
  },
  {
    id: 'cursor-ai-coding-workflow',
    tiktokVideoId: '7714415415794863368',
    handle: '@aimendev98',
    watchUrl: 'https://www.tiktok.com/@aimendev98/video/7714415415794863368',
    embedUrl:
      'https://www.tiktok.com/player/v1/7714415415794863368?embed_from=webapp_share&music_info=1&description=1&autoplay=1',
    topic: {
      ar: 'Cursor والذكاء الاصطناعي',
      en: 'Cursor & AI Workflow',
      fr: 'Cursor & IA',
    },
    title: {
      ar: 'الأداة التي تغيّر طريقتك في البرمجة بالذكاء الاصطناعي (Cursor)',
      en: 'Rethink Your AI Coding Workflow with Cursor',
      fr: 'Transformez votre façon de coder avec l’IA grâce à Cursor',
    },
    summary: {
      ar: 'نظرة سريعة على تجربة البرمجة المدعومة بالذكاء الاصطناعي مع Cursor مقارنة بالأساليب التقليدية في كتابة الشيفرة وتعديلها.',
      en: 'A quick look at AI-assisted coding with Cursor compared to traditional manual coding workflows.',
      fr: 'Aperçu rapide du développement assisté par l’IA avec Cursor face aux méthodes de codage classiques.',
    },
  },
  {
    id: 'html-elements-structure',
    tiktokVideoId: '7694492925350120711',
    handle: '@aimendev98',
    watchUrl: 'https://www.tiktok.com/@aimendev98/video/7694492925350120711',
    embedUrl:
      'https://www.tiktok.com/player/v1/7694492925350120711?embed_from=webapp_share&music_info=1&description=1&autoplay=1',
    topic: {
      ar: 'أساسيات HTML',
      en: 'HTML Basics',
      fr: 'Bases HTML',
    },
    title: {
      ar: 'كيف تُبنى عناصر HTML؟ القاعدة الأساسية للوسوم',
      en: 'How Are HTML Elements Built? Core Tag Structure',
      fr: 'Comment construire les éléments HTML ? La règle de base',
    },
    summary: {
      ar: 'شرح مبسّط للقاعدة الجوهرية في HTML: كيف يتكون كل عنصر من وسم بداية، ومحتوى، ووسم نهاية بطريقة عملية للمبتدئين.',
      en: 'A clear breakdown of the foundational HTML rule: opening tag, content, and closing tag for web development beginners.',
      fr: 'Explication claire de la règle fondamentale en HTML : balise ouvrante, contenu et balise fermante pour débuter sereinement.',
    },
  },
]);

export function getFeaturedVideos(): readonly TikTokVideoItem[] {
  return TIKTOK_VIDEOS;
}
