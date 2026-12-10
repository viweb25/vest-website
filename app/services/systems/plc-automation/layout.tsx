import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildServiceSchema,
  buildFaqSchema,
} from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'PLC Programming & Industrial Automation',
  description:
    'Industrial PLC programming, HMI/SCADA dashboards, control cabinet engineering, and PLC-to-LabVIEW integration across Siemens, Allen-Bradley, Schneider Electric, Omron, and Mitsubishi.',
  path: '/services/systems/plc-automation',
  keywords: [
    'PLC programming services India',
    'Siemens TIA Portal developer Chennai',
    'Allen-Bradley CompactLogix programmer',
    'SCADA HMI integration',
    'PLC to LabVIEW integration',
    'industrial control cabinet engineering',
  ],
});

export default function PlcAutomationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Systems', path: '/services/systems' },
      { name: 'PLC Programming & Automation', path: '/services/systems/plc-automation' },
    ]),
    buildServiceSchema({
      name: 'PLC Programming & Industrial Automation',
      description:
        'Deterministic IEC 61131-3 PLC programming, safety interlocking, HMI/SCADA visualization, and PLC-to-LabVIEW integration for manufacturing lines and test cells.',
      path: '/services/systems/plc-automation',
      serviceType: 'PLC Programming, HMI/SCADA & Control Systems',
    }),
    buildFaqSchema([
      {
        question: 'Which PLC platforms does VEST Innovations support?',
        answer:
          'We engineer production PLC systems across Siemens (TIA Portal, S7-1200/S7-1500), Allen-Bradley / Rockwell (Studio 5000, ControlLogix, CompactLogix), Schneider Electric (Modicon M340/M580), Omron (Sysmac Studio NJ/NX), and Mitsubishi Electric (MELSEC iQ-R/FX).',
      },
      {
        question: 'Can you integrate PLCs directly with LabVIEW or NI TestStand?',
        answer:
          'Yes. We build deterministic hybrid cells linking machine-level PLC safety/motion control with LabVIEW and NI TestStand via OPC UA, Modbus TCP, EtherNet/IP, and PROFINET.',
      },
      {
        question: 'Do we receive unlocked PLC source code and electrical schematics?',
        answer:
          'Yes. Every handover includes commented IEC 61131-3 project archives, HMI screens, updated I/O lists, electrical cabinet schematics, and FAT/SAT validation sign-offs.',
      },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
