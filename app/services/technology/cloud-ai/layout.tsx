import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'AI Industrial Automation & Cloud India',
  description:
    'AI industrial automation, cloud telemetry pipelines, predictive maintenance, and vision quality inspection by VEST Innovations.',
  path: '/services/technology/cloud-ai',
  keywords: ['AI industrial automation India', 'AI vision inspection system', 'AI quality inspection manufacturing'],
});

export default function CloudAiLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'Cloud & AI', 'path': '/services/technology/cloud-ai'}]));
  schemas.push(buildServiceSchema({ name: 'Cloud Architecture & Industrial AI Automation', description: 'AI industrial automation, cloud telemetry pipelines, predictive maintenance, and vision quality inspection by VEST Innovations.', path: '/services/technology/cloud-ai', serviceType: 'Cloud & Applied AI' }));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
