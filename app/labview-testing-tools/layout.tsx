import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'LabVIEW & NI TestStand Architecture & Testing Tools',
  description:
    'Complete guide to VEST Innovations LabVIEW and NI TestStand test executives, process models, HAL architecture, operator interfaces, and ATE testing tools.',
  path: '/labview-testing-tools',
  keywords: [
    'NI TestStand development',
    'LabVIEW TestStand architecture',
    'TestStand process models',
    'LabVIEW testing tools',
    'Hardware Abstraction Layer LabVIEW',
    'CompactDAQ testing',
    'PXI test systems',
    'VEST Innovations LabVIEW',
  ],
});

export default function LabviewTestingToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
