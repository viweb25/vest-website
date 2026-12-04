import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Engineering & Software Engagement Plans',
  description:
    'Flexible LabVIEW engineering, industrial automation, and VEST ERP software engagement tiers plus live technical consultations.',
  path: '/pricing',
  keywords: ['LabVIEW consulting pricing India', 'automation demo VEST Innovations'],
});

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Plans & Demos', 'path': '/pricing'}]));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
