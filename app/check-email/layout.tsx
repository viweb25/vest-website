import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Check Your Email',
  description: 'Verify your email address to activate your VEST Innovations account.',
  path: '/check-email',
  noIndex: true,
});

export default function CheckEmailLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
