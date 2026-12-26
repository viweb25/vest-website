'use client';

import React, { useEffect, useRef } from 'react';
import { I18nextProvider } from 'react-i18next';
import { usePathname } from 'next/navigation';
import i18n from '@/src/i18n';
import { initializeLanguage } from '@/src/i18n/initializeLanguage';
import {
  DEFAULT_LANGUAGE,
  hasLocalePrefix,
  isSupportedLanguage,
  normalizeLanguageCode,
  SupportedLanguage,
} from '@/src/i18n/geoLanguage';
import { getManualLanguage, getUrlLanguage } from '@/src/i18n/initializeLanguage';
import { DomTranslatorController } from '@/src/i18n/domTranslator';

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const translatorRef = useRef<DomTranslatorController | null>(null);
  const wasLocalizedPrefixRef = useRef(false);

  useEffect(() => {
    const controller = new DomTranslatorController();
    translatorRef.current = controller;
    controller.start();
    let followUpTimers: number[] = [];

    const clearFollowUps = () => {
      followUpTimers.forEach((id) => window.clearTimeout(id));
      followUpTimers = [];
    };

    const handleLanguageChanged = (lng: string) => {
      const normalized = normalizeLanguageCode(lng);
      if (typeof document !== 'undefined') {
        document.documentElement.lang = normalized;
        document.documentElement.dir = normalized === 'ar' ? 'rtl' : 'ltr';
      }
      clearFollowUps();
      void controller.setLanguage(normalized).then(() => {
        followUpTimers = [60, 220, 600, 1400].map((delay) =>
          window.setTimeout(() => controller.scheduleApply(), delay)
        );
      });
    };

    i18n.on('languageChanged', handleLanguageChanged);

    void initializeLanguage().then((res) => {
      void controller.setLanguage(res.language as SupportedLanguage);
    });

    return () => {
      clearFollowUps();
      i18n.off('languageChanged', handleLanguageChanged);
      controller.stop();
      translatorRef.current = null;
    };
  }, []);

  useEffect(() => {
    // Sync localized route prefix (/ta/..., /de/..., /es/..., etc.) on navigation
    // and cleanly restore persisted/default language when backing out of a localized prefix.
    const firstSeg = pathname?.split('/').filter(Boolean)[0]?.toLowerCase();
    if (firstSeg && firstSeg !== DEFAULT_LANGUAGE && isSupportedLanguage(firstSeg)) {
      wasLocalizedPrefixRef.current = true;
      const routeLang = normalizeLanguageCode(firstSeg);
      if (i18n.language !== routeLang) {
        void i18n.changeLanguage(routeLang);
      } else if (typeof document !== 'undefined') {
        document.documentElement.lang = routeLang;
        document.documentElement.dir = routeLang === 'ar' ? 'rtl' : 'ltr';
      }
    } else if (wasLocalizedPrefixRef.current && !hasLocalePrefix(pathname)) {
      wasLocalizedPrefixRef.current = false;
      const targetLang = getManualLanguage() || getUrlLanguage() || DEFAULT_LANGUAGE;
      if (i18n.language !== targetLang) {
        void i18n.changeLanguage(targetLang);
      }
    }

    // Apply immediately + follow-up sweeps for lazy/ssr:false mounts after navigation
    const controller = translatorRef.current;
    if (!controller) return;
    void controller.applyNow();
    const timers = [80, 300, 800, 1600].map((delay) =>
      window.setTimeout(() => controller.scheduleApply(), delay)
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [pathname]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
