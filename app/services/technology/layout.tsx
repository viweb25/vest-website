import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Software, Web, AI & Cloud Chennai',
  description:
    'Custom software development, websites, mobile apps, cloud telemetry, AI vision, and technical SEO built in Tambaram, Chennai.',
  path: '/services/technology',
  keywords: ['software development company Chennai', 'website development company Tambaram', 'AI industrial automation India'],
});

export default function TechnologyLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'Technology Solutions', 'path': '/services/technology'}]));
  schemas.push(buildServiceSchema({ name: 'Software, Web, Mobile & AI Technology Solutions', description: 'Custom software development, websites, mobile apps, cloud telemetry, AI vision, and technical SEO built in Tambaram, Chennai.', path: '/services/technology', serviceType: 'Enterprise Software, Cloud & AI' }));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
