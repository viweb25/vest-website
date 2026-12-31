'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function LabviewTestingSection() {
  return (
    <section
      id="labview-testing"
      className="relative w-full bg-white text-[#0B2340] pt-16 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-28 border-b border-slate-100 overflow-hidden"
    >
      {/* Orange Half-Circle Accent pinned flush to bottom-right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 translate-x-[30%] translate-y-[22%] rounded-full bg-[#E7651A]"
      />

      {/* Secondary PXIe Hardware Cutout pinned to right edge over half-circle */}
      <div className="pointer-events-none absolute bottom-0 right-2 sm:right-6 lg:right-8 z-10 w-[270px] sm:w-[340px] lg:w-[360px] xl:w-[410px] aspect-[16/9]">
        <Image
          src="/NI PXIe RFSA Bench Instrument.png"
          alt="NI PXIe-1082 modular chassis with RFSA Soft Front Panel and LabVIEW block diagram"
          fill
          sizes="(max-width: 640px) 270px, (max-width: 1280px) 360px, 410px"
          className="object-contain object-bottom"
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Featured Showcase Image (box removed, balanced left-aligned size) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 -ml-2 sm:-ml-4 lg:-ml-8 xl:-ml-10"
          >
            <div className="relative aspect-[16/10] w-full max-w-[520px] lg:max-w-[600px]">
              <Image
                src="/NI LabVIEW Hardware and Waveform Station.png"
                alt="NI PXIe, CompactDAQ, CompactRIO, NI 1790 Vision Camera and Waveform Monitoring Station by VEST Innovations"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-contain object-left"
              />
            </div>
          </motion.div>

          {/* Right Editorial Column + Bottom-Right Secondary Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
            className="lg:col-span-6 relative"
          >
            <h2 className="text-[clamp(2rem,3.8vw,3.15rem)] font-black uppercase tracking-[-0.025em] leading-[1.06] text-[#0B2340]">
              LABVIEW &amp; NI TESTSTAND{' '}
              <span className="text-[#E7651A]">ARCHITECTURE.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#536578] leading-relaxed mt-4 max-w-xl">
              Instead of hardcoding test flows inside monolithic LabVIEW VIs, VEST Innovations pairs NI TestStand test management with modular LabVIEW code modules—giving your validation labs and manufacturing lines parallel UUT execution, centralized limit control, custom operator UIs, and full unit-level database traceability.
            </p>

            {/* Pill CTA with bottom clearance for large right-anchored PXIe hardware */}
            <div className="mt-8 mb-32 sm:mb-36 lg:mb-28 xl:mb-24">
              <Link
                href="/labview-testing-tools"
                className="inline-flex items-center gap-3 rounded-full border border-[#0B2340]/25 bg-white hover:border-[#E7651A] pl-2 pr-6 py-2 font-sans text-xs font-extrabold uppercase tracking-[0.1em] text-[#0B2340] shadow-sm transition-all group"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B2340] text-white group-hover:bg-[#E7651A] transition-colors">
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span>EXPLORE LABVIEW &amp; TESTSTAND</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
