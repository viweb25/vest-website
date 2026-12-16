'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

export interface PlcPlatformEntry {
  code: string;
  watermark: string;
  vendor: string;
  series: string;
  toolchain: string;
  bus: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const PLC_PLATFORMS_LIST: PlcPlatformEntry[] = [
  {
    code: '01',
    watermark: 'SIMATIC',
    vendor: 'Siemens SIMATIC',
    series: 'S7-1200 · S7-1500 · ET 200SP',
    toolchain: 'TIA Portal · WinCC',
    bus: 'PROFINET / PROFIBUS',
    description:
      'Ecosystems engineered for complex automation, high-speed processing, and distributed I/O integration.',
    image: '/images/plc/siemens-s7-1500.jpg',
    imageAlt:
      'Siemens SIMATIC S7-1500 PLC rack with ET 200SP I/O modules and SIMATIC TP700 HMI',
  },
  {
    code: '02',
    watermark: 'ROCKWELL',
    vendor: 'Allen-Bradley / Rockwell',
    series: 'ControlLogix · CompactLogix',
    toolchain: 'Studio 5000 · FactoryTalk',
    bus: 'EtherNet/IP / CIP',
    description:
      'Robust industrial controllers engineered for scalable, high-performance plant automation.',
    image: '/images/plc/allen-bradley-controllogix.jpg',
    imageAlt:
      'Allen-Bradley ControlLogix modular PLC chassis with EtherNet/IP modules and FactoryTalk HMI',
  },
  {
    code: '03',
    watermark: 'SCHNEIDER',
    vendor: 'Schneider Electric',
    series: 'Modicon M340 · M580 · M241',
    toolchain: 'EcoStruxure Control Expert',
    bus: 'Modbus TCP / OPC UA',
    description:
      'Reliable, cybersecure automation platforms designed for process manufacturing and infrastructure.',
    image: '/images/plc/schneider-modicon-m580.jpg',
    imageAlt:
      'Schneider Electric Modicon M580 PLC controller rack and Magelis telemetry HMI',
  },
  {
    code: '04',
    watermark: 'OMRON',
    vendor: 'Omron Automation',
    series: 'Sysmac NX · NJ Series',
    toolchain: 'Sysmac Studio',
    bus: 'EtherCAT / EtherNet/IP',
    description:
      'High-speed machine automation controllers offering synchronized motion, logic, and vision.',
    image: '/images/plc/omron-sysmac-nx.jpg',
    imageAlt:
      'Omron Sysmac NJ / NX controller rack with slice I/O modules and Sysmac Studio display',
  },
  {
    code: '05',
    watermark: 'MITSUBISHI',
    vendor: 'Mitsubishi Electric',
    series: 'MELSEC iQ-R · iQ-F · Q-Series',
    toolchain: 'GX Works3 · GOT2000',
    bus: 'CC-Link IE / SLMP',
    description:
      'Advanced industrial controllers delivering high-speed execution, seamless networking, and precision.',
    image: '/images/plc/mitsubishi-melsec-iqr.jpg',
    imageAlt:
      'Mitsubishi Electric MELSEC iQ-R modular PLC rack and GOT2000 HMI terminal',
  },
];

/**
 * Alternating zig-zag 01–05 showcase for PLC & SCADA Platforms We Engineer,
 * matching VEST's White (#FFFFFF), Navy (#0B2340), and Orange (#E7651A) palette.
 */
export default function PlcPlatformsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white overflow-x-clip">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] leading-[1.08] text-[#0B2340]">
            PLC &amp; SCADA Platforms We Engineer
          </h2>
          <p className="text-xs sm:text-sm text-[#536578] leading-relaxed mt-3 max-w-2xl">
            Platform names indicate ecosystems our engineers program and
            integrate in production environments.
          </p>
        </motion.div>

        {/* Alternating 01–05 Rows */}
        <div className="space-y-10 sm:space-y-14 lg:space-y-20">
          {PLC_PLATFORMS_LIST.map((platform, idx) => {
            const imageOnRight = idx % 2 === 1;
            const imageInitialX = shouldReduceMotion ? 0 : imageOnRight ? 72 : -72;
            const copyInitialX = shouldReduceMotion ? 0 : imageOnRight ? -72 : 72;

            return (
              <article
                key={platform.code}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 xl:gap-20 items-center"
              >
                {/* Framed Hardware Visual */}
                <motion.div
                  initial={{ opacity: 0, x: imageInitialX }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className={`lg:col-span-6 order-1 ${
                    imageOnRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="bg-white">
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-white">
                      <Image
                        src={platform.image}
                        alt={platform.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Spec & Description Block */}
                <motion.div
                  initial={{ opacity: 0, x: copyInitialX }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative overflow-hidden lg:col-span-6 order-2 pt-2 ${
                    imageOnRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute right-0 top-0 z-0 font-display font-black uppercase tracking-[-0.03em] text-[clamp(2.6rem,5.4vw,5.25rem)] leading-[0.85] text-[#0B2340]/[0.09] text-right whitespace-nowrap"
                  >
                    {platform.watermark}
                  </span>

                  <h3 className="relative z-10 text-xl sm:text-2xl font-bold text-[#0B2340] tracking-tight group-hover:text-[#E7651A] transition-colors">
                    {platform.vendor}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-[#536578] mt-1">
                    {platform.series}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
                        SOFTWARE
                      </p>
                      <p className="text-xs sm:text-sm font-mono font-bold text-[#E7651A] mt-0.5">
                        {platform.toolchain}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
                        PROTOCOLS
                      </p>
                      <p className="text-xs sm:text-sm font-mono font-semibold text-[#0B2340] mt-0.5">
                        {platform.bus}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-[#536578] leading-relaxed max-w-xl">
                    {platform.description}
                  </p>
                </motion.div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
