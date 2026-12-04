import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Industries Served in Test & Automation',
  description:
    'Automated test systems, HIL rigs, AI vision, and PLC controls for aerospace, EV battery, semiconductor, energy, and manufacturing.',
  path: '/industries',
  keywords: ['industrial automation India', 'EV battery test bench', 'aerospace HIL test'],
});

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Industries', 'path': '/industries'}]));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
