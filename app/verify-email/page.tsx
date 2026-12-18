'use client';

import React, { useEffect, useRef, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import api from '@/lib/api';
import { extractAuthErrorMessage } from '@/components/site/AuthFormContent';
import { Loader2, CheckCircle2, XCircle, Mail } from 'lucide-react';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const attemptedTokenRef = useRef<string | null>(null);

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const [resendEmail, setResendEmail] = useState('');
  const [resendLoading, setResendLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [resendMsg, setResendMsg] = useState('');
  const [resendErr, setResendErr] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('No verification token provided in URL. Please check your email link.');
      return;
    }

    // Prevent React StrictMode double invocation from invalidating the single-use token
    if (attemptedTokenRef.current === token) return;
    attemptedTokenRef.current = token;

    const verify = async () => {
      try {
        const res = await api.post('/auth/verify-email', { token });
        if (res.data?.success) {
          setStatus('success');
          setMessage(
            res.data.message ||
              'Your email address has been successfully verified. Your account is now active. You can return to the VEST website and log in using your registered credentials.'
          );
        } else {
          setStatus('error');
          setMessage(res.data?.message || 'Verification failed. The link may have expired.');
        }
      } catch (err: any) {
        setStatus('error');
        setMessage(extractAuthErrorMessage(err));
      }
    };

    void verify();
  }, [token]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resendEmail.trim()) return;
    setResendLoading(true);
    setResendMsg('');
    setResendErr('');
    try {
      const res = await api.post('/auth/resend-verification', {
        email: resendEmail.trim().toLowerCase(),
      });
      setResendMsg(
        res.data?.message ||
          'If an account exists with this email and is pending verification, a verification link has been sent.'
      );
      setResendCooldown(60);
    } catch (err: any) {
      setResendErr(extractAuthErrorMessage(err));
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-16 sm:py-24">
      <div className="max-w-lg w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-2xl overflow-hidden text-center">
        <div className="h-1.5 w-full bg-[#E7651A]" />
        <div className="p-8 sm:p-10">
          {status === 'loading' && (
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-[#0B2340] dark:text-blue-400">
                <Loader2 className="w-8 h-8 animate-spin" />
              </div>
              <h1 className="text-2xl font-black text-[#0B2340] dark:text-white">
                Verifying Your Email
              </h1>
              <p className="text-sm text-slate-500 dark:text-zinc-400">
                Please wait a moment while we validate your verification link...
              </p>
            </div>
          )}

          {status === 'success' && (
            <div className="space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-2.5">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.18em] text-emerald-600">
                  Account Activated
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-[#0B2340] dark:text-white tracking-tight">
                  Email Verified Successfully!
                </h1>
                <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                  {message ||
                    'Your email address has been successfully verified. Your account is now active. You can return to the VEST website and log in using your registered credentials.'}
                </p>
              </div>
              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center bg-[#0B2340] hover:bg-[#E7651A] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-white transition-colors"
                >
                  Go to Login
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center border border-[#0B2340] text-[#0B2340] hover:border-[#E7651A] hover:text-[#E7651A] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] transition-colors"
                >
                  Return to VEST Website
                </Link>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200 flex items-center justify-center text-rose-600 dark:text-rose-400">
                <XCircle className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h1 className="text-2xl font-black text-[#0B2340] dark:text-white">
                  Verification Failed
                </h1>
                <p className="text-sm text-rose-600 dark:text-rose-400 font-medium bg-rose-50 dark:bg-rose-950/30 p-3 rounded-lg border border-rose-200 dark:border-rose-900/50">
                  {message}
                </p>
              </div>

              <div className="border-t border-slate-100 dark:border-zinc-800 pt-6 text-left">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300 mb-2">
                  Request a New Verification Link
                </h2>
                <form onSubmit={handleResend} className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your registered email address"
                    value={resendEmail}
                    onChange={(e) => setResendEmail(e.target.value)}
                    required
                    className="w-full h-11 px-3.5 border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm text-[#0B2340] dark:text-white"
                  />
                  <button
                    type="submit"
                    disabled={resendLoading || resendCooldown > 0}
                    className="w-full flex items-center justify-center gap-2 bg-[#E7651A] hover:bg-[#c95312] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition-all disabled:opacity-70 cursor-pointer"
                  >
                    {resendLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Mail className="w-4 h-4" />
                    )}
                    <span>
                      {resendCooldown > 0
                        ? `Resend Verification Email (${resendCooldown}s)`
                        : 'Resend Verification Email'}
                    </span>
                  </button>
                  {resendMsg && (
                    <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 p-2.5">
                      {resendMsg}
                    </p>
                  )}
                  {resendErr && (
                    <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 p-2.5">
                      {resendErr}
                    </p>
                  )}
                </form>
              </div>

              <div className="pt-2 flex items-center justify-center gap-5 text-xs font-semibold">
                <Link href="/login" className="text-[#0B2340] hover:text-[#E7651A] underline">
                  Go to Login
                </Link>
                <Link href="/" className="text-slate-500 hover:text-[#0B2340] underline">
                  Return to VEST Website
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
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
          <VerifyEmailContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
