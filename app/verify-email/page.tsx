'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import api from '@/lib/api';
import { Loader2, CheckCircle2, XCircle, ArrowRight, Mail } from 'lucide-react';
import { LoginModal } from '@/components/site/LoginModal';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const [resendEmail, setResendEmail] = useState('');
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMsg, setResendMsg] = useState('');
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('No verification token provided in URL. Please check your email link.');
      return;
    }

    const verify = async () => {
      try {
        const res = await api.post('/auth/verify-email', { token });
        if (res.data?.success) {
          setStatus('success');
          setMessage(res.data.message || 'Email verified successfully! You can now log in.');
        } else {
          setStatus('error');
          setMessage(res.data?.message || 'Verification failed. The link may have expired.');
        }
      } catch (err: any) {
        setStatus('error');
        const errMsg = err.response?.data?.message || err.message || 'Verification link expired or invalid.';
        setMessage(errMsg);
      }
    };

    verify();
  }, [token]);

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resendEmail) return;
    setResendLoading(true);
    setResendMsg('');
    try {
      const res = await api.post('/auth/resend-verification', { email: resendEmail });
      setResendMsg(res.data?.message || 'Verification link has been sent if this email is registered.');
    } catch (err: any) {
      setResendMsg(err.response?.data?.message || 'Failed to resend verification email.');
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-16 sm:py-24">
      <div className="max-w-md w-full bg-white dark:bg-zinc-900 rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-100 dark:border-zinc-800 text-center">
        {status === 'loading' && (
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-[#0B2340] dark:text-blue-400">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <h1 className="text-2xl font-black text-[#0B2340] dark:text-white">Verifying Your Email</h1>
            <p className="text-sm text-slate-500 dark:text-zinc-400">
              Please wait a moment while we activate your account...
            </p>
          </div>
        )}

        {status === 'success' && (
          <div className="space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-black text-[#0B2340] dark:text-white">Email Verified! 🎉</h1>
              <p className="text-sm text-slate-600 dark:text-zinc-300">
                {message || 'Your email has been successfully verified. Your account is now active.'}
              </p>
            </div>
            <div className="pt-2">
              <button
                onClick={() => setLoginModalOpen(true)}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#0B2340] hover:bg-[#143860] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg transition-all"
              >
                Log In Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <LoginModal open={loginModalOpen} onOpenChange={setLoginModalOpen} />
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-rose-50 dark:bg-rose-950/50 flex items-center justify-center text-rose-600 dark:text-rose-400">
              <XCircle className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-black text-[#0B2340] dark:text-white">Verification Failed</h1>
              <p className="text-sm text-rose-600 dark:text-rose-400 font-medium bg-rose-50 dark:bg-rose-950/30 p-3 rounded-lg border border-rose-200 dark:border-rose-900/50">
                {message}
              </p>
            </div>

            <div className="border-t border-slate-100 dark:border-zinc-800 pt-6 text-left">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300 mb-2">
                Need a new verification link?
              </h3>
              <form onSubmit={handleResend} className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={resendEmail}
                  onChange={(e) => setResendEmail(e.target.value)}
                  required
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm text-[#0B2340] dark:text-white"
                />
                <button
                  type="submit"
                  disabled={resendLoading}
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#E7651A] hover:bg-[#c95312] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow transition-all disabled:opacity-70"
                >
                  {resendLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
                  Resend Verification Email
                </button>
                {resendMsg && (
                  <p className="text-xs text-center font-medium text-slate-600 dark:text-zinc-400 mt-2">
                    {resendMsg}
                  </p>
                )}
              </form>
            </div>

            <div className="pt-2">
              <button
                onClick={() => router.push('/')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white underline"
              >
                Return to Homepage
              </button>
            </div>
          </div>
        )}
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
