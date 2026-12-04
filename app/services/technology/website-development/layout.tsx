import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Website Development Company Tambaram',
  description:
    'Fast Next.js corporate websites, interactive showcases, and technical SEO built by VEST Innovations near Tambaram, Chennai.',
  path: '/services/technology/website-development',
  keywords: ['website development company Tambaram', 'website development near Tambaram', 'Next.js web development Chennai'],
});

export default function WebsiteDevLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'Website Development', 'path': '/services/technology/website-development'}]));
  schemas.push(buildServiceSchema({ name: 'Corporate & Industrial Website Development', description: 'Fast Next.js corporate websites, interactive showcases, and technical SEO built by VEST Innovations near Tambaram, Chennai.', path: '/services/technology/website-development', serviceType: 'Web Engineering & Technical SEO' }));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
