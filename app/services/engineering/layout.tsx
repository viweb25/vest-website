import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Structural & Civil Engineering Services',
  description:
    'Structural steel detailing, civil CAD drafting, miscellaneous steel shop drawings, and BOM schedules by VEST Innovations.',
  path: '/services/engineering',
  keywords: ['structural steel detailing Chennai', 'civil CAD drafting Tamil Nadu', 'BOM documentation'],
});

export default function EngineeringLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'Engineering & Detailing', 'path': '/services/engineering'}]));
  schemas.push(buildServiceSchema({ name: 'Civil, Structural & Steel Detailing Services', description: 'Structural steel detailing, civil CAD drafting, miscellaneous steel shop drawings, and BOM schedules by VEST Innovations.', path: '/services/engineering', serviceType: 'CAD & Engineering Documentation' }));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
