'use client';

import React from 'react';
import PillarCapabilityShowcaseRow, {
  type ShowcaseCapabilityItem,
} from '@/components/technology/PillarCapabilityShowcaseRow';

const CLOUD_AI_CAPABILITIES: ShowcaseCapabilityItem[] = [
  { name: 'Cloud Applications' },
  { name: 'Cloud APIs' },
  { name: 'Database Systems' },
  { name: 'Data Analytics' },
  { name: 'AI Applications' },
  { name: 'Machine Learning' },
  { name: 'Computer Vision' },
  { name: 'Cloud Dashboards' },
  { name: 'AI Automation' },
  { name: 'Predictive Analytics' },
];

export default function CloudAiScaleSection() {
  return (
    <PillarCapabilityShowcaseRow
      id="cloud-ai"
      eyebrow="Cloud & AI"
      title="Intelligence at global scale."
      description="Leverage distributed computing and machine learning. We integrate predictive analytics, automated computer vision inspection, elastic cloud APIs, and intelligent AI automation directly into your infrastructure."
      items={CLOUD_AI_CAPABILITIES}
      separator="·"
      ctaLabel="Read More"
      ctaHref="/contact?topic=Cloud+%26+AI"
      visualSide="right"
      imageSrc="/images/technology/cloud-ai-3d.jpg"
      imageAlt="Cloud computing and neural network AI architecture"
      imageFrameBg="bg-white"
      imageEnterFrom="right"
    />
  );
}
