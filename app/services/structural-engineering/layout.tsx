import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Structural Steel Detailing India',
  description:
    '3D structural steel modeling, connection engineering, and fabrication shop drawings delivered by VEST Innovations.',
  path: '/services/structural-engineering',
  keywords: ['structural steel detailing India', 'steel shop drawings Chennai'],
});

export default function StructuralLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'Structural Engineering', 'path': '/services/structural-engineering'}]));
  schemas.push(buildServiceSchema({ name: 'Structural Engineering & Steel Detailing', description: '3D structural steel modeling, connection engineering, and fabrication shop drawings delivered by VEST Innovations.', path: '/services/structural-engineering', serviceType: 'Structural Engineering' }));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
