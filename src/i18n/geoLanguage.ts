export const SUPPORTED_LANGUAGES = [
  'en',
  'ta',
  'de',
  'es',
  'ar',
  'fr',
  'zh',
  'ja',
  'ko',
  'nl',
  'pt',
  'it',
] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: SupportedLanguage = 'en';

export const MANUAL_LANGUAGE_STORAGE_KEY = 'vest_manual_lang';
export const MANUAL_COUNTRY_STORAGE_KEY = 'vest_manual_country';
export const GEO_CACHE_STORAGE_KEY = 'vest_geo_lang';
export const GEO_COUNTRY_CACHE_KEY = 'vest_geo_country';

/**
 * Global country-code to language mapping.
 * Unmapped countries gracefully default to English ('en').
 */
export const COUNTRY_LANGUAGE_MAP: Record<string, SupportedLanguage> = {
  // English markets
  IN: 'en',
  US: 'en',
  GB: 'en',
  UK: 'en',
  CA: 'en',
  AU: 'en',
  NZ: 'en',
  SG: 'en',
  IE: 'en',
  ZA: 'en',
  PH: 'en',
  NG: 'en',
  KE: 'en',
  MY: 'en',
  // German markets
  DE: 'de',
  AT: 'de',
  CH: 'de',
  LI: 'de',
  // Spanish markets
  ES: 'es',
  MX: 'es',
  CO: 'es',
  AR: 'es',
  CL: 'es',
  PE: 'es',
  EC: 'es',
  CR: 'es',
  PA: 'es',
  UY: 'es',
  VE: 'es',
  BO: 'es',
  PY: 'es',
  GT: 'es',
  DO: 'es',
  HN: 'es',
  SV: 'es',
  NI: 'es',
  CU: 'es',
  PR: 'es',
  // Arabic markets
  AE: 'ar',
  SA: 'ar',
  QA: 'ar',
  KW: 'ar',
  BH: 'ar',
  OM: 'ar',
  JO: 'ar',
  EG: 'ar',
  IQ: 'ar',
  LB: 'ar',
  MA: 'ar',
  DZ: 'ar',
  TN: 'ar',
  LY: 'ar',
  YE: 'ar',
  SD: 'ar',
  PS: 'ar',
  // French markets
  FR: 'fr',
  BE: 'fr',
  LU: 'fr',
  MC: 'fr',
  // Chinese markets
  CN: 'zh',
  TW: 'zh',
  HK: 'zh',
  MO: 'zh',
  // Japanese, Korean, Dutch, Portuguese, Italian
  JP: 'ja',
  KR: 'ko',
  NL: 'nl',
  SR: 'nl',
  BR: 'pt',
  PT: 'pt',
  AO: 'pt',
  MZ: 'pt',
  IT: 'it',
  SM: 'it',
};

export type CountryFlagCode =
  | 'US'
  | 'IN'
  | 'DE'
  | 'ES'
  | 'MX'
  | 'AE'
  | 'FR'
  | 'CN'
  | 'JP'
  | 'KR'
  | 'NL'
  | 'BR'
  | 'IT';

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
  { id: 'ta-IN', code: 'ta', countryCode: 'IN', label: 'Tamil', nativeLabel: 'தமிழ்', flagLabel: 'TA' },
  { id: 'de-DE', code: 'de', countryCode: 'DE', label: 'German', nativeLabel: 'Deutsch', flagLabel: 'DE' },
  { id: 'es-ES', code: 'es', countryCode: 'ES', label: 'Spanish (Spain)', nativeLabel: 'Español', flagLabel: 'ES' },
  { id: 'es-MX', code: 'es', countryCode: 'MX', label: 'Spanish (Mexico)', nativeLabel: 'México', flagLabel: 'MX' },
  { id: 'ar-AE', code: 'ar', countryCode: 'AE', label: 'Arabic', nativeLabel: 'العربية', flagLabel: 'AR' },
  { id: 'fr-FR', code: 'fr', countryCode: 'FR', label: 'French', nativeLabel: 'Français', flagLabel: 'FR' },
  { id: 'zh-CN', code: 'zh', countryCode: 'CN', label: 'Chinese', nativeLabel: '中文', flagLabel: 'ZH' },
  { id: 'ja-JP', code: 'ja', countryCode: 'JP', label: 'Japanese', nativeLabel: '日本語', flagLabel: 'JA' },
  { id: 'ko-KR', code: 'ko', countryCode: 'KR', label: 'Korean', nativeLabel: '한국어', flagLabel: 'KO' },
  { id: 'nl-NL', code: 'nl', countryCode: 'NL', label: 'Dutch', nativeLabel: 'Nederlands', flagLabel: 'NL' },
  { id: 'pt-BR', code: 'pt', countryCode: 'BR', label: 'Portuguese', nativeLabel: 'Português', flagLabel: 'PT' },
  { id: 'it-IT', code: 'it', countryCode: 'IT', label: 'Italian', nativeLabel: 'Italiano', flagLabel: 'IT' },
];

const LOCALE_PREFIX_REGEX = new RegExp(
  `^/(${SUPPORTED_LANGUAGES.filter((l) => l !== DEFAULT_LANGUAGE).join('|')})(?=/|$)`,
  'i'
);

export function hasLocalePrefix(pathname?: string | null): boolean {
  if (!pathname) return false;
  return LOCALE_PREFIX_REGEX.test(pathname);
}

export function stripLocalePrefix(pathname?: string | null): string {
  if (!pathname) return '/';
  const stripped = pathname.replace(LOCALE_PREFIX_REGEX, '');
  return stripped || '/';
}

export function isSupportedLanguage(lang?: string | null): lang is SupportedLanguage {
  if (!lang) return false;
  const base = lang.toLowerCase().trim().split(/[-_]/)[0];
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(base);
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

function getFirstPartyGeoEndpoint(): string {
  const customGeoEndpoint = process.env.NEXT_PUBLIC_GEO_API_URL;
  if (customGeoEndpoint) {
    return customGeoEndpoint;
  }
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (apiUrl) {
    return `${apiUrl.replace(/\/+$/, '')}/geo`;
  }
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    return '/api/geo';
  }
  return 'https://api-backend.vestinnovations.com/api/geo';
}

/**
 * Detects the visitor's country code cleanly without exposing private API keys.
 * Queries our first-party /api/geo endpoint first (immune to adblockers and
 * 3rd-party rate limits), then falls back to key-free public HTTPS GeoIP
 * providers, caching confirmed results per browser session.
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

  // 1. First-party /api/geo backend or configured trusted CDN header endpoint
  const firstPartyEndpoint = getFirstPartyGeoEndpoint();
  try {
    const res = await fetchWithTimeout(firstPartyEndpoint, 2200);
    if (res.ok) {
      const headerCountry =
        res.headers.get('cf-ipcountry') ||
        res.headers.get('x-vercel-ip-country') ||
        res.headers.get('cloudfront-viewer-country');
      if (
        headerCountry &&
        /^[A-Za-z]{2}$/.test(headerCountry) &&
        headerCountry.toUpperCase() !== 'XX' &&
        headerCountry.toUpperCase() !== 'T1'
      ) {
        const code = headerCountry.toUpperCase();
        try {
          window.sessionStorage.setItem(GEO_COUNTRY_CACHE_KEY, code);
        } catch {}
        return code;
      }
      const data = (await res.json()) as {
        country?: string | null;
        countryCode?: string | null;
        country_code?: string | null;
      };
      const parsed = data.countryCode || data.country || data.country_code;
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
