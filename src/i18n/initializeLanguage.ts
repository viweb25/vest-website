import i18n from './index';
import {
  DEFAULT_LANGUAGE,
  GEO_CACHE_STORAGE_KEY,
  GEO_COUNTRY_CACHE_KEY,
  MANUAL_COUNTRY_STORAGE_KEY,
  MANUAL_LANGUAGE_STORAGE_KEY,
  SupportedLanguage,
  detectGeoLanguage,
  isSupportedLanguage,
  mapCountryToLanguage,
  normalizeLanguageCode,
} from './geoLanguage';

export type LanguageSource =
  | 'manual'
  | 'url'
  | 'geo'
  | 'browser'
  | 'fallback';

export interface LanguageResolution {
  language: SupportedLanguage;
  source: LanguageSource;
}

/**
 * Reads Priority 1: User's manually selected language from localStorage.
 */
export function getManualLanguage(): SupportedLanguage | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(MANUAL_LANGUAGE_STORAGE_KEY);
    if (saved && isSupportedLanguage(saved)) {
      return normalizeLanguageCode(saved);
    }
  } catch {
    // Ignore restricted storage errors
  }
  return null;
}

/**
 * Reads explicit crawlable URL prefix language (/de/..., /es/..., /ar/..., /fr/...).
 */
export function getPathLanguage(): SupportedLanguage | null {
  if (typeof window === 'undefined') return null;
  try {
    const firstSegment = window.location.pathname.split('/').filter(Boolean)[0]?.toLowerCase();
    if (
      firstSegment &&
      firstSegment !== DEFAULT_LANGUAGE &&
      isSupportedLanguage(firstSegment)
    ) {
      return normalizeLanguageCode(firstSegment);
    }
  } catch {
    // Ignore malformed URLs
  }
  return null;
}

/**
 * Reads Priority 2: Language or country specified in the URL (?lang=de, ?country=DE, #lang=fr, or /es/... prefix).
 */
export function getUrlLanguage(): SupportedLanguage | null {
  if (typeof window === 'undefined') return null;

  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang');
    if (queryLang && isSupportedLanguage(queryLang)) {
      return normalizeLanguageCode(queryLang);
    }

    const queryCountry = params.get('country');
    if (queryCountry && /^[A-Za-z]{2}$/.test(queryCountry.trim())) {
      const code = queryCountry.trim().toUpperCase();
      const mapped = mapCountryToLanguage(code);
      if (mapped) {
        try {
          window.sessionStorage.setItem(GEO_COUNTRY_CACHE_KEY, code);
          window.sessionStorage.setItem(GEO_CACHE_STORAGE_KEY, mapped);
        } catch {}
        return mapped;
      }
    }

    if (window.location.hash) {
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
      const hashLang = hashParams.get('lang');
      if (hashLang && isSupportedLanguage(hashLang)) {
        return normalizeLanguageCode(hashLang);
      }
    }

    const firstSegment = window.location.pathname.split('/').filter(Boolean)[0];
    if (firstSegment && isSupportedLanguage(firstSegment)) {
      return normalizeLanguageCode(firstSegment);
    }
  } catch {
    // Ignore malformed URLs
  }

  return null;
}

/**
 * Reads Priority 4: Browser language detection.
 */
export function getBrowserLanguage(): SupportedLanguage | null {
  if (typeof navigator === 'undefined') return null;
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
    ? navigator.languages
    : navigator.language
    ? [navigator.language]
    : [];

  for (const candidate of candidates) {
    if (isSupportedLanguage(candidate)) {
      return normalizeLanguageCode(candidate);
    }
  }
  return null;
}

function applyDocumentLanguage(lang: SupportedLanguage): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.lang = lang;
  window.dispatchEvent(new CustomEvent('vest:language-resolved'));
}

async function applyLanguage(lang: SupportedLanguage): Promise<void> {
  if (i18n.language !== lang) {
    await i18n.changeLanguage(lang);
  }
  applyDocumentLanguage(lang);
}

export function getManualCountry(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(MANUAL_COUNTRY_STORAGE_KEY);
    if (saved && /^[A-Z]{2}$/.test(saved)) {
      return saved;
    }
  } catch {
    // Ignore restricted storage errors
  }
  return null;
}

export function getPreferredCountry(): string | null {
  const manual = getManualCountry();
  if (manual) return manual;
  if (typeof window === 'undefined') return null;
  try {
    const geo = window.sessionStorage.getItem(GEO_COUNTRY_CACHE_KEY);
    if (geo && /^[A-Z]{2}$/.test(geo)) return geo;
  } catch {
    // Ignore storage errors
  }
  return null;
}

/**
 * Persists a user-initiated manual language change and updates i18next immediately.
 * Never overridden by GeoIP or browser detection on subsequent visits.
 */
export async function setManualLanguage(
  lang: SupportedLanguage,
  countryCode?: string
): Promise<SupportedLanguage> {
  const resolved = isSupportedLanguage(lang) ? normalizeLanguageCode(lang) : DEFAULT_LANGUAGE;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(MANUAL_LANGUAGE_STORAGE_KEY, resolved);
      if (countryCode && /^[A-Z]{2}$/.test(countryCode)) {
        window.localStorage.setItem(MANUAL_COUNTRY_STORAGE_KEY, countryCode);
      } else {
        window.localStorage.removeItem(MANUAL_COUNTRY_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  }
  await applyLanguage(resolved);
  return resolved;
}

/**
 * Initializes the active website language strictly following:
 * 1. User's manually selected language (localStorage)
 * 2. Language specified in the URL
 * 3. Country-based language detection (GeoIP)
 * 4. Browser language detection
 * 5. English fallback
 */
export async function initializeLanguage(): Promise<LanguageResolution> {
  // Explicit localized route prefix (/de/..., /es/..., /ar/..., /fr/...) takes precedence
  // so crawlers and direct localized URL visitors always receive the exact URL language.
  const pathLang = getPathLanguage();
  if (pathLang) {
    await applyLanguage(pathLang);
    return { language: pathLang, source: 'url' };
  }

  // 1. User's manually selected language (highest priority, never overridden)
  const manualLang = getManualLanguage();
  if (manualLang) {
    await applyLanguage(manualLang);
    return { language: manualLang, source: 'manual' };
  }

  // 2. Language specified in the URL
  const urlLang = getUrlLanguage();
  if (urlLang) {
    await applyLanguage(urlLang);
    return { language: urlLang, source: 'url' };
  }

  // Apply browser or English immediately so UI is responsive while GeoIP resolves,
  // then refine to GeoIP country language if GeoIP succeeds.
  const browserLang = getBrowserLanguage();
  if (browserLang) {
    await applyLanguage(browserLang);
  } else {
    await applyLanguage(DEFAULT_LANGUAGE);
  }

  // 3. Country-based GeoIP detection
  try {
    const geoLang = await detectGeoLanguage();
    // Re-check manual preference in case user clicked switcher while GeoIP was in flight
    if (getManualLanguage()) {
      const currentManual = getManualLanguage()!;
      await applyLanguage(currentManual);
      return { language: currentManual, source: 'manual' };
    }
    if (geoLang) {
      await applyLanguage(geoLang);
      return { language: geoLang, source: 'geo' };
    }
  } catch {
    // Graceful fallback below
  }

  // 4. Browser language detection
  if (browserLang) {
    await applyLanguage(browserLang);
    return { language: browserLang, source: 'browser' };
  }

  // 5. English fallback
  await applyLanguage(DEFAULT_LANGUAGE);
  return { language: DEFAULT_LANGUAGE, source: 'fallback' };
}
