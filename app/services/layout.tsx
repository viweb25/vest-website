import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'LabVIEW, PLC, AI & Software Services',
  description:
    'Full engineering and technology services by VEST Innovations: LabVIEW, PLC/SCADA, AI vision, software, web, mobile, and steel CAD.',
  path: '/services',
  keywords: ['VEST Innovations services', 'LabVIEW development India', 'industrial automation Chennai'],
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}]));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
