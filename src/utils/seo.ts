import {
  SITE_TITLE,
  SITE_HOME_TITLE,
  SITE_DESCRIPTION,
  SITE_URL,
  AUTHOR,
  SEO_CONFIG,
} from '../consts';
import { SOCIAL_IMAGE_MANIFEST } from '../data/socialImageManifest';

// Simplified SEO configuration interface
export interface SEOConfig {
  title: string;
  /**
   * Appended to the HTML <title> as "Title · Suffix" so tabs, bookmarks and
   * history say where a page came from. Defaults to the site name; `false`
   * leaves the title bare.
   */
  titleSuffix?: string | false;
  /**
   * Title for share previews. Defaults to the bare page title: every app that
   * renders og:title already shows the domain or og:site_name next to it.
   */
  ogTitle?: string;
  description?: string;
  path?: string;
  heroImage?: string; // Primary image for social sharing
  imageAlt?: string;
  author?: string;
  keywords?: string[];
  pubDate?: Date;
  updatedDate?: Date;
  type?: 'website' | 'article';
  locale?: string;
  robots?: string;
}

// Simplified meta tags interface
export interface MetaTags {
  title: string;
  ogTitle: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogImageAlt: string;
  author: string;
  keywords: string;
  pubDate?: string;
  updatedDate?: string;
  robots: string;
  locale: string;
  ogType: 'website' | 'article';
}

/** Strip trailing slashes except for the site root. */
export function normalizeSeoPath(path: string): string {
  if (!path || path === '/') return '/';
  // Absolute URLs: normalize pathname only
  if (/^https?:\/\//i.test(path)) {
    const url = new URL(path);
    url.pathname = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '/';
    return `${url.pathname}${url.search}${url.hash}`;
  }
  const [pathname, ...rest] = path.split('?');
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  return rest.length ? `${cleanPath}?${rest.join('?')}` : cleanPath;
}

// Generate canonical URL (always absolute, no trailing slash except homepage)
export function generateCanonicalUrl(path: string): string {
  const normalized = normalizeSeoPath(path);
  return new URL(normalized, SITE_URL).href;
}

// Generate image URL for social/meta tags, with proper heroImage prioritization.
// Uses a build-time manifest to map AVIF (and other) originals to social-safe JPEG/PNG variants.
export function generateImageUrl(heroImage?: string): string {
  // Priority: heroImage > default 1200×630 social JPEG
  const originalPath = heroImage || SEO_CONFIG.defaultImage;

  // If we have a generated social-safe variant for this path, prefer it.
  // Keys are web paths like "/foo/bar.avif".
  const socialPath = SOCIAL_IMAGE_MANIFEST[originalPath] || originalPath;

  return new URL(socialPath, SITE_URL).href;
}

/** Generated social cards (scripts/generate-social-images.js) are always this size. */
export const SOCIAL_CARD_SIZE = { width: 1200, height: 630 } as const;

/** True when the URL is one of the generated 1200×630 social JPEGs. */
export function isSocialCardUrl(url: string): boolean {
  return new URL(url).pathname.startsWith('/social/images/');
}

// Detect Open Graph type
export function detectOGType(pubDate?: Date, type?: string): 'article' | 'website' {
  return pubDate || type === 'article' ? 'article' : 'website';
}

/**
 * Search results cut titles at about 60 characters. Past that, the suffix goes so the
 * post's own title shows in full (or as much of it as fits). The title itself is never cut.
 */
export const TITLE_MAX_LENGTH = 60;

// Generate optimized meta tags
export function generateMetaTags(config: SEOConfig): MetaTags {
  const {
    title,
    titleSuffix = SITE_TITLE,
    ogTitle: ogTitleOverride,
    description = SITE_DESCRIPTION,
    path,
    heroImage,
    imageAlt,
    author = AUTHOR.name,
    keywords = [],
    pubDate,
    updatedDate,
    type,
    locale = SEO_CONFIG.defaultLocale,
    robots = SEO_CONFIG.defaultRobots,
  } = config;

  const isHomepage = path === '/' || path === '';
  const fullTitle = isHomepage
    ? SITE_HOME_TITLE
    : titleSuffix && `${title} · ${titleSuffix}`.length <= TITLE_MAX_LENGTH
      ? `${title} · ${titleSuffix}`
      : title;
  const ogTitle = ogTitleOverride ?? (isHomepage ? SITE_HOME_TITLE : title);
  const canonical = path ? generateCanonicalUrl(path) : '';
  const ogImage = generateImageUrl(heroImage);
  const ogImageAlt =
    imageAlt || (heroImage ? `${title} - ${SITE_TITLE}` : SEO_CONFIG.defaultImageAlt);
  const ogType = detectOGType(pubDate, type);

  return {
    title: fullTitle,
    ogTitle,
    description: generateOptimizedDescription(description),
    canonical,
    ogImage,
    ogImageAlt,
    author,
    keywords: keywords.join(', '),
    pubDate: pubDate?.toISOString(),
    updatedDate: updatedDate?.toISOString(),
    robots,
    locale,
    ogType,
  };
}

// Generate keywords from tags and categories
export function generateKeywords(tags?: string[], categories?: string[]): string[] {
  const keywords: string[] = [];

  if (tags) keywords.push(...tags);
  if (categories) keywords.push(...categories);

  return [...new Set(keywords)]; // Remove duplicates
}

// Generate image alt text
export function generateImageAlt(title: string): string {
  return `${title} - ${SITE_TITLE}`;
}

export const META_DESCRIPTION_MAX_LENGTH = 160;

// Shorten a meta description to fit search snippets. Prefer whole sentences
// (keeping their own punctuation); otherwise cut at a word boundary and end
// with an ellipsis. The result never exceeds maxLength.
export function generateOptimizedDescription(
  description: string,
  maxLength: number = META_DESCRIPTION_MAX_LENGTH,
): string {
  const text = description.replace(/\s+/g, ' ').trim();
  if (text.length <= maxLength) return text;

  const sentences = text.match(/[^.!?]+[.!?]+["'’”)]*(\s+|$)/g) ?? [];
  let bySentence = '';
  for (const sentence of sentences) {
    const next = bySentence + sentence;
    if (next.trimEnd().length > maxLength) break;
    bySentence = next;
  }
  bySentence = bySentence.trim();
  if (bySentence.length >= maxLength * 0.6) return bySentence;

  const budget = maxLength - 1; // room for the ellipsis
  let cut = text.slice(0, budget + 1);
  const lastSpace = cut.lastIndexOf(' ');
  cut = lastSpace > 0 ? cut.slice(0, lastSpace) : text.slice(0, budget);
  cut = cut.replace(/[\s,;:–—-]+$/u, '');
  return `${cut}…`;
}

// Constants for consistent usage
export const DEFAULT_LOCALE = SEO_CONFIG.defaultLocale;
