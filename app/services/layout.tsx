import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'LabVIEW, PLC, Website & Cloud Services',
  description:
    'Global engineering and software services by VEST Innovations: LabVIEW development, PLC/SCADA automation, Next.js web development, AWS/GCP cloud, and CAD.',
  path: '/services',
  keywords: [
    'VEST Innovations services',
    'LabVIEW development',
    'PLC programming',
    'website development',
    'cloud computing services',
    'industrial automation',
  ],
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
