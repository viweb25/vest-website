import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  createPageMetadata,
  NON_DEFAULT_SEO_LANGUAGES,
  NonDefaultSeoLanguage,
} from '@/lib/seo';
import {
  getAllLocalizedStaticParams,
  getLocalizedMeta,
} from '@/lib/i18nSeo';
import { LocalizedRouteRenderer } from '@/components/seo/LocalizedRouteRenderer';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLocalizedStaticParams();
}

export function generateMetadata({
  params,
}: {
  params: { lang: string; slug: string[] };
}): Metadata {
  if (!(NON_DEFAULT_SEO_LANGUAGES as readonly string[]).includes(params.lang)) {
    return { title: 'Not Found' };
  }
  const lang = params.lang as NonDefaultSeoLanguage;
  const path = `/${params.slug.join('/')}`;
  const meta = getLocalizedMeta(lang, path);

  return createPageMetadata({
    title: meta.title,
    description: meta.description,
    path,
    keywords: meta.keywords,
    type: meta.type,
    image: meta.image,
    lang,
  });
}

export default function LocalizedSubPage({
  params,
}: {
  params: { lang: string; slug: string[] };
}) {
  if (!(NON_DEFAULT_SEO_LANGUAGES as readonly string[]).includes(params.lang)) {
    notFound();
  }
  const subPath = params.slug.join('/');
  const lang = params.lang as NonDefaultSeoLanguage;
  const pageTitle = getLocalizedMeta(lang, `/${subPath}`).title;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: `/${lang}` },
    { name: pageTitle, path: `/${lang}/${subPath}` },
  ]);
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <LocalizedRouteRenderer lang={lang} subPath={subPath} />
    </>
  );
}
