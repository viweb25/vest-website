'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const FIELDBUS_ITEMS = [
  'PROFINET, EtherNet/IP, Modbus TCP/RTU & EtherCAT',
  'OPC UA server/client bridges to LabVIEW & MES',
  'PLC-to-PC DAQ triggers & barcode verification',
  'Managed industrial ring topology & VLAN segmentation',
];

const MACHINE_ITEMS = [
  'IEC 61131-3 Ladder, ST & SFC programming',
  'Multi-axis servo & VFD drive commissioning',
  'PID temperature, pressure & flow loops',
  'PackML state machine & recipe management',
];

const SCADA_ITEMS = [
  'WinCC, FactoryTalk View, Ignition & Citect HMI',
  'Alarm prioritization & operator guidance screens',
  'Real-time OEE, downtime & shift reporting',
  'MSSQL / PostgreSQL plant historian integration',
];

const RETROFIT_ITEMS = [
  'Legacy PLC-5 / S7-300 / SLC-500 migrations',
  'Panel rewiring & safety relay upgrades',
  'Intermittent fault diagnostics & scan optimization',
  'Clean reverse-engineering of undocumented code',
];

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="text-xs leading-snug text-[#536578] flex items-start gap-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#E7651A] mt-1.5 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

interface PhotoCapabilityCardProps {
  title: string;
  items: string[];
  image: string;
  imageAlt: string;
  href: string;
  delay?: number;
}

function PhotoCapabilityCard({
  title,
  items,
  image,
  imageAlt,
  href,
  delay = 0,
}: PhotoCapabilityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay }}
      className="h-full"
    >
      <Link
        href={href}
        className="group relative flex flex-col sm:flex-row h-full min-h-[260px] rounded-2xl border border-[#0B2340]/12 bg-white overflow-hidden shadow-[0_6px_24px_-6px_rgba(11,35,64,0.06)] hover:-translate-y-1 hover:border-[#E7651A]/45 hover:shadow-[0_16px_36px_-10px_rgba(231,101,26,0.14)] transition-all duration-300"
      >
        <div className="relative z-10 flex flex-col justify-between p-6 sm:pr-2 sm:w-[56%] shrink-0 bg-white sm:bg-transparent">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-tight text-[#0B2340] group-hover:text-[#E7651A] transition-colors mb-4 leading-snug">
              {title}
            </h3>
            <BulletList items={items} />
          </div>
        </div>

        <div className="relative h-56 sm:h-auto sm:flex-1 overflow-hidden">
          <img
            src={image}
            alt={imageAlt}
            className="sm:absolute sm:inset-0 w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-500"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 h-full w-16 text-white"
          >
            <path d="M0,0 L24,0 Q0,0 6,18 L34,100 L0,100 Z" fill="currentColor" />
          </svg>
        </div>
      </Link>
    </motion.div>
  );
}

export default function PlcCapabilitiesBento() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Row 1, Col 1: Editorial Intro + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-center py-2 pr-2"
          >
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] xl:text-[3rem] font-black tracking-[-0.03em] leading-[1.08] text-[#0B2340]">
              End-to-End <span className="text-[#E7651A]">Automation</span>{' '}
              Capabilities
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-[#536578] leading-relaxed max-w-sm">
              Comprehensive engineering solutions for industrial machinery,
              process control, retrofits, and smart systems integration.
            </p>
            <div className="mt-6">
              <Link
                href="/book?service=plc-automation"
                className="inline-flex items-center gap-3 rounded-full bg-[#0B2340] hover:bg-[#E7651A] pl-5 pr-1.5 py-1.5 text-sm font-semibold text-white shadow-sm transition-colors group"
              >
                <span>Get Started</span>
                <span className="w-8 h-8 rounded-full bg-white text-[#0B2340] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Row 1, Col 2: Center Engineer Photo */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="relative min-h-[240px] lg:min-h-[270px] rounded-2xl overflow-hidden shadow-[0_10px_30px_-10px_rgba(11,35,64,0.12)]"
          >
            <img
              src="/images/plc/cap-automation-workspace.jpg"
              alt="Industrial automation engineer programming PLC ladder logic and schematics"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </motion.div>

          {/* Row 1, Col 3: Industrial Fieldbus & LabVIEW */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-2xl border border-[#0B2340]/12 bg-white p-6 sm:p-7 flex flex-col justify-between shadow-[0_6px_24px_-6px_rgba(11,35,64,0.06)] hover:-translate-y-1 hover:border-[#E7651A]/45 hover:shadow-[0_16px_36px_-10px_rgba(231,101,26,0.14)] transition-all duration-300"
          >
            <div>
              <div className="flex justify-end mb-4">
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[11px] font-medium text-[#536578]">
                  Capabilities
                </span>
              </div>
              <h3 className="text-sm sm:text-[15px] font-bold uppercase tracking-tight text-[#0B2340] mb-4">
                INDUSTRIAL FIELDBUS &amp; LABVIEW
              </h3>
              <BulletList items={FIELDBUS_ITEMS} />
            </div>
          </motion.div>

          {/* Row 2, Col 1: Machine & Motion Control (with diagonal photo) */}
          <PhotoCapabilityCard
            title="MACHINE & MOTION CONTROL"
            items={MACHINE_ITEMS}
            image="/images/plc/cap-machine-control.jpg"
            imageAlt="Engineer adjusting precision industrial assembly cell with robotic arm"
            href="/book?service=plc-automation"
            delay={0.05}
          />

          {/* Row 2, Col 2: HMI, SCADA & Telemetry */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="h-full"
          >
            <Link
              href="/book?service=plc-automation"
              className="group flex flex-col justify-between h-full min-h-[260px] rounded-2xl border border-[#0B2340]/12 bg-white p-6 sm:p-7 shadow-[0_6px_24px_-6px_rgba(11,35,64,0.06)] hover:-translate-y-1 hover:border-[#E7651A]/45 hover:shadow-[0_16px_36px_-10px_rgba(231,101,26,0.14)] transition-all duration-300"
            >
              <div>
                <h3 className="text-sm sm:text-[15px] font-bold uppercase tracking-tight text-[#0B2340] group-hover:text-[#E7651A] transition-colors mb-4">
                  HMI, SCADA &amp; TELEMETRY
                </h3>
                <BulletList items={SCADA_ITEMS} />
              </div>
            </Link>
          </motion.div>

          {/* Row 2, Col 3: Retrofit & Troubleshooting (with diagonal photo) */}
          <PhotoCapabilityCard
            title="RETROFIT & TROUBLESHOOTING"
            items={RETROFIT_ITEMS}
            image="/images/plc/cap-retrofit-cabinet.jpg"
            imageAlt="Automation engineering specialist for PLC retrofit and troubleshooting"
            href="/contact?topic=PLC%20Retrofit"
            delay={0.15}
          />
        </div>
      </div>
    </section>
  );
}
