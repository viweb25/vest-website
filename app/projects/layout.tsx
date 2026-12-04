import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Test & Automation Case Studies',
  description:
    'Case studies across LabVIEW ATE benches, HIL validation, PLC/HMI automation, predictive maintenance, AI vision, and VEST ERP.',
  path: '/projects',
  keywords: ['LabVIEW test bench case studies', 'PLC SCADA project India', 'AI vision inspection system'],
});

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Projects & Case Studies', 'path': '/projects'}]));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
