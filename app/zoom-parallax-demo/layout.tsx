import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Parallax Demo',
  description:
    'Internal animation demonstration route.',
  path: '/zoom-parallax-demo',
  noIndex: true,
});

export default function ZoomDemoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
