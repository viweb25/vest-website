import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'LabVIEW Test Automation & Consulting',
  description:
    'Enterprise LabVIEW test automation, DAQ system integration, and NI PXI/CompactRIO consulting by VEST Innovations.',
  path: '/services/labview-engineering',
  noIndex: true,
  follow: true,
});

export default function LabviewSolutionsAliasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
