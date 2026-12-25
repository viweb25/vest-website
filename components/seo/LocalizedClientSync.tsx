'use client';

import { useEffect } from 'react';
import i18n from '@/src/i18n';
import { NonDefaultSeoLanguage } from '@/lib/seo';

export function LocalizedClientSync({ lang }: { lang: NonDefaultSeoLanguage }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dataset.lang = lang;
    if (i18n.language !== lang) {
      void i18n.changeLanguage(lang);
    }
  }, [lang]);

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `document.documentElement.lang=${JSON.stringify(lang)};document.documentElement.dir=${JSON.stringify(lang === 'ar' ? 'rtl' : 'ltr')};document.documentElement.dataset.lang=${JSON.stringify(lang)};`,
      }}
    />
  );
}
