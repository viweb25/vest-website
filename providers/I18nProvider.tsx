'use client';

import React, { useEffect, useRef } from 'react';
import { I18nextProvider } from 'react-i18next';
import { usePathname } from 'next/navigation';
import i18n from '@/src/i18n';
import { initializeLanguage } from '@/src/i18n/initializeLanguage';
import { normalizeLanguageCode, SupportedLanguage } from '@/src/i18n/geoLanguage';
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
