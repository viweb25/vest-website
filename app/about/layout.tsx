import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

import { SITE_URL } from '@/data/sitemapData';

export const metadata: Metadata = createPageMetadata({
  title: 'About VEST Innovations Chennai & Mexico',
  description:
    'Engineering, LabVIEW test systems, PLC automation, AI vision, and software solutions provider across Tambaram, Chennai and Mexico.',
  path: '/about',
  keywords: ['VEST Innovations', 'VEST Innovations Chennai', 'LabVIEW development company India'],
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'About Us', 'path': '/about'}]));
  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About VEST Innovations',
    url: `${SITE_URL}/about`,
    mainEntity: { '@id': `${SITE_URL}/#organization` },
  });
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
