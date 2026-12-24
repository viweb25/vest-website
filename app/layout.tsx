import './globals.css';
import type { Metadata } from 'next';
import { AuthProvider } from '@/providers/AuthProvider';
import { I18nProvider } from '@/providers/I18nProvider';
import LogoSplash from '@/components/site/LogoSplash';
import ChristmasSnow from '@/components/site/ChristmasSnow';
import ChristmasGarland from '@/components/site/ChristmasGarland';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import { JsonLd, buildLocalBusinessSchemas } from '@/components/seo/JsonLd';
import { SITE_URL } from '@/data/sitemapData';
import dynamic from 'next/dynamic';

const InteractiveDotGrid = dynamic(
  () => import('@/components/canvas/InteractiveDotGridDefault'),
  { ssr: false }
);
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'VEST Innovations | LabVIEW & Industrial Automation India',
    template: '%s | VEST Innovations',
  },
  description:
    'VEST Innovations delivers LabVIEW test systems, CompactDAQ/PXI integration, PLC automation, AI vision, and custom software in Chennai, India and Mexico.',
  keywords: [
    'VEST Innovations',
    'VEST Innovations Chennai',
    'LabVIEW development company India',
    'LabVIEW programmer Chennai',
    'PLC programming services Chennai',
    'AI vision inspection system',
    'CompactDAQ system integrator India',
    'CompactRIO programming services',
    'PXI test system development',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'VEST Innovations | LabVIEW & Industrial Automation India',
    description:
      'VEST Innovations delivers LabVIEW test systems, CompactDAQ/PXI integration, PLC automation, AI vision, and custom software in Chennai, India and Mexico.',
    type: 'website',
    url: SITE_URL,
    siteName: 'VEST Innovations',
    images: [
      {
        url: `${SITE_URL}/images/logo.png`,
        width: 1200,
        height: 630,
        alt: 'VEST Innovations — Engineering, Test & Intelligent Automation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VEST Innovations | LabVIEW & Industrial Automation India',
    description:
      'VEST Innovations delivers LabVIEW test systems, CompactDAQ/PXI integration, PLC automation, AI vision, and custom software in Chennai, India and Mexico.',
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
                name: 'VEST Innovations',
                legalName: 'VEST Innovations Private Limited',
                url: SITE_URL,
                logo: `${SITE_URL}/images/logo.png`,
                email: 'admin@vestinnovations.com',
                telephone: '+91-88867-11810',
                description:
                  'Engineering, industrial automation, LabVIEW automated test systems, AI vision inspection, software, cloud, and digital solutions provider in Chennai, India and Ciudad Juárez, Mexico.',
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
                  contactType: 'technical support and engineering enquiries',
                  email: 'admin@vestinnovations.com',
                  telephone: '+91-88867-11810',
                  url: `${SITE_URL}/contact`,
                },
              },
              ...buildLocalBusinessSchemas(),
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: 'VEST Innovations',
                url: SITE_URL,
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
