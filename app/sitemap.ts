import type { MetadataRoute } from 'next';
import { getAllSitemapEntries, SITE_URL } from '@/data/sitemapData';
import { NON_DEFAULT_SEO_LANGUAGES } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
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
