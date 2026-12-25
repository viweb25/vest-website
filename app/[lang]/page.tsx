import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  createPageMetadata,
  NON_DEFAULT_SEO_LANGUAGES,
  NonDefaultSeoLanguage,
} from '@/lib/seo';
import { getLocalizedMeta } from '@/lib/i18nSeo';
import { LocalizedRouteRenderer } from '@/components/seo/LocalizedRouteRenderer';

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_SEO_LANGUAGES.map((lang) => ({ lang }));
}

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  if (!(NON_DEFAULT_SEO_LANGUAGES as readonly string[]).includes(params.lang)) {
    return { title: 'Not Found' };
  }
  const lang = params.lang as NonDefaultSeoLanguage;
  const meta = getLocalizedMeta(lang, '/');

  return createPageMetadata({
    title: meta.title,
    description: meta.description,
    path: '/',
    keywords: meta.keywords,
    lang,
  });
}

export default function LocalizedHomePage({
  params,
}: {
  params: { lang: string };
}) {
  if (!(NON_DEFAULT_SEO_LANGUAGES as readonly string[]).includes(params.lang)) {
    notFound();
  }
  return (
    <LocalizedRouteRenderer
      lang={params.lang as NonDefaultSeoLanguage}
      subPath=""
    />
  );
}
