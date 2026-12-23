import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type {
  BlogFrontmatter,
  BlogPost,
  BlogPostMeta,
  PostQueryOptions,
  TocHeading,
} from '@/types/blog';
import type { Locale } from '@/types/i18n';

const CONTENT_ROOT = path.join(process.cwd(), 'content');

interface LocalePostCache {
  postsMap: Map<string, BlogPost>;
  sortedAllMeta: readonly BlogPostMeta[];
  sortedPublishedMeta: readonly BlogPostMeta[];
}

const localeCache = new Map<Locale, LocalePostCache>();

function isDevelopment(): boolean {
  return process.env.NODE_ENV === 'development';
}

function shouldIncludeDrafts(options?: PostQueryOptions): boolean {
  if (options?.includeDrafts !== undefined) {
    return options.includeDrafts;
  }

  return isDevelopment();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readRequiredString(
  data: Record<string, unknown>,
  field: string,
  filePath: string
): string {
  const raw = data[field];
  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw.trim();
  }

  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10);
  }

  throw new Error(
    `Invalid or missing frontmatter field "${field}" in ${filePath}`
  );
}

function readOptionalString(
  data: Record<string, unknown>,
  field: string,
  filePath: string
): string | undefined {
  const raw = data[field];
  if (raw === undefined || raw === null || raw === '') {
    return undefined;
  }

  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw.trim();
  }

  throw new Error(
    `Invalid optional frontmatter field "${field}" in ${filePath}`
  );
}

function readOptionalBoolean(
  data: Record<string, unknown>,
  field: string,
  filePath: string
): boolean | undefined {
  const raw = data[field];
  if (raw === undefined || raw === null) {
    return undefined;
  }

  if (typeof raw === 'boolean') {
    return raw;
  }

  throw new Error(
    `Invalid optional boolean frontmatter field "${field}" in ${filePath}`
  );
}

function parseFrontmatter(
  rawData: unknown,
  fallbackSlug: string,
  filePath: string
): BlogFrontmatter {
  if (!isRecord(rawData)) {
    throw new Error(`Frontmatter must be a YAML object in ${filePath}`);
  }

  const title = readRequiredString(rawData, 'title', filePath);
  const description = readRequiredString(rawData, 'description', filePath);
  const date = readRequiredString(rawData, 'date', filePath);
  const category = readRequiredString(rawData, 'category', filePath);
  const readingTime = readRequiredString(rawData, 'readingTime', filePath);
  const slug = readOptionalString(rawData, 'slug', filePath) ?? fallbackSlug;
  const linkedProductId = readOptionalString(
    rawData,
    'linkedProductId',
    filePath
  );
  const draft = readOptionalBoolean(rawData, 'draft', filePath) ?? false;

  const frontmatter: BlogFrontmatter = {
    title,
    description,
    date,
    category,
    readingTime,
    slug,
    draft,
  };

  if (linkedProductId !== undefined) {
    frontmatter.linkedProductId = linkedProductId;
  }

  return frontmatter;
}

function compareDatesDescending(a: BlogPostMeta, b: BlogPostMeta): number {
  const timeA = Date.parse(a.date);
  const timeB = Date.parse(b.date);

  if (!Number.isNaN(timeA) && !Number.isNaN(timeB) && timeA !== timeB) {
    return timeB - timeA;
  }

  return b.date.localeCompare(a.date);
}

function ensureLocaleCache(locale: Locale): LocalePostCache {
  if (!isDevelopment()) {
    const cached = localeCache.get(locale);
    if (cached) {
      return cached;
    }
  }

  const localeDir = path.join(CONTENT_ROOT, locale);
  const postsMap = new Map<string, BlogPost>();
  const allMetaList: BlogPostMeta[] = [];

  if (fs.existsSync(localeDir)) {
    const entries = fs.readdirSync(localeDir, { withFileTypes: true });

    for (const entry of entries) {
      if (!entry.isFile() || !entry.name.endsWith('.mdx')) {
        continue;
      }

      const filePath = path.join(localeDir, entry.name);
      const rawSource = fs.readFileSync(filePath, 'utf8');
      const parsed = matter(rawSource);
      const fallbackSlug = entry.name.replace(/\.mdx$/, '');
      const frontmatter = parseFrontmatter(parsed.data, fallbackSlug, filePath);

      const meta: BlogPostMeta = {
        ...frontmatter,
        locale,
        draft: frontmatter.draft ?? false,
      };

      const post: BlogPost = {
        meta,
        content: parsed.content,
      };

      postsMap.set(meta.slug, post);
      allMetaList.push(meta);
    }
  }

  allMetaList.sort(compareDatesDescending);
  const sortedAllMeta: readonly BlogPostMeta[] = Object.freeze(allMetaList);
  const sortedPublishedMeta: readonly BlogPostMeta[] = Object.freeze(
    allMetaList.filter((post) => !post.draft)
  );

  const entryCache: LocalePostCache = {
    postsMap,
    sortedAllMeta,
    sortedPublishedMeta,
  };

  if (!isDevelopment()) {
    localeCache.set(locale, entryCache);
  }

  return entryCache;
}

export function getPostBySlug(
  locale: Locale,
  slug: string,
  options?: PostQueryOptions
): BlogPost | null {
  const { postsMap } = ensureLocaleCache(locale);
  const post = postsMap.get(slug) ?? null;

  if (!post) {
    return null;
  }

  if (post.meta.draft && !shouldIncludeDrafts(options)) {
    return null;
  }

  return post;
}

export function getAllPostsMeta(
  locale: Locale,
  options?: PostQueryOptions
): readonly BlogPostMeta[] {
  const { sortedAllMeta, sortedPublishedMeta } = ensureLocaleCache(locale);
  return shouldIncludeDrafts(options) ? sortedAllMeta : sortedPublishedMeta;
}

export function getAllPostSlugs(
  locale: Locale,
  options?: PostQueryOptions
): readonly string[] {
  return getAllPostsMeta(locale, options).map((post) => post.slug);
}

export function getAvailableLocalesForSlug(
  slug: string,
  locales: readonly Locale[],
  options?: PostQueryOptions
): readonly Locale[] {
  return locales.filter((locale) => getPostBySlug(locale, slug, options) !== null);
}

export function getCategories(
  locale: Locale,
  options?: PostQueryOptions
): readonly string[] {
  const posts = getAllPostsMeta(locale, options);
  const seen = new Set<string>();
  const categories: string[] = [];

  for (const post of posts) {
    if (!seen.has(post.category)) {
      seen.add(post.category);
      categories.push(post.category);
    }
  }

  return categories;
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/~~(.*?)~~/g, '$1')
    .replace(/<[^>]+>/g, '')
    .trim();
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function extractHeadings(markdown: string): readonly TocHeading[] {
  const headings: TocHeading[] = [];
  const slugCounts = new Map<string, number>();
  const lines = markdown.split(/\r?\n/);

  let inFencedCodeBlock = false;
  let fenceChar: '`' | '~' | null = null;

  for (const line of lines) {
    const trimmed = line.trim();
    const fenceMatch = /^(```+|~~~+)/.exec(trimmed);

    if (fenceMatch) {
      const marker = fenceMatch[1];
      const char = marker?.[0] === '~' ? '~' : '`';
      if (!inFencedCodeBlock) {
        inFencedCodeBlock = true;
        fenceChar = char;
      } else if (fenceChar === char) {
        inFencedCodeBlock = false;
        fenceChar = null;
      }
      continue;
    }

    if (inFencedCodeBlock) {
      continue;
    }

    const headingMatch = /^(#{2,3})\s+(.+?)\s*#*$/.exec(trimmed);
    if (!headingMatch) {
      continue;
    }

    const hashes = headingMatch[1];
    const rawText = headingMatch[2];
    if (!hashes || !rawText) {
      continue;
    }

    const level: 2 | 3 = hashes.length === 2 ? 2 : 3;
    const cleanText = stripInlineMarkdown(rawText);
    const baseSlug = slugifyHeading(cleanText);

    if (!baseSlug) {
      continue;
    }

    const count = slugCounts.get(baseSlug) ?? 0;
    slugCounts.set(baseSlug, count + 1);
    const id = count === 0 ? baseSlug : `${baseSlug}-${count}`;

    headings.push({ id, text: cleanText, level });
  }

  return headings;
}
