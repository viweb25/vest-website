'use client';

import React from 'react';
import PillarCapabilityShowcaseRow, {
  type ShowcaseCapabilityItem,
} from '@/components/technology/PillarCapabilityShowcaseRow';

const MARKETING_CAPABILITIES: ShowcaseCapabilityItem[] = [
  { name: 'SEO Optimization' },
  { name: 'Content Marketing' },
  { name: 'Social Media' },
  { name: 'Email Campaigns' },
  { name: 'Performance Analytics' },
  { name: 'PPC Advertising' },
  { name: 'Market Research' },
  { name: 'Growth Hacking' },
  { name: 'Brand Strategy' },
  { name: 'Digital PR' },
];

export default function DigitalMarketingGrowthSection() {
  return (
    <PillarCapabilityShowcaseRow
      id="digital-marketing"
      eyebrow="Digital Marketing"
      title="Marketing that drives growth."
      description="Data-driven marketing strategies tailored to elevate your brand presence. We combine technical SEO, high-conversion paid campaigns, brand positioning, and live funnel attribution to deliver measurable ROI."
      items={MARKETING_CAPABILITIES}
      separator=","
      ctaLabel="Read More"
      ctaHref="/contact?topic=Digital+Marketing"
      visualSide="left"
      imageSrc="/images/technology/digital-marketing-3d.jpg"
      imageAlt="Data-driven digital marketing analytics, SEO, and paid growth campaigns"
      imageFrameBg="bg-white"
      imageEnterFrom="left"
    />
  );
}
