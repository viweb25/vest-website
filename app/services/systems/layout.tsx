import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Industrial Automation India, AI Vision & LabVIEW + AI',
  description:
    'Industrial automation India, AI Vision Inspection, LabVIEW + AI automated test cells, SCADA/HMI integration, and smart factory engineering by VEST Innovations.',
  path: '/services/systems',
  keywords: [
    'Industrial Automation India',
    'AI Vision Inspection',
    'LabVIEW AI integration',
    'LabVIEW and PLC integration',
    'AI industrial automation',
    'smart factory solutions',
    'industrial monitoring systems',
  ],
});

export default function SystemsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
