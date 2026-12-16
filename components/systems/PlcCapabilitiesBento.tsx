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
    <ul className="space-y-2.5 sm:space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="text-[13px] leading-relaxed text-[#536578] flex items-start gap-2.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#E7651A] mt-2 shrink-0" />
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
  className?: string;
}

function PhotoCapabilityCard({
  title,
  items,
  image,
  imageAlt,
  href,
  delay = 0,
  className = '',
}: PhotoCapabilityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay }}
      className={`h-full ${className}`}
    >
      <Link
        href={href}
        className="group relative flex flex-col min-[480px]:flex-row md:flex-col lg:flex-row h-full rounded-2xl border border-[#0B2340]/12 bg-white overflow-hidden shadow-[0_6px_24px_-6px_rgba(11,35,64,0.06)] hover:-translate-y-1 hover:border-[#E7651A]/45 hover:shadow-[0_16px_36px_-10px_rgba(231,101,26,0.14)] transition-all duration-300"
      >
        <div className="relative z-10 flex flex-col justify-center p-5 sm:p-6 min-[480px]:pr-2 min-[480px]:w-[64%] md:w-full md:pr-6 lg:w-[64%] lg:pr-2 shrink-0 bg-white min-[480px]:bg-transparent md:bg-white lg:bg-transparent">
          <div>
            <h3 className="text-sm sm:text-[15px] font-bold uppercase tracking-tight text-[#0B2340] group-hover:text-[#E7651A] transition-colors mb-3 leading-snug">
              {title}
            </h3>
            <BulletList items={items} />
          </div>
        </div>

        <div className="relative h-36 min-[480px]:h-auto min-[480px]:flex-1 md:h-40 md:flex-none lg:h-auto lg:flex-1 overflow-hidden">
          <img
            src={image}
            alt={imageAlt}
            className="min-[480px]:absolute min-[480px]:inset-0 md:static lg:absolute lg:inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="hidden min-[480px]:block md:hidden lg:block pointer-events-none absolute inset-y-0 left-0 h-full w-10 text-white"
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
    <section className="py-14 sm:py-16 lg:py-20 bg-white">
      <div className="w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {/* Row 1, Col 1-2: Enlarged Editorial Intro + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="md:col-span-2 xl:col-span-2 flex flex-col justify-center py-2 xl:pr-8"
          >
            <h2 className="font-display text-3xl sm:text-5xl xl:text-[3.5rem] 2xl:text-[4rem] font-black tracking-[-0.03em] leading-[1.06] text-[#0B2340]">
              End-to-End <span className="text-[#E7651A]">Automation</span>{' '}
              Capabilities
            </h2>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#536578] leading-relaxed max-w-2xl">
              Comprehensive engineering solutions for industrial machinery,
              process control, retrofits, and smart systems integration.
            </p>
            <div className="mt-6 sm:mt-7">
              <Link
                href="/book?service=plc-automation"
                className="inline-flex items-center gap-3.5 rounded-full bg-[#0B2340] hover:bg-[#E7651A] pl-6 pr-2 py-2 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors group"
              >
                <span>Get Started</span>
                <span className="w-9 h-9 rounded-full bg-white text-[#0B2340] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Row 1, Col 3: Industrial Fieldbus & LabVIEW (with compact diagonal photo) */}
          <PhotoCapabilityCard
            title="INDUSTRIAL FIELDBUS & LABVIEW"
            items={FIELDBUS_ITEMS}
            image="/images/plc/cap-fieldbus-labview.jpg"
            imageAlt="Engineer testing NI CompactDAQ hardware and LabVIEW signal waveforms"
            href="/book?service=plc-automation"
            delay={0.05}
          />

          {/* Row 2, Col 1: Machine & Motion Control (with diagonal photo) */}
          <PhotoCapabilityCard
            title="MACHINE & MOTION CONTROL"
            items={MACHINE_ITEMS}
            image="/images/plc/cap-machine-control.jpg"
            imageAlt="Dual robotic pick-and-place motion control arms on industrial conveyor line"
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
                className="group flex flex-col justify-center h-full rounded-2xl border border-[#0B2340]/12 bg-white p-5 sm:p-6 shadow-[0_6px_24px_-6px_rgba(11,35,64,0.06)] hover:-translate-y-1 hover:border-[#E7651A]/45 hover:shadow-[0_16px_36px_-10px_rgba(231,101,26,0.14)] transition-all duration-300"
              >
                <div>
                  <h3 className="text-sm sm:text-[15px] font-bold uppercase tracking-tight text-[#0B2340] group-hover:text-[#E7651A] transition-colors mb-3.5">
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
            imageAlt="Technician testing control cabinet relay terminals with multimeter during retrofit troubleshooting"
            href="/contact?topic=PLC%20Retrofit"
            delay={0.15}
          />
        </div>
      </div>
    </section>
  );
}
