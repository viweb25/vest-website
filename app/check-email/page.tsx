'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import api from '@/lib/api';
import { PENDING_VERIFICATION_EMAIL_KEY, extractAuthErrorMessage } from '@/components/site/AuthFormContent';
import { Mail, ArrowLeft, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

function maskEmailAddress(email: string): string {
  const parts = email.split('@');
  if (parts.length !== 2) return email;
  const [local, domain] = parts;
  if (local.length <= 2) {
    return `${local[0] || '*'}***@${domain}`;
  }
  const visibleStart = local.slice(0, 2);
  const visibleEnd = local.length > 4 ? local.slice(-1) : '';
  return `${visibleStart}***${visibleEnd}@${domain}`;
}

function CheckEmailContent() {
  const searchParams = useSearchParams();
  const queryEmail = searchParams.get('email') || '';

  const [registeredEmail, setRegisteredEmail] = useState('');
  const [manualEmail, setManualEmail] = useState('');
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);

  useEffect(() => {
    let resolved = queryEmail.trim().toLowerCase();
    if (!resolved && typeof window !== 'undefined') {
      try {
        resolved = window.sessionStorage.getItem(PENDING_VERIFICATION_EMAIL_KEY) || '';
      } catch {}
    }
    if (resolved) {
      setRegisteredEmail(resolved);
    }
  }, [queryEmail]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const maskedEmail = useMemo(
    () => (registeredEmail ? maskEmailAddress(registeredEmail) : ''),
    [registeredEmail]
  );

  const handleResend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const targetEmail = (registeredEmail || manualEmail).trim().toLowerCase();
    if (!targetEmail) {
      setStatusError('Please enter your registered email address.');
      return;
    }

    setResending(true);
    setStatusMessage(null);
    setStatusError(null);

    try {
      const res = await api.post('/auth/resend-verification', { email: targetEmail });
      setStatusMessage(
        res.data?.message ||
          'If an account exists with this email and is pending verification, a verification link has been sent.'
      );
      setCooldown(60);
      if (!registeredEmail) {
        setRegisteredEmail(targetEmail);
      }
    } catch (err: any) {
      setStatusError(extractAuthErrorMessage(err));
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-16 sm:py-24">
      <div className="max-w-lg w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-2xl overflow-hidden">
        <div className="h-1.5 w-full bg-[#E7651A]" />

        <div className="p-8 sm:p-10 text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200/70 flex items-center justify-center text-[#E7651A]">
            <Mail className="w-8 h-8" />
          </div>

          <div className="space-y-2.5">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#E7651A]">
              Verification Pending
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#0B2340] dark:text-white tracking-tight">
              Check your email!
            </h1>
            <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              We&apos;ve sent a verification link to your registered email address. Please check your inbox and verify your email to activate your account.
            </p>
          </div>

          {maskedEmail && (
            <div className="bg-[#F8FAFC] dark:bg-zinc-800/60 border border-slate-200 dark:border-zinc-700 px-4 py-3 text-sm">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 block mb-0.5">
                Verification Sent To
              </span>
              <span className="font-mono font-bold text-[#0B2340] dark:text-white">
                {maskedEmail}
              </span>
            </div>
          )}

          <div className="bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 px-4 py-3 text-left text-xs text-slate-700 dark:text-zinc-300 space-y-1">
            <p className="font-bold text-[#0B2340] dark:text-white">
              Didn&apos;t see the email in your Primary inbox?
            </p>
            <p>
              Please check your <strong>Spam</strong>, <strong>Junk</strong>, or <strong>Promotions</strong> folder. The email comes from VEST Solutions and expires in 24 hours.
            </p>
          </div>

          {statusMessage && (
            <div className="flex items-start gap-2.5 text-left p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{statusMessage}</span>
            </div>
          )}

          {statusError && (
            <div className="flex items-start gap-2.5 text-left p-3.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{statusError}</span>
            </div>
          )}

          {registeredEmail ? (
            <button
              type="button"
              onClick={() => void handleResend()}
              disabled={resending || cooldown > 0}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0B2340] hover:bg-[#E7651A] text-white px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {resending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
              <span>
                {cooldown > 0
                  ? `Resend Verification Email (${cooldown}s)`
                  : 'Resend Verification Email'}
              </span>
            </button>
          ) : (
            <form onSubmit={handleResend} className="space-y-3 text-left">
              <label
                htmlFor="resend-email"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                Enter your registered email to resend link
              </label>
              <input
                id="resend-email"
                type="email"
                value={manualEmail}
                onChange={(e) => setManualEmail(e.target.value)}
                placeholder="name@company.com"
                required
                className="w-full h-11 px-3.5 border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm text-[#0B2340] dark:text-white"
              />
              <button
                type="submit"
                disabled={resending || cooldown > 0}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0B2340] hover:bg-[#E7651A] text-white px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {resending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
                <span>
                  {cooldown > 0
                    ? `Resend Verification Email (${cooldown}s)`
                    : 'Resend Verification Email'}
                </span>
              </button>
            </form>
          )}

          <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-[#E7651A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Login</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckEmailPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 text-slate-900 font-sans">
      <Navbar />
      <main className="flex-1 flex flex-col pt-20 md:pt-24">
        <Suspense
          fallback={
            <div className="flex-1 flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-[#0B2340]" />
            </div>
          }
        >
          <CheckEmailContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
