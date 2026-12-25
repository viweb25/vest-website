import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/sitemapData';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/dashboard/',
          '/auth/',
          '/login',
          '/register',
          '/check-email',
          '/verify-email',
          '/zoom-parallax-demo',
          '/private/',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
