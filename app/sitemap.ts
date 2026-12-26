import type { MetadataRoute } from 'next';
import { getAllSitemapEntries, SITE_URL } from '@/data/sitemapData';
import { NON_DEFAULT_SEO_LANGUAGES } from '@/lib/seo';

const SITEMAP_LAST_MODIFIED = process.env.NEXT_PUBLIC_BUILD_DATE
  ? new Date(process.env.NEXT_PUBLIC_BUILD_DATE)
  : new Date('2026-12-26T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = SITEMAP_LAST_MODIFIED;
  const baseEntries = getAllSitemapEntries();
  const urls: MetadataRoute.Sitemap = [];

  for (const entry of baseEntries) {
    const suffix = entry.href === '/' ? '' : entry.href;
    urls.push({
      url: `${SITE_URL}${suffix}`,
      lastModified,
      changeFrequency: entry.changeFrequency ?? 'monthly',
      priority: entry.priority ?? 0.7,
    });

    for (const lang of NON_DEFAULT_SEO_LANGUAGES) {
      urls.push({
        url: `${SITE_URL}/${lang}${suffix}`,
        lastModified,
        changeFrequency: entry.changeFrequency ?? 'monthly',
        priority: Math.max(0.3, Number(((entry.priority ?? 0.7) - 0.05).toFixed(2))),
      });
    }
  }

  return urls;
}
