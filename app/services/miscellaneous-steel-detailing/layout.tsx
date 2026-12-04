import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Miscellaneous Steel Detailing India',
  description:
    'Shop drawings and weld/bolt schedules for industrial stairs, handrails, platforms, and ladders by VEST Innovations.',
  path: '/services/miscellaneous-steel-detailing',
  keywords: ['miscellaneous steel detailing India', 'industrial platform shop drawings'],
});

export default function MiscSteelLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'Miscellaneous Steel', 'path': '/services/miscellaneous-steel-detailing'}]));
  schemas.push(buildServiceSchema({ name: 'Miscellaneous Steel Fabrication Detailing', description: 'Shop drawings and weld/bolt schedules for industrial stairs, handrails, platforms, and ladders by VEST Innovations.', path: '/services/miscellaneous-steel-detailing', serviceType: 'Steel Detailing' }));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
