import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'LabVIEW Development Company India',
  description:
    'Custom LabVIEW software engineering, CompactDAQ/CompactRIO/PXI integration, and automated test systems in Chennai and Mexico.',
  path: '/services/labview-engineering',
  noIndex: true,
  follow: true,
});

export default function LabviewRootAliasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
