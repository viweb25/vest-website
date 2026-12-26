import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import ta from './locales/ta.json';
import es from './locales/es.json';
import ar from './locales/ar.json';
import fr from './locales/fr.json';
import de from './locales/de.json';
import zh from './locales/zh.json';
import ja from './locales/ja.json';
import ko from './locales/ko.json';
import nl from './locales/nl.json';
import pt from './locales/pt.json';
import it from './locales/it.json';
import {
  DEFAULT_LANGUAGE,
  MANUAL_LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
} from './geoLanguage';

export const resources = {
  en: { translation: en },
  ta: { translation: ta },
  es: { translation: es },
  ar: { translation: ar },
  fr: { translation: fr },
  de: { translation: de },
  zh: { translation: zh },
  ja: { translation: ja },
  ko: { translation: ko },
  nl: { translation: nl },
  pt: { translation: pt },
  it: { translation: it },
} as const;

if (!i18n.isInitialized) {
  if (typeof window !== 'undefined') {
    i18n.use(LanguageDetector);
  }

  i18n.use(initReactI18next).init({
    resources,
    // Start with default language on initial SSR/hydration frame to keep markup identical,
    // then initializeLanguage() applies the 5-tier priority immediately after mount.
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: [...SUPPORTED_LANGUAGES],
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['querystring', 'localStorage', 'navigator', 'htmlTag'],
      lookupQuerystring: 'lang',
      lookupLocalStorage: MANUAL_LANGUAGE_STORAGE_KEY,
      caches: [],
    },
    saveMissing: true,
    missingKeyHandler: (lngs, _ns, key) => {
      if (typeof window === 'undefined') return;
      const win = window as unknown as {
        __VEST_MISSING_I18N_KEYS__?: Record<string, string[]>;
      };
      win.__VEST_MISSING_I18N_KEYS__ = win.__VEST_MISSING_I18N_KEYS__ || {};
      for (const lng of lngs) {
        const list = (win.__VEST_MISSING_I18N_KEYS__[lng] ||= []);
        if (!list.includes(key)) list.push(key);
      }
    },
    react: {
      useSuspense: false,
    },
  });
}

export default i18n;
