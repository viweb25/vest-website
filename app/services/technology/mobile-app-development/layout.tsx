import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Mobile App Development Chennai',
  description:
    'Android and iOS mobile app development in Chennai connected to cloud APIs, plant dashboards, and real-time operational alerts.',
  path: '/services/technology/mobile-app-development',
  keywords: ['mobile app development Chennai', 'industrial mobile app India', 'React Native & Flutter Chennai'],
});

export default function MobileDevLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'Mobile App Development', 'path': '/services/technology/mobile-app-development'}]));
  schemas.push(buildServiceSchema({ name: 'Android & iOS Mobile App Development', description: 'Android and iOS mobile app development in Chennai connected to cloud APIs, plant dashboards, and real-time operational alerts.', path: '/services/technology/mobile-app-development', serviceType: 'Mobile Engineering' }));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
