import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'CompactDAQ, CompactRIO, PXI & AI Vision',
  description:
    'Explore CompactDAQ, CompactRIO, PXI automated test platforms, AI Vision Check inspection, LabVIEW+ Suite, and VEST ERP.',
  path: '/products',
  keywords: ['CompactDAQ system integrator India', 'CompactRIO programming services', 'PXI test system development', 'AI Vision Check'],
});

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Products', 'path': '/products'}]));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
