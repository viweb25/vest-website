'use client';

import React, { useEffect, useRef } from 'react';
import { I18nextProvider } from 'react-i18next';
import { usePathname } from 'next/navigation';
import i18n from '@/src/i18n';
import { initializeLanguage } from '@/src/i18n/initializeLanguage';
import { isSupportedLanguage, normalizeLanguageCode, SupportedLanguage } from '@/src/i18n/geoLanguage';
import { DomTranslatorController } from '@/src/i18n/domTranslator';

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const translatorRef = useRef<DomTranslatorController | null>(null);

  useEffect(() => {
    const controller = new DomTranslatorController();
    translatorRef.current = controller;
    controller.start();

    const handleLanguageChanged = (lng: string) => {
      const normalized = normalizeLanguageCode(lng);
      if (typeof document !== 'undefined') {
        document.documentElement.lang = normalized;
        document.documentElement.dir = normalized === 'ar' ? 'rtl' : 'ltr';
      }
      void controller.setLanguage(normalized);
    };

    i18n.on('languageChanged', handleLanguageChanged);

    void initializeLanguage().then((res) => {
      void controller.setLanguage(res.language as SupportedLanguage);
    });

    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
      controller.stop();
      translatorRef.current = null;
    };
  }, []);

  useEffect(() => {
    // Sync localized route prefix (/de/..., /es/..., /ar/..., /fr/...) when navigating
    const firstSeg = pathname?.split('/').filter(Boolean)[0]?.toLowerCase();
    if (firstSeg && firstSeg !== 'en' && isSupportedLanguage(firstSeg)) {
      const routeLang = normalizeLanguageCode(firstSeg);
      if (i18n.language !== routeLang) {
        void i18n.changeLanguage(routeLang);
      } else if (typeof document !== 'undefined') {
        document.documentElement.lang = routeLang;
        document.documentElement.dir = routeLang === 'ar' ? 'rtl' : 'ltr';
      }
    }

    // Re-apply full-page translation smoothly after client-side route navigation & lazy mounts
    const controller = translatorRef.current;
    if (!controller) return;
    controller.scheduleApply();
    const timers = [150, 450, 1000].map((delay) =>
      window.setTimeout(() => controller.scheduleApply(), delay)
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [pathname]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
