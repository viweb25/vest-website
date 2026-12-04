import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema, buildFaqSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'PLC Programming & Automation Chennai',
  description:
    'PLC programming services in Chennai, SCADA HMI development, industrial IoT, and LabVIEW + AI plant automation by VEST Innovations.',
  path: '/services/systems',
  keywords: ['PLC programming services Chennai', 'industrial automation company Chennai', 'SCADA HMI development', 'industrial IoT solutions India'],
});

export default function SystemsLayout({ children }: { children: React.ReactNode }) {
  const schemas: Array<Record<string, unknown>> = [];
  schemas.push(buildBreadcrumbSchema([{'name': 'Home', 'path': '/'}, {'name': 'Services', 'path': '/services'}, {'name': 'Systems & Automation', 'path': '/services/systems'}]));
  schemas.push(buildServiceSchema({ name: 'PLC Programming & Industrial Automation Systems', description: 'PLC programming services in Chennai, SCADA HMI development, industrial IoT, and LabVIEW + AI plant automation by VEST Innovations.', path: '/services/systems', serviceType: 'PLC, SCADA, HMI & Intelligent Automation' }));
  schemas.push(buildFaqSchema([{'question': 'What PLC and industrial controller brands do your engineers specialize in?', 'answer': 'We program Siemens (TIA Portal, S7-1200/1500), Allen-Bradley / Rockwell (Studio 5000, ControlLogix), Omron, Mitsubishi, and Schneider Electric PLCs.'}, {'question': 'Do you build custom SCADA and operator HMI dashboards?', 'answer': 'Yes. We develop intuitive HMI screens, alarm diagnostics, OEE dashboards, and historical SQL logging across OPC UA, PROFINET, EtherNet/IP, and Modbus TCP.'}, {'question': 'Do you offer on-site commissioning in Chennai and Tamil Nadu?', 'answer': 'Yes. Our field engineers perform panel checkout, FAT/SAT testing, and on-site commissioning across Tambaram, Chennai, South India, and international plants.'}, {'question': 'Can you integrate AI vision and anomaly detection with existing PLCs?', 'answer': 'Yes. We connect edge AI models and LabVIEW acquisition directly to factory PLCs to trigger automated reject gates and predictive maintenance alerts.'}, {'question': 'Can you maintain and upgrade legacy PLC and SCADA cells?', 'answer': 'Yes. We audit undocumented ladder/structured-text PLC code, upgrade obsolete HMIs, and modernize communication gateways safely.'}, {'question': 'How do you structure pricing for industrial automation projects?', 'answer': 'We offer transparent milestone-based turnkey proposals after technical scoping, or sprint-based engineering support tailored to your line requirements.'}]));
  return (
    <>
      <JsonLd data={schemas} />
      {children}
    </>
  );
}
