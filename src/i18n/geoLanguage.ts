export const SUPPORTED_LANGUAGES = ['en', 'es', 'ar', 'fr', 'de'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: SupportedLanguage = 'en';

export const MANUAL_LANGUAGE_STORAGE_KEY = 'vest_manual_lang';
export const MANUAL_COUNTRY_STORAGE_KEY = 'vest_manual_country';
export const GEO_CACHE_STORAGE_KEY = 'vest_geo_lang';
export const GEO_COUNTRY_CACHE_KEY = 'vest_geo_country';

/**
 * Production country-code to language mapping.
 * - India (IN), United States (US), United Kingdom (GB) -> English (en)
 * - Mexico (MX), Spain (ES) -> Spanish (es)
 * - UAE / Dubai (AE), Saudi Arabia (SA), Qatar (QA) -> Arabic (ar)
 * - France (FR) -> French (fr)
 * - Germany (DE) -> German (de)
 */
export const COUNTRY_LANGUAGE_MAP: Record<string, SupportedLanguage> = {
  IN: 'en',
  US: 'en',
  GB: 'en',
  UK: 'en',
  MX: 'es',
  ES: 'es',
  AE: 'ar',
  SA: 'ar',
  QA: 'ar',
  FR: 'fr',
  DE: 'de',
};

export type CountryFlagCode = 'US' | 'ES' | 'MX' | 'AE' | 'FR' | 'DE';

export interface LanguageOption {
  id: string;
  code: SupportedLanguage;
  countryCode: CountryFlagCode;
  label: string;
  nativeLabel: string;
  flagLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'en-US', code: 'en', countryCode: 'US', label: 'English', nativeLabel: 'English', flagLabel: 'EN' },
  { id: 'es-ES', code: 'es', countryCode: 'ES', label: 'Spanish (Spain)', nativeLabel: 'Español', flagLabel: 'ES' },
  { id: 'es-MX', code: 'es', countryCode: 'MX', label: 'Spanish (Mexico)', nativeLabel: 'México', flagLabel: 'MX' },
  { id: 'ar-AE', code: 'ar', countryCode: 'AE', label: 'Arabic', nativeLabel: 'العربية', flagLabel: 'AR' },
  { id: 'fr-FR', code: 'fr', countryCode: 'FR', label: 'French', nativeLabel: 'Français', flagLabel: 'FR' },
  { id: 'de-DE', code: 'de', countryCode: 'DE', label: 'German', nativeLabel: 'Deutsch', flagLabel: 'DE' },
];

export function isSupportedLanguage(lang?: string | null): lang is SupportedLanguage {
  if (!lang) return false;
  const normalized = normalizeLanguageCode(lang);
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(normalized);
}

export function normalizeLanguageCode(lang?: string | null): SupportedLanguage {
  if (!lang) return DEFAULT_LANGUAGE;
  const base = lang.toLowerCase().trim().split(/[-_]/)[0];
  if ((SUPPORTED_LANGUAGES as readonly string[]).includes(base)) {
    return base as SupportedLanguage;
  }
  return DEFAULT_LANGUAGE;
}

export function mapCountryToLanguage(countryCode?: string | null): SupportedLanguage | null {
  if (!countryCode || typeof countryCode !== 'string') return null;
  const normalized = countryCode.trim().toUpperCase();
  if (normalized in COUNTRY_LANGUAGE_MAP) {
    return COUNTRY_LANGUAGE_MAP[normalized];
  }
  return null;
}

async function fetchWithTimeout(url: string, timeoutMs = 2500): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method: 'GET',
      signal: controller.signal,
      cache: 'no-store',
    });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Detects the visitor's country code cleanly without exposing private API keys.
 * Checks optional trusted header endpoint if configured, then falls back to
 * key-free public HTTPS GeoIP providers, caching the result per browser session.
 */
export async function detectVisitorCountryCode(): Promise<string | null> {
  if (typeof window === 'undefined') return null;

  try {
    const cached = window.sessionStorage.getItem(GEO_COUNTRY_CACHE_KEY);
    if (cached && /^[A-Z]{2}$/.test(cached)) {
      return cached;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }

  // 1. Optional trusted server/CDN header endpoint (e.g. Cloudflare/Vercel worker proxy)
  const customGeoEndpoint = process.env.NEXT_PUBLIC_GEO_API_URL;
  if (customGeoEndpoint) {
    try {
      const res = await fetchWithTimeout(customGeoEndpoint, 2000);
      if (res.ok) {
        const headerCountry =
          res.headers.get('cf-ipcountry') ||
          res.headers.get('x-vercel-ip-country') ||
          res.headers.get('cloudfront-viewer-country');
        if (headerCountry && /^[A-Za-z]{2}$/.test(headerCountry)) {
          const code = headerCountry.toUpperCase();
          try {
            window.sessionStorage.setItem(GEO_COUNTRY_CACHE_KEY, code);
          } catch {}
          return code;
        }
        const data = (await res.json()) as { country?: string; countryCode?: string; country_code?: string };
        const parsed = data.country || data.countryCode || data.country_code;
        if (parsed && /^[A-Za-z]{2}$/.test(parsed)) {
          const code = parsed.toUpperCase();
          try {
            window.sessionStorage.setItem(GEO_COUNTRY_CACHE_KEY, code);
          } catch {}
          return code;
        }
      }
    } catch {
      // Fall through to public HTTPS GeoIP providers
    }
  }

  // 2. Public zero-key HTTPS GeoIP providers with graceful failure handling
  const providers: Array<{ url: string; extract: (data: any) => string | undefined }> = [
    {
      url: 'https://api.country.is/',
      extract: (d) => d?.country,
    },
    {
      url: 'https://get.geojs.io/v1/ip/country.json',
      extract: (d) => d?.country,
    },
    {
      url: 'https://ipwho.is/?fields=country_code',
      extract: (d) => d?.country_code,
    },
  ];

  for (const provider of providers) {
    try {
      const res = await fetchWithTimeout(provider.url, 2500);
      if (!res.ok) continue;
      const data = await res.json();
      const raw = provider.extract(data);
      if (raw && typeof raw === 'string' && /^[A-Za-z]{2}$/.test(raw.trim())) {
        const code = raw.trim().toUpperCase();
        try {
          window.sessionStorage.setItem(GEO_COUNTRY_CACHE_KEY, code);
        } catch {}
        return code;
      }
    } catch {
      // Try next provider silently
    }
  }

  return null;
}

/**
 * Resolves the visitor's language based on GeoIP country detection.
 * Returns null if GeoIP fails or is unavailable so lower-priority fallbacks apply.
 */
export async function detectGeoLanguage(): Promise<SupportedLanguage | null> {
  if (typeof window === 'undefined') return null;

  try {
    const cachedLang = window.sessionStorage.getItem(GEO_CACHE_STORAGE_KEY);
    if (cachedLang && isSupportedLanguage(cachedLang)) {
      return normalizeLanguageCode(cachedLang);
    }
  } catch {
    // Ignore storage read errors
  }

  const countryCode = await detectVisitorCountryCode();
  if (!countryCode) return null;

  const mapped = mapCountryToLanguage(countryCode) ?? DEFAULT_LANGUAGE;
  try {
    window.sessionStorage.setItem(GEO_CACHE_STORAGE_KEY, mapped);
  } catch {}
  return mapped;
}
