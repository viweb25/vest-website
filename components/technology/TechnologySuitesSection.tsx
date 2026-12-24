'use client';

import React from 'react';
import WebsiteDevelopmentShowcase from '@/components/technology/WebsiteDevelopmentShowcase';
import SoftwareIndustrySection from '@/components/technology/SoftwareIndustrySection';
import CloudAiScaleSection from '@/components/technology/CloudAiScaleSection';
import DigitalMarketingGrowthSection from '@/components/technology/DigitalMarketingGrowthSection';

export default function TechnologySuitesSection() {
  return (
    <section className="w-full bg-white border-t border-slate-200/80">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-8 md:py-12">
        <WebsiteDevelopmentShowcase />
      </div>
      <SoftwareIndustrySection />
      <CloudAiScaleSection />
      <DigitalMarketingGrowthSection />
    </section>
  );
}
