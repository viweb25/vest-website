import type { Metadata } from 'next';
import { SITE_URL } from '@/data/sitemapData';

export const SEO_LANGUAGES = ['en', 'ta', 'de', 'es', 'ar', 'fr', 'zh', 'ja', 'ko', 'nl', 'pt', 'it'] as const;
export type SeoLanguage = (typeof SEO_LANGUAGES)[number];

export const NON_DEFAULT_SEO_LANGUAGES = ['ta', 'de', 'es', 'ar', 'fr', 'zh', 'ja', 'ko', 'nl', 'pt', 'it'] as const;
export type NonDefaultSeoLanguage = (typeof NON_DEFAULT_SEO_LANGUAGES)[number];

const OG_LOCALE_MAP: Record<SeoLanguage, string> = {
  en: 'en_US',
  ta: 'ta_IN',
  de: 'de_DE',
  es: 'es_ES',
  ar: 'ar_AE',
  fr: 'fr_FR',
  zh: 'zh_CN',
  ja: 'ja_JP',
  ko: 'ko_KR',
  nl: 'nl_NL',
  pt: 'pt_BR',
  it: 'it_IT',
};

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  follow?: boolean;
  type?: 'website' | 'article';
  image?: string;
  lang?: SeoLanguage;
}

export const BRAND_NAME = 'VEST Innovations';
export const LEGAL_ENTITY_NAME = 'VEST Innovations Private Limited';
export const CONFIRMED_CONTACT_EMAIL = 'info@vestinnovations.com';
export const DEFAULT_OG_IMAGE = '/images/og-default.jpg';

export function normalizeCanonicalPath(path: string): string {
  const trimmed = path.trim();
  if (!trimmed || trimmed === '/') return '/';
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

export function buildLocalizedUrl(path: string, lang: SeoLanguage = 'en'): string {
  const normalized = normalizeCanonicalPath(path);
  const suffix = normalized === '/' ? '' : normalized;
  if (lang === 'en') {
    return `${SITE_URL}${suffix}`;
  }
  return `${SITE_URL}/${lang}${suffix}`;
}

export function buildLanguageAlternates(path: string): Record<string, string> {
  const canonicalUrl = buildLocalizedUrl(path, 'en');
  return {
    en: canonicalUrl,
    ta: buildLocalizedUrl(path, 'ta'),
    de: buildLocalizedUrl(path, 'de'),
    es: buildLocalizedUrl(path, 'es'),
    ar: buildLocalizedUrl(path, 'ar'),
    fr: buildLocalizedUrl(path, 'fr'),
    zh: buildLocalizedUrl(path, 'zh'),
    ja: buildLocalizedUrl(path, 'ja'),
    ko: buildLocalizedUrl(path, 'ko'),
    nl: buildLocalizedUrl(path, 'nl'),
    pt: buildLocalizedUrl(path, 'pt'),
    it: buildLocalizedUrl(path, 'it'),
    'x-default': canonicalUrl,
  };
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
  follow,
  type = 'website',
  image = DEFAULT_OG_IMAGE,
  lang = 'en',
}: PageSeoOptions): Metadata {
  const canonicalPath = normalizeCanonicalPath(path);
  const fullUrl = buildLocalizedUrl(canonicalPath, lang);
  const canonicalForLang =
    lang === 'en'
      ? canonicalPath
      : `/${lang}${canonicalPath === '/' ? '' : canonicalPath}`;
  const ogTitle = title.includes(BRAND_NAME) ? title : `${title} | ${BRAND_NAME}`;
  const ogImageUrl = image.startsWith('http') ? image : `${SITE_URL}${encodeURI(image)}`;

  return {
    title: {
      absolute: ogTitle,
    },
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalForLang,
      ...(!noIndex ? { languages: buildLanguageAlternates(canonicalPath) } : {}),
    },
    openGraph: {
      title: ogTitle,
      description,
      url: fullUrl,
      siteName: BRAND_NAME,
      locale: OG_LOCALE_MAP[lang],
      type,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: [ogImageUrl],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: follow ?? false,
          },
        }
      : {}),
  };
}
