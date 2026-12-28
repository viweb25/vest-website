import type { MetadataRoute } from 'next';
import { blogContent } from '@/data/blogContent';
import { getAllSitemapEntries, SITE_URL } from '@/data/sitemapData';
import { NON_DEFAULT_SEO_LANGUAGES } from '@/lib/seo';

// Only blog posts have a known date. Other pages omit lastmod rather than report a false one.
function getLastModified(href: string): string | undefined {
  return href.startsWith('/blogs/')
    ? blogContent[href.slice('/blogs/'.length)]?.isoDate
    : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseEntries = getAllSitemapEntries();
  const urls: MetadataRoute.Sitemap = [];

  for (const entry of baseEntries) {
    const suffix = entry.href === '/' ? '' : entry.href;
    const lastModified = getLastModified(entry.href);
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
