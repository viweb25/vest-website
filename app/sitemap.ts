import type { MetadataRoute } from 'next';
import { getAllSitemapEntries, SITE_URL } from '@/data/sitemapData';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return getAllSitemapEntries().map((entry) => ({
    url: `${SITE_URL}${entry.href === '/' ? '' : entry.href}`,
    lastModified,
    changeFrequency: entry.changeFrequency ?? 'monthly',
    priority: entry.priority ?? 0.7,
  }));
}
