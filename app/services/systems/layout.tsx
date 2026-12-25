import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'LabVIEW + AI & Industrial Automation',
  description:
    'Global LabVIEW AI integration, PLC automation, SCADA/HMI development, Industrial IoT, and smart factory systems engineered by VEST Innovations.',
  path: '/services/systems',
  keywords: [
    'LabVIEW AI integration',
    'LabVIEW and PLC integration',
    'AI industrial automation',
    'industrial automation',
    'smart factory solutions',
    'industrial monitoring systems',
  ],
});

export default function SystemsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
