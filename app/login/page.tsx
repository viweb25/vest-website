'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { AuthFormContent } from '@/components/site/AuthFormContent';
import { useAuth } from '@/providers/AuthProvider';

export default function LoginPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/book');
    }
  }, [isLoading, isAuthenticated, router]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 text-slate-900 font-sans">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 pt-28 pb-16 sm:pt-32 sm:pb-24">
        <div className="w-full max-w-[460px] bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-2xl overflow-hidden">
          <div className="h-1.5 w-full bg-[#E7651A]" />
          <div className="p-6 sm:p-8">
            <div className="mb-4">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E7651A] block mb-1">
                VEST Innovations Account
              </span>
              <h1 className="text-2xl font-black text-[#0B2340] dark:text-white tracking-tight">
                Welcome Back
              </h1>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                Enter your email and password to access your account.
              </p>
            </div>

            <AuthFormContent
              mode="login"
              useRouteLinks
              onSuccess={() => router.push('/book')}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
