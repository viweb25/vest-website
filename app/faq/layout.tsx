import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'LabVIEW & Automation Technical FAQ',
  description:
    'Answers on LabVIEW DQMH, Actor Framework, CompactDAQ, CompactRIO, PXI hardware, PLC handshaking, IP ownership, and support.',
  path: '/faq',
  keywords: ['LabVIEW consulting FAQ', 'NI CompactDAQ integration', 'VEST Innovations FAQ'],
});

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Technical FAQ', 'path': '/faq'}]));
  schemas.push(buildFaqSchema([{'question': 'What software architectures do you implement in LabVIEW?', 'answer': 'We engineer applications using certified NI patterns including Delacor Queued Message Handler (DQMH), Actor Framework, and Object-Oriented LabVIEW (LVOOP).'}, {'question': 'Can you audit and refactor existing legacy LabVIEW code?', 'answer': 'Yes. We audit legacy VIs with VI Analyzer and DETT to eliminate race conditions and memory leaks, refactoring codebases into modular LabVIEW 2024+ architectures.'}, {'question': 'Which National Instruments (NI) platforms do you support?', 'answer': 'We integrate PXIe modular chassis, CompactRIO real-time FPGA targets, CompactDAQ measurement systems, FlexRIO, and USB DAQ hardware.'}, {'question': 'How do you coordinate LabVIEW testbenches with factory PLCs?', 'answer': 'We implement deterministic handshakes between NI controllers and Siemens, Allen-Bradley, Omron, or Mitsubishi PLCs via OPC UA, Modbus TCP, and EtherNet/IP.'}, {'question': 'Who owns the source code and intellectual property (IP)?', 'answer': 'Clients retain 100% ownership of agreed deliverables, uncompiled LabVIEW source code, schematics, and documentation upon final milestone sign-off.'}, {'question': 'Do your engineers travel for on-site commissioning?', 'answer': 'Yes, our engineers support on-site commissioning, Factory Acceptance Testing (FAT), Site Acceptance Testing (SAT), and operator training in India, Mexico, and globally.'}]));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
