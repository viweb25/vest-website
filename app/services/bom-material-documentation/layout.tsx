import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'BOM & Material Take-Off Services',
  description:
    'Procurement-ready bills of materials, quantity take-offs, and structural cut lists engineered by VEST Innovations.',
  path: '/services/bom-material-documentation',
  keywords: ['BOM material take-off services', 'steel fabrication bill of materials'],
});

export default function BomDocumentationLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'BOM Documentation', 'path': '/services/bom-material-documentation'}]));
  schemas.push(buildServiceSchema({ name: 'Bills of Materials & Take-Off Documentation', description: 'Procurement-ready bills of materials, quantity take-offs, and structural cut lists engineered by VEST Innovations.', path: '/services/bom-material-documentation', serviceType: 'Material Documentation' }));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
