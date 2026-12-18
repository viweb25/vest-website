'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/providers/AuthProvider';

export const PENDING_VERIFICATION_EMAIL_KEY = 'vest_pending_verification_email';

export function extractAuthErrorMessage(err: any): string {
  const data = err?.response?.data;
  if (data?.message && typeof data.message === 'string') return data.message;
  if (typeof data?.error === 'string') return data.error;
  if (data?.error?.message && typeof data.error.message === 'string') return data.error.message;
  if (Array.isArray(data?.errors) && data.errors[0]?.message) return data.errors[0].message;
  if (err?.response?.status === 429) {
    return 'Too many login attempts from this IP, please try again after 15 minutes';
  }
  if (err?.message && typeof err.message === 'string') return err.message;
  return 'An error occurred during authentication';
}

interface AuthFormContentProps {
  mode: 'login' | 'register';
  onModeChange?: (nextMode: 'login' | 'register') => void;
  onSuccess?: () => void;
  onCloseModal?: () => void;
  useRouteLinks?: boolean;
}

export function AuthFormContent({
  mode,
  onModeChange,
  onSuccess,
  onCloseModal,
  useRouteLinks = false,
}: AuthFormContentProps) {
  const router = useRouter();
  const { login, register, resendVerification } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendStatus, setResendStatus] = useState<string | null>(null);

  const handleResend = async () => {
    const targetEmail = email.trim();
    if (!targetEmail) return;
    setResending(true);
    setResendStatus(null);
    try {
      const res = await resendVerification(targetEmail);
      setResendStatus(
        res?.message ||
          'If an account exists with this email and is pending verification, a verification link has been sent.'
      );
    } catch (err: any) {
      setResendStatus(extractAuthErrorMessage(err));
    } finally {
      setResending(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResendStatus(null);

    const normalizedEmail = email.trim().toLowerCase();

    if (mode === 'register') {
      if (name.trim().length < 2) {
        setError('Full name must be at least 2 characters');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      if (
        password.length < 8 ||
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password) ||
        !/[0-9]/.test(password) ||
        !/[^A-Za-z0-9]/.test(password)
      ) {
        setError(
          'Password must be at least 8 characters and include uppercase, lowercase, number, and special character'
        );
        return;
      }
    } else if (!password) {
      setError('Password is required');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await login({ email: normalizedEmail, password });
        onCloseModal?.();
        onSuccess?.();
      } else {
        await register({ name: name.trim(), email: normalizedEmail, password, confirmPassword });
        if (typeof window !== 'undefined') {
          try {
            window.sessionStorage.setItem(PENDING_VERIFICATION_EMAIL_KEY, normalizedEmail);
          } catch {}
        }
        onCloseModal?.();
        router.push('/check-email');
      }
    } catch (err: any) {
      setError(extractAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = () => {
    const backendUrl =
      process.env.NEXT_PUBLIC_BACKEND_URL ||
      (process.env.NEXT_PUBLIC_API_URL
        ? process.env.NEXT_PUBLIC_API_URL.replace(/\/api\/?$/, '')
        : 'https://api-backend.vestinnovations.com');
    window.location.href = `${backendUrl}/api/auth/google`;
  };

  const showResendPrompt = error.toLowerCase().includes('verify your email');

  return (
    <>
      <form onSubmit={handleSubmit} className="grid gap-4 pt-3 pb-1">
        {error && (
          <div className="p-3 rounded-lg text-xs font-semibold bg-red-50 text-red-600 border border-red-200 space-y-2">
            <div>{error}</div>
            {showResendPrompt && (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={resending}
                  className="text-xs font-bold underline text-[#E7651A] hover:text-[#c95312] cursor-pointer"
                >
                  {resending ? 'Sending...' : 'Resend verification email'}
                </button>
                <Link
                  href="/check-email"
                  onClick={() => {
                    if (typeof window !== 'undefined' && email.trim()) {
                      try {
                        window.sessionStorage.setItem(
                          PENDING_VERIFICATION_EMAIL_KEY,
                          email.trim().toLowerCase()
                        );
                      } catch {}
                    }
                    onCloseModal?.();
                  }}
                  className="text-xs font-bold underline text-[#0B2340] hover:text-[#E7651A]"
                >
                  Open Check Email page
                </Link>
              </div>
            )}
            {resendStatus && (
              <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-2.5 py-1.5">
                {resendStatus}
              </div>
            )}
          </div>
        )}

        {mode === 'register' && (
          <div className="grid gap-1.5">
            <Label
              htmlFor="auth-name"
              className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300"
            >
              Full Name
            </Label>
            <Input
              id="auth-name"
              placeholder="Karthik Subramanian"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="h-11 rounded-lg border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 text-sm text-[#0B2340] dark:text-white focus-visible:ring-2 focus-visible:ring-[#0B2340]/20 focus-visible:border-[#0B2340]"
            />
          </div>
        )}

        <div className="grid gap-1.5">
          <Label
            htmlFor="auth-email"
            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300"
          >
            Email Address
          </Label>
          <Input
            id="auth-email"
            placeholder="name@company.com"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-11 rounded-lg border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 text-sm text-[#0B2340] dark:text-white focus-visible:ring-2 focus-visible:ring-[#0B2340]/20 focus-visible:border-[#0B2340]"
          />
        </div>

        <div className="grid gap-1.5">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="auth-password"
              className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300"
            >
              Password
            </Label>
            {mode === 'login' && (
              <Link
                href="/check-email"
                onClick={() => onCloseModal?.()}
                className="text-xs font-semibold text-[#E7651A] hover:underline"
              >
                Need verification link?
              </Link>
            )}
          </div>
          <div className="relative">
            <Input
              id="auth-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="h-11 pr-10 rounded-lg border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 text-sm text-[#0B2340] dark:text-white focus-visible:ring-2 focus-visible:ring-[#0B2340]/20 focus-visible:border-[#0B2340]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-300"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {mode === 'register' && (
            <p className="text-[11px] text-slate-500 leading-snug">
              Use 8+ characters with uppercase, lowercase, number, and special symbol.
            </p>
          )}
        </div>

        {mode === 'register' && (
          <div className="grid gap-1.5">
            <Label
              htmlFor="auth-confirm-password"
              className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300"
            >
              Confirm Password
            </Label>
            <Input
              id="auth-confirm-password"
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="h-11 rounded-lg border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 text-sm text-[#0B2340] dark:text-white focus-visible:ring-2 focus-visible:ring-[#0B2340]/20 focus-visible:border-[#0B2340]"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full flex items-center justify-center rounded-lg bg-[#0B2340] hover:bg-[#143860] px-4 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-md hover:shadow transition-all disabled:opacity-70 active:scale-[0.99] cursor-pointer"
        >
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : mode === 'login' ? (
            'Login'
          ) : (
            'Create Account'
          )}
        </button>

        <div className="relative my-2">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-slate-200 dark:border-zinc-800" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white dark:bg-zinc-950 px-2 text-slate-400 dark:text-zinc-500 font-semibold tracking-wider text-[11px]">
              Or continue with
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <button
            onClick={handleGoogleAuth}
            type="button"
            className="flex items-center justify-center gap-2.5 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 px-4 py-3 text-xs sm:text-sm font-bold uppercase tracking-[0.08em] text-[#0B2340] dark:text-zinc-200 transition-all shadow-sm hover:shadow active:scale-[0.99] cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>
        </div>
      </form>

      <div className="mt-3 text-center text-sm text-slate-500 dark:text-zinc-400">
        {mode === 'login' ? (
          <>
            Don&apos;t have an account?{' '}
            {useRouteLinks ? (
              <Link href="/register" className="font-bold text-[#E7651A] hover:underline">
                Create Account
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onModeChange?.('register');
                  setError('');
                  setResendStatus(null);
                }}
                className="font-bold text-[#E7651A] hover:underline cursor-pointer"
              >
                Create Account
              </button>
            )}
          </>
        ) : (
          <>
            Already have an account?{' '}
            {useRouteLinks ? (
              <Link href="/login" className="font-bold text-[#E7651A] hover:underline">
                Login
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onModeChange?.('login');
                  setError('');
                  setResendStatus(null);
                }}
                className="font-bold text-[#E7651A] hover:underline cursor-pointer"
              >
                Login
              </button>
            )}
          </>
        )}
      </div>
    </>
  );
}
