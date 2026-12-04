'use client';

import React, { useEffect, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  CountryFlagCode,
  LANGUAGE_OPTIONS,
  LanguageOption,
  normalizeLanguageCode,
} from '@/src/i18n/geoLanguage';
import { getPreferredCountry, setManualLanguage } from '@/src/i18n/initializeLanguage';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  variant?: 'utility-dark' | 'drawer-light';
  onSelectComplete?: () => void;
}

function FlagIcon({ countryCode, className }: { countryCode: CountryFlagCode; className?: string }) {
  const shared = cn(
    'inline-block shrink-0 rounded-[2px] overflow-hidden ring-1 ring-black/10 shadow-[0_0_0_0.5px_rgba(255,255,255,0.2)]',
    className
  );

  switch (countryCode) {
    case 'US':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect width="20" height="14" fill="#FFFFFF" />
          <rect y="0" width="20" height="2" fill="#B22234" />
          <rect y="4" width="20" height="2" fill="#B22234" />
          <rect y="8" width="20" height="2" fill="#B22234" />
          <rect y="12" width="20" height="2" fill="#B22234" />
          <rect width="9" height="8" fill="#3C3B6E" />
          <circle cx="2.2" cy="2" r="0.6" fill="#FFFFFF" />
          <circle cx="4.5" cy="2" r="0.6" fill="#FFFFFF" />
          <circle cx="6.8" cy="2" r="0.6" fill="#FFFFFF" />
          <circle cx="3.3" cy="4" r="0.6" fill="#FFFFFF" />
          <circle cx="5.7" cy="4" r="0.6" fill="#FFFFFF" />
          <circle cx="2.2" cy="6" r="0.6" fill="#FFFFFF" />
          <circle cx="4.5" cy="6" r="0.6" fill="#FFFFFF" />
          <circle cx="6.8" cy="6" r="0.6" fill="#FFFFFF" />
        </svg>
      );

    case 'ES':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect width="20" height="3.5" y="0" fill="#AA151B" />
          <rect width="20" height="7" y="3.5" fill="#F1BF00" />
          <rect width="20" height="3.5" y="10.5" fill="#AA151B" />
          <rect x="4.6" y="5" width="2.8" height="4" rx="0.6" fill="#AA151B" />
          <rect x="5.2" y="5.6" width="1.6" height="2.4" fill="#F1BF00" />
        </svg>
      );

    case 'MX':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect x="0" width="6.67" height="14" fill="#006847" />
          <rect x="6.67" width="6.66" height="14" fill="#FFFFFF" />
          <rect x="13.33" width="6.67" height="14" fill="#CE1126" />
          <circle cx="10" cy="7" r="1.7" fill="#8C6239" />
          <path d="M8.7 7.8 Q10 9.1 11.3 7.8" stroke="#006847" strokeWidth="0.9" fill="none" />
        </svg>
      );

    case 'AE':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect x="5" y="0" width="15" height="4.67" fill="#00732F" />
          <rect x="5" y="4.67" width="15" height="4.66" fill="#FFFFFF" />
          <rect x="5" y="9.33" width="15" height="4.67" fill="#000000" />
          <rect x="0" y="0" width="5.5" height="14" fill="#FF0000" />
        </svg>
      );

    case 'FR':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect x="0" width="6.67" height="14" fill="#002395" />
          <rect x="6.67" width="6.66" height="14" fill="#FFFFFF" />
          <rect x="13.33" width="6.67" height="14" fill="#ED2939" />
        </svg>
      );

    case 'DE':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect y="0" width="20" height="4.67" fill="#000000" />
          <rect y="4.67" width="20" height="4.66" fill="#DD0000" />
          <rect y="9.33" width="20" height="4.67" fill="#FFCE00" />
        </svg>
      );
  }
}

export default function LanguageSwitcher({
  variant = 'utility-dark',
  onSelectComplete,
}: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  const currentLang = normalizeLanguageCode(i18n.language);

  useEffect(() => {
    const syncCountry = () => setSelectedCountry(getPreferredCountry());
    syncCountry();
    window.addEventListener('vest:language-resolved', syncCountry);
    return () => window.removeEventListener('vest:language-resolved', syncCountry);
  }, [currentLang]);

  const currentOption =
    LANGUAGE_OPTIONS.find(
      (opt) => opt.code === currentLang && opt.countryCode === selectedCountry
    ) ||
    LANGUAGE_OPTIONS.find((opt) => opt.code === currentLang) ||
    LANGUAGE_OPTIONS[0];

  const handleSelect = async (opt: LanguageOption) => {
    setSelectedCountry(opt.countryCode);
    await setManualLanguage(opt.code, opt.countryCode);
    setOpen(false);
    onSelectComplete?.();
  };

  if (variant === 'drawer-light') {
    return (
      <div className="w-full" data-no-translate="true">
        <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest mb-2.5">
          {t('nav.language')}
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = opt.id === currentOption.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => void handleSelect(opt)}
                title={opt.label}
                className={cn(
                  'py-1.5 px-2 rounded-lg text-[11px] font-bold tracking-wide border transition-colors cursor-pointer flex items-center justify-center gap-1.5',
                  active
                    ? 'bg-[#0B2340] border-[#0B2340] text-white'
                    : 'bg-neutral-50 border-neutral-200 text-neutral-700 hover:border-[#E7651A] hover:text-[#E7651A]'
                )}
              >
                <FlagIcon countryCode={opt.countryCode} className="w-4 h-[11px]" />
                <span>{opt.flagLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Select Language"
          data-no-translate="true"
          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors text-[12.5px] font-semibold tracking-wider uppercase cursor-pointer py-0.5"
        >
          <FlagIcon countryCode={currentOption.countryCode} className="w-[18px] h-[13px]" />
          <span>{currentOption.flagLabel}</span>
          <ChevronDown
            className={cn(
              'size-3 text-slate-400 transition-transform duration-200',
              open && 'rotate-180'
            )}
          />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={10}
        data-no-translate="true"
        className="w-48 rounded-xl bg-white border border-slate-200 shadow-xl p-1.5 z-[120] text-slate-900"
      >
        {LANGUAGE_OPTIONS.map((opt) => {
          const active = opt.id === currentOption.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => void handleSelect(opt)}
              className={cn(
                'w-full px-3 py-2 rounded-lg text-left text-xs flex items-center justify-between transition-colors cursor-pointer',
                active
                  ? 'bg-orange-50 text-[#E7651A] font-bold'
                  : 'text-slate-700 hover:bg-slate-50 font-medium'
              )}
            >
              <span className="flex items-center gap-2.5">
                <FlagIcon countryCode={opt.countryCode} className="w-5 h-3.5" />
                <span className="font-mono text-[10px] font-bold text-slate-400 w-4">
                  {opt.flagLabel}
                </span>
                <span>{opt.nativeLabel}</span>
              </span>
              {active && <Check className="size-3.5 text-[#E7651A] shrink-0" />}
            </button>
          );
        })}
      </PopoverContent>
    </Popover>
  );
}
