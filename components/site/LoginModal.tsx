'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { AuthFormContent, AuthModalMode } from '@/components/site/AuthFormContent';

export function LoginModal({
  children,
  open,
  onOpenChange,
  onSuccess,
  initialMode = 'login',
}: {
  children?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSuccess?: () => void;
  initialMode?: 'login' | 'register';
}) {
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [internalIsOpen, setInternalIsOpen] = useState(false);

  const isOpen = open !== undefined ? open : internalIsOpen;
  const setIsOpen = onOpenChange !== undefined ? onOpenChange : setInternalIsOpen;

  const titleByMode: Record<AuthModalMode, string> = {
    login: 'Welcome Back',
    register: 'Create Your Account',
    'check-email': 'Check your email!',
  };

  const descriptionByMode: Record<AuthModalMode, string> = {
    login: 'Enter your email and password to access your account.',
    register: 'Enter your details below to create your account.',
    'check-email':
      "Verify your email in your inbox, then log in right here — your current page progress will be kept.",
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(val) => {
        setIsOpen(val);
        if (!val) {
          setMode(initialMode);
        }
      }}
    >
      {children && (
        <DialogTrigger asChild>
          <div onClick={() => setIsOpen(true)} className="inline-block">
            {children}
          </div>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-[440px] !rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 shadow-2xl !overflow-visible">
        <DialogHeader className="space-y-1 text-left">
          <DialogTitle className="text-2xl font-black text-[#0B2340] dark:text-white tracking-tight">
            {titleByMode[mode]}
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500 dark:text-zinc-400">
            {descriptionByMode[mode]}
          </DialogDescription>
        </DialogHeader>

        <AuthFormContent
          mode={mode}
          onModeChange={setMode}
          onSuccess={onSuccess}
          onCloseModal={() => setIsOpen(false)}
          stayInModalOnRegister
        />
      </DialogContent>
    </Dialog>
  );
}
