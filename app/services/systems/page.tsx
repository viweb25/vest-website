'use client';

import React from 'react';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { useLenis } from '@/hooks/use-lenis';

import AiAutomation from '@/components/systems/AiAutomation';
import LabviewAiCapabilities from '@/components/systems/LabviewAiCapabilities';
import LabviewAiArchitecture from '@/components/systems/LabviewAiArchitecture';
import LabviewAiEcosystem from '@/components/systems/LabviewAiEcosystem';
import LabviewAiWorkflow from '@/components/systems/LabviewAiWorkflow';
import SystemsPricing from '@/components/systems/SystemsPricing';
import SystemsFAQ from '@/components/systems/SystemsFAQ';

export default function SystemsPage() {
  // Initialize Lenis smooth scrolling for this page
  useLenis();

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#E7651A]/20 selection:text-[#0B2340]">
      <Navbar />

      <main className="flex flex-col relative z-10 pt-20 sm:pt-24 lg:pt-28">
        {/* 1. Hero & Isometric VEST Integration Hub */}
        <AiAutomation />

        {/* 2. Core LabVIEW + AI Capabilities */}
        <LabviewAiCapabilities />

        {/* 3. Interactive Sensor-to-Decision Architecture Explorer */}
        <LabviewAiArchitecture />

        {/* 4. Hardware, AI Runtime, PLC Stack & Industry Use Cases */}
        <LabviewAiEcosystem />

        {/* 5. 6-Stage Delivery Lifecycle */}
        <LabviewAiWorkflow />

        {/* 6. Tailored Engineering Support & Scoping */}
        <SystemsPricing />

        {/* 7. FAQ */}
        <SystemsFAQ />
      </main>

      <Footer />
    </div>
  );
}
