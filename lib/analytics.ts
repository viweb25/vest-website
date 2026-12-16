export type GA4CustomEventName =
  | 'page_view'
  | 'contact_form_submit'
  | 'book_demo_submit'
  | 'generate_lead'
  | 'phone_click'
  | 'email_click'
  | 'whatsapp_click'
  | 'book_demo_click'
  | 'cta_click'
  | 'product_interaction'
  | 'view_item'
  | 'select_item'
  | 'file_download';

export type TrackEventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __VEST_GA_ACTIVE_ID__?: string;
    __VEST_GA_LAST_PAGE__?: { url: string; ts: number };
  }
}

const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{4,}$/i;
const PLACEHOLDER_IDS = new Set(['G-XXXXXXXXXX', 'G-0000000000', 'G-TEST']);

const FORBIDDEN_PII_KEYS = new Set([
  'email',
  'phone',
  'phonenumber',
  'phone_number',
  'mobile',
  'name',
  'clientname',
  'client_name',
  'fullname',
  'full_name',
  'company',
  'companyname',
  'company_name',
  'message',
  'comment',
  'comments',
  'address',
  'street',
  'password',
  'token',
  'user_email',
]);

const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const PHONE_REGEX = /(\+?\d[\d\s\-().]{7,}\d)/g;

const CONSENT_STORAGE_KEY = 'vest_analytics_consent';

/** Validates a GA4 Measurement ID (`G-XXXXXXXXXX`) and rejects blanks/placeholders. */
export function isValidMeasurementId(id?: string | null): id is string {
  if (!id) return false;
  const trimmed = id.trim();
  if (!MEASUREMENT_ID_PATTERN.test(trimmed)) return false;
  return !PLACEHOLDER_IDS.has(trimmed.toUpperCase());
}

/**
 * Resolves the active GA4 Measurement ID for the current domain.
 * Prevents cross-property data leakage when the same static build serves
 * multiple domains (e.g., vestinnovations.com vs vestsolution.com).
 */
export function getGaMeasurementId(hostname?: string): string | null {
  const host = (
    hostname ??
    (typeof window !== 'undefined' ? window.location.hostname : '')
  )
    .toLowerCase()
    .split(':')[0];

  const primaryId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || '';
  const legacyId = process.env.NEXT_PUBLIC_GA_ID?.trim() || '';
  const innovationsId = process.env.NEXT_PUBLIC_GA_ID_VEST_INNOVATIONS?.trim() || '';
  const solutionId = process.env.NEXT_PUBLIC_GA_ID_VEST_SOLUTION?.trim() || '';

  const isVestSolution =
    host === 'vestsolution.com' || host.endsWith('.vestsolution.com');
  const isVestInnovations =
    host === 'vestinnovations.com' || host.endsWith('.vestinnovations.com');

  if (isVestSolution) {
    if (isValidMeasurementId(solutionId)) return solutionId;
    // Allow single-property deploy via NEXT_PUBLIC_GA_MEASUREMENT_ID only if it is not explicitly bound to innovations
    if (isValidMeasurementId(primaryId) && primaryId !== innovationsId) {
      return primaryId;
    }
    return null;
  }

  if (isVestInnovations) {
    if (isValidMeasurementId(innovationsId)) return innovationsId;
    if (isValidMeasurementId(primaryId) && primaryId !== solutionId) {
      return primaryId;
    }
    if (isValidMeasurementId(legacyId) && legacyId !== solutionId) {
      return legacyId;
    }
    return null;
  }

  // Local / preview fallback order
  if (isValidMeasurementId(primaryId)) return primaryId;
  if (isValidMeasurementId(legacyId)) return legacyId;
  if (isValidMeasurementId(innovationsId)) return innovationsId;
  return null;
}

/** Respects opt-out or consent-gated tracking requirements cleanly. */
export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === 'denied') return false;
    if (process.env.NEXT_PUBLIC_GA_REQUIRE_CONSENT === 'true') {
      return stored === 'granted';
    }
    return true;
  } catch {
    return process.env.NEXT_PUBLIC_GA_REQUIRE_CONSENT !== 'true';
  }
}

export function setAnalyticsConsent(granted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, granted ? 'granted' : 'denied');
  } catch {
    // Ignore storage access restrictions
  }
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: granted ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }
}

/** Strips PII keys and masks email/phone patterns before sending telemetry to GA4. */
export function sanitizeEventParams(params: TrackEventParams = {}): Record<string, string | number | boolean> {
  const safe: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    const normalizedKey = key.toLowerCase();
    if (FORBIDDEN_PII_KEYS.has(normalizedKey)) continue;

    if (typeof value === 'string') {
      const cleaned = value
        .replace(EMAIL_REGEX, '[redacted-email]')
        .replace(PHONE_REGEX, '[redacted-phone]')
        .trim()
        .slice(0, 120);
      if (cleaned) safe[key] = cleaned;
    } else if (typeof value === 'number' || typeof value === 'boolean') {
      safe[key] = value;
    }
  }
  return safe;
}

function ensureGtagStub(): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
}

function dispatchGtag(command: 'event' | 'config' | 'js' | 'consent', ...args: unknown[]): void {
  if (typeof window === 'undefined') return;
  if (!hasAnalyticsConsent()) return;

  ensureGtagStub();
  window.gtag?.(command, ...args);
}

/** Deduplicated SPA page_view tracking preserving UTM query params. */
export function trackPageView(url: string, explicitMeasurementId?: string | null): void {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return;

  const measurementId = explicitMeasurementId ?? window.__VEST_GA_ACTIVE_ID__ ?? getGaMeasurementId();
  if (!isValidMeasurementId(measurementId)) return;

  const now = Date.now();
  const prev = window.__VEST_GA_LAST_PAGE__;
  if (prev && prev.url === url && now - prev.ts < 800) {
    return;
  }
  window.__VEST_GA_LAST_PAGE__ = { url, ts: now };

  dispatchGtag('event', 'page_view', {
    send_to: measurementId,
    page_path: url,
    page_location: window.location.href,
    page_title: document.title || undefined,
  });
}

/** Core safe GA4 custom event helper (strips all PII automatically). */
export function trackEvent(
  eventName: GA4CustomEventName,
  params: TrackEventParams = {}
): void {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return;

  const measurementId = window.__VEST_GA_ACTIVE_ID__ ?? getGaMeasurementId();
  if (!isValidMeasurementId(measurementId)) return;

  const sanitized = sanitizeEventParams(params);
  dispatchGtag('event', eventName, {
    ...sanitized,
    send_to: measurementId,
  });
}

export function trackContactFormSubmit(params: { subjectCategory?: string; formId?: string } = {}): void {
  trackEvent('contact_form_submit', {
    form_id: params.formId || 'contact_form',
    inquiry_category: params.subjectCategory || 'general',
  });
  trackEvent('generate_lead', {
    lead_source: 'contact_form',
    inquiry_category: params.subjectCategory || 'general',
  });
}

export function trackBookDemoSubmit(params: {
  primaryService?: string;
  industry?: string;
  solution?: string;
} = {}): void {
  trackEvent('book_demo_submit', {
    primary_service: params.primaryService || 'unspecified',
    industry: params.industry || 'unspecified',
    solution: params.solution || 'unspecified',
  });
  trackEvent('generate_lead', {
    lead_source: 'book_consultation_form',
    primary_service: params.primaryService || 'unspecified',
  });
}

export function trackPhoneClick(location: string): void {
  trackEvent('phone_click', { link_location: location });
}

export function trackEmailClick(location: string): void {
  trackEvent('email_click', { link_location: location });
}

export function trackWhatsAppClick(location: string): void {
  trackEvent('whatsapp_click', { link_location: location });
}

export function trackBookDemoClick(location: string, label = 'Book a Demo'): void {
  trackEvent('book_demo_click', {
    cta_location: location,
    cta_label: label,
  });
}

export function trackCtaClick(label: string, destination: string, location: string): void {
  trackEvent('cta_click', {
    cta_label: label,
    cta_destination: destination,
    cta_location: location,
  });
}

export function trackProductInteraction(params: {
  action: 'view_product' | 'click_card' | 'filter_category' | 'bookmark' | 'inquire';
  productId?: string;
  productName?: string;
  category?: string;
}): void {
  trackEvent('product_interaction', {
    interaction_type: params.action,
    item_id: params.productId,
    item_name: params.productName,
    item_category: params.category,
  });

  if (params.action === 'view_product' && params.productId) {
    trackEvent('view_item', {
      item_id: params.productId,
      item_name: params.productName,
      item_category: params.category,
    });
  } else if (params.action === 'click_card' && params.productId) {
    trackEvent('select_item', {
      item_id: params.productId,
      item_name: params.productName,
      item_category: params.category,
    });
  }
}

export function trackDownloadClick(params: {
  fileName: string;
  fileExtension: string;
  location: string;
}): void {
  trackEvent('file_download', {
    file_name: params.fileName,
    file_extension: params.fileExtension,
    link_location: params.location,
  });
}
