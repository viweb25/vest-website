import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'LabVIEW & Automation Careers Chennai',
  description:
    'Join VEST Innovations in Chennai. Open roles for LabVIEW developers, PLC programmers, AI engineers, full-stack developers, and detailers.',
  path: '/careers',
  keywords: ['LabVIEW programmer Chennai', 'PLC programmer Chennai', 'VEST Innovations careers'],
});

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Careers', 'path': '/careers'}]));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
