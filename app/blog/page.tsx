'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function BlogRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/blogs');
  }, [router]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white text-[#0B2340] px-6 text-center">
      <meta httpEquiv="refresh" content="0;url=/blogs" />
      <h1 className="text-2xl font-bold mb-3">Redirecting to Engineering Blog</h1>
      <p className="text-sm text-slate-600 mb-4">
        Our technical articles and engineering guides are published at{' '}
        <Link href="/blogs" className="text-[#E7651A] underline font-semibold">
          /blogs
        </Link>
        .
      </p>
    </main>
  );
}
