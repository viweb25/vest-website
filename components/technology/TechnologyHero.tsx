'use client';

import React from 'react';
import { OrbitHero } from '@/components/ui/orbit-cards-hero';

export default function TechnologyHero() {
  return (
    <div className="w-full bg-[#fbfaf7] pt-24 md:pt-28">
      <OrbitHero
        titleLine1="Technology that drives"
        titleLine2="business."
        subtitle={
          'Unified websites, custom enterprise software, mobile apps,\ncloud & AI systems — engineered for measurable growth.'
        }
        primaryCta="Start your project"
        primaryHref="/contact?topic=Technology%20Project"
        secondaryCta="Explore pillars"
        secondaryHref="#website-development"
        ringSeconds={46}
      />
    </div>
  );
}
