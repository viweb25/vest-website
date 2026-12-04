import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Industrial B2B Digital Marketing SEO',
  description:
    'Technical SEO, analytics, and search growth campaigns engineered for manufacturing, engineering, and B2B companies in India.',
  path: '/services/technology/digital-marketing',
  keywords: ['B2B technical SEO Chennai', 'industrial digital marketing India'],
});

export default function DigitalMarketingLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'Digital Marketing', 'path': '/services/technology/digital-marketing'}]));
  schemas.push(buildServiceSchema({ name: 'Technical SEO & Industrial Digital Marketing', description: 'Technical SEO, analytics, and search growth campaigns engineered for manufacturing, engineering, and B2B companies in India.', path: '/services/technology/digital-marketing', serviceType: 'Search & Performance Growth' }));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
