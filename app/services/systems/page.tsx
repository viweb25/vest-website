'use client';

import React from 'react';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { useLenis } from '@/hooks/use-lenis';
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildServiceSchema,
  buildFaqSchema,
} from '@/components/seo/JsonLd';

import AiAutomation from '@/components/systems/AiAutomation';
import LabviewAiCapabilities from '@/components/systems/LabviewAiCapabilities';
import LabviewAiArchitecture from '@/components/systems/LabviewAiArchitecture';
import LabviewAiEcosystem from '@/components/systems/LabviewAiEcosystem';
import LabviewAiWorkflow from '@/components/systems/LabviewAiWorkflow';
import SystemsFAQ from '@/components/systems/SystemsFAQ';

export default function SystemsPage() {
  // Initialize Lenis smooth scrolling for this page
  useLenis();

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#E7651A]/20 selection:text-[#0B2340]">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'Systems & Automation', path: '/services/systems' },
          ]),
          buildServiceSchema({
            name: 'LabVIEW + AI & Industrial Automation Systems',
            description:
              'Global LabVIEW AI integration, PLC automation, SCADA/HMI development, Industrial IoT, and smart factory systems engineered by VEST Innovations.',
            path: '/services/systems',
            serviceType: 'PLC, SCADA, HMI & Intelligent Automation',
          }),
          buildFaqSchema([
            {
              question: 'What PLC and industrial controller brands do your engineers specialize in?',
              answer:
                'We program Siemens (TIA Portal, S7-1200/1500), Allen-Bradley / Rockwell (Studio 5000, ControlLogix), Omron, Mitsubishi, and Schneider Electric PLCs.',
            },
            {
              question: 'Do you build custom SCADA and operator HMI dashboards?',
              answer:
                'Yes. We develop intuitive HMI screens, alarm diagnostics, OEE dashboards, and historical SQL logging across OPC UA, PROFINET, EtherNet/IP, and Modbus TCP.',
            },
            {
              question: 'Can you integrate AI vision and anomaly detection with existing PLCs?',
              answer:
                'Yes. We connect edge AI models and LabVIEW acquisition directly to factory PLCs to trigger automated reject gates and predictive maintenance alerts.',
            },
            {
              question: 'How do you structure pricing for industrial automation projects?',
              answer:
                'We offer transparent milestone-based turnkey proposals after technical scoping, or sprint-based engineering support tailored to your line requirements.',
            },
          ]),
        ]}
      />
      <Navbar />

      <main className="flex flex-col relative z-10 pt-48 sm:pt-52 lg:pt-44">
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

        {/* 6. FAQ */}
        <SystemsFAQ />
      </main>

      <Footer />
    </div>
  );
}
