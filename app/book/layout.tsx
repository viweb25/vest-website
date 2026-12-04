import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Book LabVIEW & Automation Consultation',
  description:
    'Schedule a 1-on-1 engineering scoping call for LabVIEW, CompactDAQ, CompactRIO, PXI, PLC automation, AI vision, or software projects.',
  path: '/book',
  keywords: ['LabVIEW consulting services', 'VEST Innovations', 'PLC programming services Chennai'],
});

export default function BookLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Book Consultation', 'path': '/book'}]));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
