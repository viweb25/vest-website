'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  CountryFlagCode,
  LANGUAGE_OPTIONS,
  LanguageOption,
  hasLocalePrefix,
  normalizeLanguageCode,
  stripLocalePrefix,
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

    case 'IN':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect y="0" width="20" height="4.67" fill="#FF9933" />
          <rect y="4.67" width="20" height="4.66" fill="#FFFFFF" />
          <rect y="9.33" width="20" height="4.67" fill="#138808" />
          <circle cx="10" cy="7" r="1.75" fill="none" stroke="#000080" strokeWidth="0.6" />
          <circle cx="10" cy="7" r="0.4" fill="#000080" />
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

    case 'CN':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect width="20" height="14" fill="#DE2910" />
          <polygon points="4.2,2.2 4.8,4 6.6,4 5.1,5.1 5.7,6.9 4.2,5.8 2.7,6.9 3.3,5.1 1.8,4 3.6,4" fill="#FFDE00" />
          <circle cx="8" cy="2.2" r="0.65" fill="#FFDE00" />
          <circle cx="9.2" cy="3.7" r="0.65" fill="#FFDE00" />
          <circle cx="9.2" cy="5.5" r="0.65" fill="#FFDE00" />
          <circle cx="8" cy="7" r="0.65" fill="#FFDE00" />
        </svg>
      );

    case 'JP':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect width="20" height="14" fill="#FFFFFF" />
          <circle cx="10" cy="7" r="3.8" fill="#BC002D" />
        </svg>
      );

    case 'KR':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect width="20" height="14" fill="#FFFFFF" />
          <circle cx="10" cy="7" r="3.4" fill="#CD2E3A" />
          <path d="M6.6,7 A3.4,3.4 0 0,0 13.4,7 A1.7,1.7 0 0,0 10,7 A1.7,1.7 0 0,1 6.6,7 Z" fill="#0047A0" />
          <line x1="3.2" y1="3.5" x2="5.4" y2="2" stroke="#000000" strokeWidth="1" />
          <line x1="14.6" y1="2" x2="16.8" y2="3.5" stroke="#000000" strokeWidth="1" />
          <line x1="3.2" y1="10.5" x2="5.4" y2="12" stroke="#000000" strokeWidth="1" />
          <line x1="14.6" y1="12" x2="16.8" y2="10.5" stroke="#000000" strokeWidth="1" />
        </svg>
      );

    case 'NL':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect y="0" width="20" height="4.67" fill="#AE1C28" />
          <rect y="4.67" width="20" height="4.66" fill="#FFFFFF" />
          <rect y="9.33" width="20" height="4.67" fill="#21468B" />
        </svg>
      );

    case 'BR':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect width="20" height="14" fill="#009C3B" />
          <polygon points="10,1.6 17.6,7 10,12.4 2.4,7" fill="#FFDF00" />
          <circle cx="10" cy="7" r="2.7" fill="#002776" />
        </svg>
      );

    case 'IT':
      return (
        <svg viewBox="0 0 20 14" width="20" height="14" className={shared} aria-hidden="true">
          <rect x="0" width="6.67" height="14" fill="#009246" />
          <rect x="6.67" width="6.66" height="14" fill="#FFFFFF" />
          <rect x="13.33" width="6.67" height="14" fill="#CE2B37" />
        </svg>
      );
  }
}

export default function LanguageSwitcher({
  variant = 'utility-dark',
  onSelectComplete,
}: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();
  const pathname = usePathname();
  const router = useRouter();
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

    if (hasLocalePrefix(pathname)) {
      const stripped = stripLocalePrefix(pathname);
      const targetPath =
        opt.code === 'en'
          ? stripped
          : `/${opt.code}${stripped === '/' ? '' : stripped}`;
      if (targetPath !== pathname) {
        router.push(targetPath);
      }
    }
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
        className="w-[340px] rounded-xl bg-white border border-slate-200 shadow-xl p-2 z-[120] text-slate-900"
      >
        <div className="grid grid-cols-2 gap-1">
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = opt.id === currentOption.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => void handleSelect(opt)}
                title={opt.label}
                className={cn(
                  'w-full px-2.5 py-2 rounded-lg text-left text-xs flex items-center justify-between transition-colors cursor-pointer',
                  active
                    ? 'bg-orange-50 text-[#E7651A] font-bold'
                    : 'text-slate-700 hover:bg-slate-50 font-medium'
                )}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <FlagIcon countryCode={opt.countryCode} className="w-5 h-3.5" />
                  <span className="font-mono text-[10px] font-bold text-slate-400 w-4 shrink-0">
                    {opt.flagLabel}
                  </span>
                  <span className="truncate">{opt.nativeLabel}</span>
                </span>
                {active && <Check className="size-3.5 text-[#E7651A] shrink-0" />}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
