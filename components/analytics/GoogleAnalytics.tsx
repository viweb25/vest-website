'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  getGaMeasurementId,
  hasAnalyticsConsent,
  isValidMeasurementId,
  trackBookDemoClick,
  trackCtaClick,
  trackDownloadClick,
  trackEmailClick,
  trackPageView,
  trackPhoneClick,
  trackWhatsAppClick,
} from '@/lib/analytics';

const DOWNLOAD_EXT_REGEX = /\.(pdf|docx?|xlsx?|csv|zip|exe|msi)$/i;

function resolveElementLocation(el: HTMLElement): string {
  if (el.closest('header nav')) return 'navbar';
  if (el.closest('header')) return 'header_utility';
  if (el.closest('footer')) return 'footer';
  if (el.closest('#home')) return 'hero';
  if (el.closest('section[id]')) {
    return el.closest('section[id]')?.getAttribute('id') || 'section';
  }
  return 'page_body';
}

function sanitizeHrefPath(href: string): string {
  try {
    const parsed = new URL(href, window.location.origin);
    return parsed.origin === window.location.origin
      ? parsed.pathname
      : parsed.hostname;
  } catch {
    return href.split('?')[0].slice(0, 80);
  }
}

function RouteTracker({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams?.toString() || '';

  useEffect(() => {
    if (!measurementId || !pathname) return;
    const url = search ? `${pathname}?${search}` : pathname;
    trackPageView(url, measurementId);
  }, [measurementId, pathname, search]);

  return null;
}

export default function GoogleAnalytics() {
  const [measurementId, setMeasurementId] = useState<string | null>(null);
  const [allowed, setAllowed] = useState(false);
  const configuredIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const resolved = getGaMeasurementId(window.location.hostname);
    const consentOk = hasAnalyticsConsent();

    setAllowed(consentOk);
    if (isValidMeasurementId(resolved) && consentOk) {
      window.__VEST_GA_ACTIVE_ID__ = resolved;
      window.dataLayer = window.dataLayer || [];
      window.gtag =
        window.gtag ||
        function gtag() {
          // eslint-disable-next-line prefer-rest-params
          window.dataLayer?.push(arguments);
        };

      if (configuredIdRef.current !== resolved) {
        configuredIdRef.current = resolved;
        window.gtag('js', new Date());
        window.gtag('config', resolved, {
          send_page_view: false,
          anonymize_ip: true,
        });
      }
      setMeasurementId(resolved);
    }
  }, []);

  // Delegated global interaction tracker for Phone, Email, WhatsApp, Book Demo, Downloads & CTAs
  useEffect(() => {
    if (!measurementId || !allowed) return;

    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest('a') as HTMLAnchorElement | null;
      const button = target.closest('button') as HTMLButtonElement | null;
      const interactive = anchor || button;
      if (!interactive) return;

      const location = resolveElementLocation(interactive);

      if (anchor) {
        const rawHref = anchor.getAttribute('href') || '';
        const hrefLower = rawHref.toLowerCase();

        if (hrefLower.startsWith('tel:')) {
          trackPhoneClick(location);
          return;
        }
        if (hrefLower.startsWith('mailto:')) {
          trackEmailClick(location);
          return;
        }
        if (hrefLower.includes('wa.me/') || hrefLower.includes('whatsapp.com/')) {
          trackWhatsAppClick(location);
          return;
        }

        const cleanPath = sanitizeHrefPath(rawHref);
        if (anchor.hasAttribute('download') || DOWNLOAD_EXT_REGEX.test(cleanPath)) {
          const fileName = cleanPath.split('/').pop() || 'download';
          const extMatch = fileName.match(/\.([a-z0-9]+)$/i);
          trackDownloadClick({
            fileName,
            fileExtension: extMatch ? extMatch[1].toLowerCase() : 'file',
            location,
          });
          return;
        }

        const labelText = (
          anchor.getAttribute('aria-label') ||
          anchor.textContent ||
          ''
        )
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 60);

        if (
          cleanPath === '/book' ||
          cleanPath.startsWith('/book?') ||
          cleanPath === '/demo' ||
          cleanPath.startsWith('/demo?') ||
          /book a demo|book demo|book consultation/i.test(labelText)
        ) {
          trackBookDemoClick(location, labelText || 'Book a Demo');
          return;
        }

        if (
          interactive.hasAttribute('data-ga-cta') ||
          cleanPath.startsWith('/contact') ||
          cleanPath.startsWith('/services') ||
          cleanPath.startsWith('/products') ||
          /get started|discuss|quote|explore|talk to/i.test(labelText)
        ) {
          trackCtaClick(labelText || 'CTA Link', cleanPath, location);
          return;
        }
      } else if (button) {
        const labelText = (
          button.getAttribute('aria-label') ||
          button.textContent ||
          ''
        )
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 60);

        if (/book a demo|book demo/i.test(labelText)) {
          trackBookDemoClick(location, labelText);
        } else if (
          button.hasAttribute('data-ga-cta') ||
          /get started|schedule|request|quote|download|watch overview/i.test(labelText)
        ) {
          trackCtaClick(labelText || 'CTA Button', window.location.pathname, location);
        }
      }
    };

    document.addEventListener('click', handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, [measurementId, allowed]);

  if (!measurementId || !allowed) return null;

  return (
    <>
      <Script
        id="vest-ga4-gtag"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
        strategy="afterInteractive"
      />
      <Suspense fallback={null}>
        <RouteTracker measurementId={measurementId} />
      </Suspense>
    </>
  );
}
