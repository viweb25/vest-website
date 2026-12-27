import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

import { SITE_URL } from '@/data/sitemapData';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact VEST Innovations Chennai & Mexico',
  description:
    'Reach VEST Innovations HQ near Tambaram, Chennai or our Ciudad Juárez, Mexico engineering center for LabVIEW, PLC, AI, and software quotes.',
  path: '/contact',
  keywords: ['VEST Innovations Chennai', 'automation company near Tambaram', 'contact VEST Innovations'],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Contact Us', 'path': '/contact'}]));
  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact VEST Innovations',
    url: `${SITE_URL}/contact`,
    mainEntity: { '@id': `${SITE_URL}/#chennai-hq` },
  });
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
