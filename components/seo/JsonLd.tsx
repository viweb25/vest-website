import React from 'react';
import { SITE_URL } from '@/data/sitemapData';
import { BRAND_NAME, CONFIRMED_CONTACT_EMAIL, LEGAL_ENTITY_NAME } from '@/lib/seo';

interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

export const GLOBAL_TARGET_MARKETS = [
  'India',
  'Germany',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'France',
  'Spain',
  'Mexico',
  'United Arab Emirates',
  'Saudi Arabia',
  'Qatar',
  'Netherlands',
  'Switzerland',
  'Singapore',
  'Japan',
  'South Korea',
  'Global',
];

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  serviceType,
  areaServed = GLOBAL_TARGET_MARKETS,
  inLanguage = 'en',
}: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
  areaServed?: string[];
  inLanguage?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: serviceType || name,
    url: `${SITE_URL}${path}`,
    inLanguage,
    areaServed,
    provider: {
      '@type': 'Organization',
      name: BRAND_NAME,
      legalName: LEGAL_ENTITY_NAME,
      url: SITE_URL,
      email: CONFIRMED_CONTACT_EMAIL,
    },
  };
}

export function buildProductSchema({
  name,
  description,
  path,
  image,
  category,
}: {
  name: string;
  description: string;
  path: string;
  image?: string;
  category?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    category: category || 'Industrial Test & Automation Systems',
    url: `${SITE_URL}${path}`,
    ...(image
      ? { image: image.startsWith('http') ? image : `${SITE_URL}${encodeURI(image)}` }
      : {}),
    brand: {
      '@type': 'Brand',
      name: BRAND_NAME,
    },
    manufacturer: {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: SITE_URL,
    },
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildProfessionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#professional-service`,
    name: BRAND_NAME,
    legalName: LEGAL_ENTITY_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/logo.png`,
    email: CONFIRMED_CONTACT_EMAIL,
    telephone: '+91-88867-11810',
    description:
      'Global LabVIEW software development, PLC programming, industrial automation, custom React/Next.js web development, AWS/GCP cloud engineering, and AI vision systems.',
    areaServed: GLOBAL_TARGET_MARKETS,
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
    knowsAbout: [
      'NI LabVIEW Development',
      'Automated Test Equipment (ATE)',
      'PLC Programming & SCADA/HMI',
      'Industrial Automation & IIoT',
      'Custom Website & Next.js Development',
      'Cloud Computing on AWS & Google Cloud',
      'AI Machine Vision Inspection',
    ],
    parentOrganization: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

export function buildLocalBusinessSchemas() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#chennai-hq`,
      name: `${BRAND_NAME} — Chennai HQ`,
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.png`,
      image: `${SITE_URL}/images/logo.png`,
      email: CONFIRMED_CONTACT_EMAIL,
      telephone: '+91-88867-11810',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'G1, No. 10 Bharathi Street, Srinivasa Nagar, New Perungalathur',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600063',
        addressCountry: 'IN',
      },
      areaServed: ['Chennai', 'Tamil Nadu', 'India', 'Global'],
      parentOrganization: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#mexico`,
      name: `${BRAND_NAME} — Mexico`,
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.png`,
      image: `${SITE_URL}/images/logo.png`,
      email: CONFIRMED_CONTACT_EMAIL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Arroz #6734, Granjero',
        addressLocality: 'Ciudad Juárez',
        addressRegion: 'Chihuahua',
        postalCode: '32690',
        addressCountry: 'MX',
      },
      areaServed: ['Ciudad Juárez', 'Chihuahua', 'Mexico', 'North America'],
      parentOrganization: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
  ];
}
