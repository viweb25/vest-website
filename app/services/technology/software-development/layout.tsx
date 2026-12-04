import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Software Development Company Chennai',
  description:
    'Custom software development in Chennai covering ERP platforms, REST APIs, telemetry portals, and QA reporting by VEST Innovations.',
  path: '/services/technology/software-development',
  keywords: ['software development company Chennai', 'custom ERP software Tamil Nadu', 'VEST ERP'],
});

export default function SoftwareDevLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'Software Development', 'path': '/services/technology/software-development'}]));
  schemas.push(buildServiceSchema({ name: 'Custom Enterprise Software Development', description: 'Custom software development in Chennai covering ERP platforms, REST APIs, telemetry portals, and QA reporting by VEST Innovations.', path: '/services/technology/software-development', serviceType: 'Full-Stack Web & Industrial Software' }));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
