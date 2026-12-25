'use client';

import React from 'react';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { useLenis } from '@/hooks/use-lenis';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from '@/components/seo/JsonLd';

import TechnologyHero from '@/components/technology/TechnologyHero';
import TechnologySuitesSection from '@/components/technology/TechnologySuitesSection';
import { FlowArtDemo } from '@/components/technology/FlowArtDemo';
import TechnologyCTA from '@/components/technology/TechnologyCTA';

export default function TechnologyPage() {
  useLenis();

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#0e7c86]/20 selection:text-[#0b2027]">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'Technology Solutions', path: '/services/technology' },
          ]),
          buildServiceSchema({
            name: 'Software, Web, Mobile & Cloud Engineering',
            description:
              'Custom software development, React & Next.js website development, mobile apps, AWS/GCP cloud services, and AI automation built globally by VEST Innovations.',
            path: '/services/technology',
            serviceType: 'Enterprise Software, Web, Cloud & AI',
          }),
        ]}
      />
      <Navbar />

      <main className="flex flex-col relative z-10 overflow-x-clip">
        <TechnologyHero />
        <TechnologySuitesSection />
        <FlowArtDemo />
        <TechnologyCTA />
      </main>

      <Footer />
    </div>
  );
}
