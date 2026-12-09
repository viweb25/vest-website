import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';
import { PROJECTS_DATA } from '@/data/projectsData';
import { SITE_URL } from '@/data/sitemapData';

export const metadata: Metadata = createPageMetadata({
  title: 'Test & Automation Case Studies',
  description:
    'Explore VEST Innovations case studies across LabVIEW ATE benches, HIL validation, PLC/SCADA automation, AI machine vision, steel detailing, and VEST ERP.',
  path: '/projects',
  image: '/Automated Test System and LabVIEW Workstation.png',
  keywords: [
    'LabVIEW test bench case studies',
    'PLC SCADA automation projects India',
    'AI machine vision inspection system',
    'Hardware-in-the-loop HIL test bench',
    'VEST Innovations projects',
  ],
});

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Test & Automation Case Studies | VEST Innovations',
    description:
      'Engineering and industrial automation case studies across LabVIEW ATE, HIL validation, PLC/HMI, SCADA, AI machine vision, structural steel detailing, and VEST ERP.',
    url: `${SITE_URL}/projects`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: PROJECTS_DATA.length,
      itemListElement: PROJECTS_DATA.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}${project.href}`,
        name: project.title,
        description: `${project.summary} ${project.outcome}`,
        image: `${SITE_URL}${encodeURI(project.src)}`,
      })),
    },
  };

  const schemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Projects & Case Studies', path: '/projects' },
    ]),
    collectionSchema,
  ];

  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
