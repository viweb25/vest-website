import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Website, Software & Cloud Engineering',
  description:
    'Custom software development, React & Next.js website development, mobile apps, AWS/GCP cloud services, and AI automation built globally by VEST Innovations.',
  path: '/services/technology',
  keywords: [
    'website development',
    'custom software development',
    'cloud computing services',
    'Next.js development',
    'React development',
    'AWS cloud services',
  ],
});

export default function TechnologyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
