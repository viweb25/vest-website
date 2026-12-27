import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Engineering Blog & Technical Articles',
  description:
    'Technical guides on LabVIEW, NI TestStand, PLC automation, AI vision, and software engineering by VEST Innovations.',
  path: '/blogs',
  noIndex: true,
  follow: true,
});

export default function BlogAliasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
