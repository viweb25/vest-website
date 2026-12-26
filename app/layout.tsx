import './globals.css';
import type { Metadata } from 'next';
import { AuthProvider } from '@/providers/AuthProvider';
import { I18nProvider } from '@/providers/I18nProvider';
import LogoSplash from '@/components/site/LogoSplash';
import ChristmasSnow from '@/components/site/ChristmasSnow';
import ChristmasGarland from '@/components/site/ChristmasGarland';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import { JsonLd, buildLocalBusinessSchemas, buildProfessionalServiceSchema } from '@/components/seo/JsonLd';
import { SITE_URL } from '@/data/sitemapData';
import { buildLanguageAlternates, BRAND_NAME, CONFIRMED_CONTACT_EMAIL, LEGAL_ENTITY_NAME } from '@/lib/seo';
import dynamic from 'next/dynamic';

const InteractiveDotGrid = dynamic(
  () => import('@/components/canvas/InteractiveDotGridDefault'),
  { ssr: false }
);
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'VEST Innovations | Global LabVIEW, PLC Automation & Cloud Engineering',
    template: '%s | VEST Innovations',
  },
  description:
    'VEST Innovations delivers global LabVIEW development, PLC programming, industrial automation, custom React/Next.js websites, and AWS/GCP cloud solutions.',
  keywords: [
    'VEST Innovations',
    'VEST',
    'LabVIEW development company',
    'LabVIEW consulting services',
    'PLC programming',
    'Industrial automation',
    'Website development',
    'Cloud computing services',
    'CompactDAQ system integrator',
    'CompactRIO programming',
    'PXI test system development',
  ],
  alternates: {
    canonical: '/',
    languages: buildLanguageAlternates('/'),
  },
  openGraph: {
    title: 'VEST Innovations | Global LabVIEW, PLC Automation & Cloud Engineering',
    description:
      'VEST Innovations delivers global LabVIEW development, PLC programming, industrial automation, custom React/Next.js websites, and AWS/GCP cloud solutions.',
    type: 'website',
    url: SITE_URL,
    siteName: 'VEST Innovations',
    images: [
      {
        url: `${SITE_URL}/images/logo.png`,
        width: 1200,
        height: 630,
        alt: 'VEST Innovations — Global LabVIEW, PLC Automation & Cloud Engineering',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VEST Innovations | Global LabVIEW, PLC Automation & Cloud Engineering',
    description:
      'VEST Innovations delivers global LabVIEW development, PLC programming, industrial automation, custom React/Next.js websites, and AWS/GCP cloud solutions.',
    images: [`${SITE_URL}/images/logo.png`],
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/images/logo.png', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/images/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager / Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NSNS2RZP"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.vestSplash=sessionStorage.getItem('vest_splash_shown')?'done':'active';}catch{document.documentElement.dataset.vestSplash='done';}",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="use-credentials" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700;800;900&family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[var(--ink)] antialiased">
        <GoogleAnalytics />

        {/* Global Interactive Background System */}
        {/* <InteractiveDotGrid /> */}

        <I18nProvider>
        <AuthProvider>
          <JsonLd
            data={[
              {
                '@context': 'https://schema.org',
                '@type': 'Organization',
                '@id': `${SITE_URL}/#organization`,
                name: BRAND_NAME,
                legalName: LEGAL_ENTITY_NAME,
                url: SITE_URL,
                logo: `${SITE_URL}/images/logo.png`,
                email: CONFIRMED_CONTACT_EMAIL,
                telephone: '+91-88867-11810',
                description:
                  'Global engineering, LabVIEW automated test systems, PLC programming, industrial automation, custom web software, AWS/GCP cloud, and AI vision provider headquartered in Chennai, India with an office in Ciudad Juárez, Mexico.',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: 'G1, No. 10 Bharathi Street, Srinivasa Nagar, New Perungalathur',
                  addressLocality: 'Chennai',
                  addressRegion: 'Tamil Nadu',
                  postalCode: '600063',
                  addressCountry: 'IN',
                },
                contactPoint: {
                  '@type': 'ContactPoint',
                  contactType: 'technical support and global engineering enquiries',
                  email: CONFIRMED_CONTACT_EMAIL,
                  telephone: '+91-88867-11810',
                  availableLanguage: [
                    'English',
                    'Tamil',
                    'German',
                    'Spanish',
                    'Arabic',
                    'French',
                    'Chinese',
                    'Japanese',
                    'Korean',
                    'Dutch',
                    'Portuguese',
                    'Italian',
                  ],
                  url: `${SITE_URL}/contact`,
                },
              },
              buildProfessionalServiceSchema(),
              ...buildLocalBusinessSchemas(),
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: BRAND_NAME,
                alternateName: 'VEST',
                url: SITE_URL,
                inLanguage: ['en', 'ta', 'de', 'es', 'ar', 'fr', 'zh', 'ja', 'ko', 'nl', 'pt', 'it'],
              },
            ]}
          />
          <LogoSplash />
          <ChristmasGarland />
          <ChristmasSnow />
          {children}
        </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
