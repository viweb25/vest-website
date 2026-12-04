import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Civil Engineering & CAD Drafting',
  description:
    'Civil infrastructure CAD drafting, grading layouts, drainage plans, and coordination deliverables by VEST Innovations.',
  path: '/services/civil-engineering',
  keywords: ['civil CAD drafting Chennai', 'civil infrastructure drawings India'],
});

export default function CivilLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'Civil Engineering', 'path': '/services/civil-engineering'}]));
  schemas.push(buildServiceSchema({ name: 'Civil Engineering & CAD Documentation', description: 'Civil infrastructure CAD drafting, grading layouts, drainage plans, and coordination deliverables by VEST Innovations.', path: '/services/civil-engineering', serviceType: 'Civil Engineering' }));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
