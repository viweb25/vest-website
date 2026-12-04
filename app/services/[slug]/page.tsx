import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getServiceData, getAllServiceSlugs } from '@/data/servicesData';
import ServiceTemplate from '@/components/services/ServiceTemplate';
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from '@/components/seo/JsonLd';
import { createPageMetadata } from '@/lib/seo';

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  const allSlugs = getAllServiceSlugs();
  return allSlugs.map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = getServiceData(params.slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  const cleanTitle = service.meta.title
    .replace(/\s*[|–—-]\s*VEST Innovation(s)?\s*$/i, '')
    .trim();

  return createPageMetadata({
    title: cleanTitle,
    description: service.meta.description,
    path: `/services/${service.slug}`,
    keywords: service.meta.keywords
      ? service.meta.keywords.split(',').map((k) => k.trim()).filter(Boolean)
      : undefined,
  });
}

export default function DynamicServicePage({ params }: ServicePageProps) {
  const service = getServiceData(params.slug);

  if (!service) {
    notFound();
  }

  const serviceTitle = `${service.hero.title} ${service.hero.titleAccent}`.trim();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: serviceTitle, path: `/services/${service.slug}` },
  ]);

  const serviceSchema = buildServiceSchema({
    name: serviceTitle,
    description: service.meta.description,
    path: `/services/${service.slug}`,
    serviceType: service.hero.eyebrow || serviceTitle,
  });

  const schemas: Array<Record<string, unknown>> = [
    breadcrumbSchema,
    serviceSchema,
  ];

  if (service.faq?.items && service.faq.items.length > 0) {
    schemas.push(buildFaqSchema(service.faq.items));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <ServiceTemplate data={service} />
    </>
  );
}
