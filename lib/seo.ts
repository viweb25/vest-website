import type { Metadata } from 'next';
import { SITE_URL } from '@/data/sitemapData';

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: 'website' | 'article';
  image?: string;
}

export const BRAND_NAME = 'VEST Innovations';
export const LEGAL_ENTITY_NAME = 'VEST Innovations Private Limited';
export const CONFIRMED_CONTACT_EMAIL = 'info@vestinnovations.com';
export const DEFAULT_OG_IMAGE = '/images/logo.png';

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
  type = 'website',
  image = DEFAULT_OG_IMAGE,
}: PageSeoOptions): Metadata {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`;
  const fullUrl = `${SITE_URL}${canonicalPath === '/' ? '' : canonicalPath}`;
  const ogTitle = title.includes(BRAND_NAME) ? title : `${title} | ${BRAND_NAME}`;
  const ogImageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: ogTitle,
      description,
      url: fullUrl,
      siteName: BRAND_NAME,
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
          follow: false,
        },
      }
      : {}),
  };
}
