'use client';

import React from 'react';
import PillarCapabilityShowcaseRow, {
  type ShowcaseCapabilityItem,
} from '@/components/technology/PillarCapabilityShowcaseRow';

const SOFTWARE_CAPABILITIES: ShowcaseCapabilityItem[] = [
  { name: 'Custom Software' },
  { name: 'Desktop Applications' },
  { name: 'Enterprise Apps' },
  { name: 'Industrial Software' },
  { name: 'Engineering Software' },
  { name: 'Database Apps' },
  { name: 'API Development' },
  { name: 'Dashboard Dev' },
  { name: 'Business Automation' },
];

export default function SoftwareIndustrySection() {
  return (
    <PillarCapabilityShowcaseRow
      id="software-development"
      eyebrow="Software Development"
      title="Software that powers industry."
      description="Custom desktop and enterprise applications built for mission-critical operations. We deliver robust software architectures, engineered math modeling, structured database systems, and automated industrial workflows built to scale."
      items={SOFTWARE_CAPABILITIES}
      separator=","
      ctaLabel="Read More"
      ctaHref="/contact?topic=Software+Development"
      visualSide="left"
      imageSrc="/images/technology/software-industry-3d.jpg"
      imageAlt="Custom desktop, tablet, and mobile enterprise software engineering"
      imageFrameBg="bg-white"
      imageEnterFrom="left"
    />
  );
}
