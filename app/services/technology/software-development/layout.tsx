import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Custom Software & Enterprise Web Apps',
  description:
    'Custom software engineering, full-stack web applications, industrial software development, ERP systems, and cloud APIs by VEST Innovations.',
  path: '/services/technology/software-development',
  keywords: [
    'custom software development',
    'industrial software development',
    'cloud-based software development',
    'full stack web development',
    'VEST ERP',
  ],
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
