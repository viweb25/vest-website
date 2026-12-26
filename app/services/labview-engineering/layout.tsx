import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema, buildFaqSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'LabVIEW Development Services India & Chennai',
  description:
    'LabVIEW development services in India and Chennai: DQMH & Actor Framework, CompactDAQ, CompactRIO FPGA, PXI ATE test stands, TestStand sequencing, and remote LabVIEW engineering.',
  path: '/services/labview-engineering',
  keywords: [
    'LabVIEW Development Services India',
    'LabVIEW Engineering Chennai',
    'LabVIEW TestStand Development',
    'LabVIEW development',
    'LabVIEW programming',
    'LabVIEW software development',
    'LabVIEW consulting services',
    'NI LabVIEW solutions',
  ],
});

export default function LabviewEngineeringLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'LabVIEW Engineering', 'path': '/services/labview-engineering'}]));
  schemas.push(buildServiceSchema({ name: 'LabVIEW Engineering & Automated Test Systems', description: 'Certified LabVIEW programmers in Chennai for CompactDAQ, CompactRIO, PXI, ATE benches, DQMH architecture, and instrument control.', path: '/services/labview-engineering', serviceType: 'Custom Test Systems, DAQ & Instrument Control' }));
  schemas.push(buildFaqSchema([{'question': 'Why hire VEST Innovations for LabVIEW development in India?', 'answer': 'Our Chennai engineering team architects clean DQMH, Actor Framework, and HAL/MAL LabVIEW applications across NI CompactDAQ, CompactRIO, PXI, and bench instruments.'}, {'question': 'Do you build custom data acquisition (DAQ) systems?', 'answer': 'Yes. We design multi-channel CompactDAQ and PXI data acquisition systems for temperature, strain, vibration, current, voltage, and CAN-FD logging.'}, {'question': 'Can you modernize legacy LabVIEW applications?', 'answer': 'Yes. We refactor legacy spaghetti code, resolve race conditions and memory leaks, and upgrade projects to modern 64-bit LabVIEW without production disruption.'}, {'question': 'What third-party benchtop instruments can you automate?', 'answer': 'We automate Keysight, Tektronix, Chroma, Rohde & Schwarz, and Keithley instruments via SCPI, VISA, GPIB, LAN, and USB interfaces.'}, {'question': 'Do you integrate TestStand alongside LabVIEW?', 'answer': 'Yes. We build LabVIEW+ Suite test executives combining NI TestStand parallel sequencing, database traceability, and automated PDF/ATML reports.'}, {'question': 'Do you serve factories near Tambaram, Chennai and abroad?', 'answer': 'Yes. From our HQ near Tambaram, Chennai and our Ciudad Juárez, Mexico hub, we support manufacturers across Tamil Nadu, India, and global deployments.'}]));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
