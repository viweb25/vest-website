'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PlcHeroConsole } from '@/components/systems/PlcHeroVisual';
import PlcPlatformsSection from '@/components/systems/PlcPlatformsSection';
import PlcArchitectureSection from '@/components/systems/PlcArchitectureSection';
import PlcCapabilitiesBento from '@/components/systems/PlcCapabilitiesBento';
import PlcSatProcessSection from '@/components/systems/PlcSatProcessSection';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function PlcSection() {

  return (
    <div className="bg-white text-[#0B2340] font-sans overflow-x-clip">
      {/* ═════════════════════════════════════════════════════════════════
          1. HERO SECTION (WHITE BACKGROUND + LOGO COLORS + 3D CONSOLE)
      ═════════════════════════════════════════════════════════════════ */}
      <section className="relative pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-20 lg:min-h-[100dvh] lg:flex lg:items-center bg-white overflow-hidden">
        <div className="w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#E7651A]/35 bg-[#FFF5EE] shadow-sm mb-6">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#E7651A]">
                  PLC PROGRAMMING &amp; INDUSTRIAL CONTROL
                </span>
              </div>

              <h2 className="font-display text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] 2xl:text-[4.75rem] font-black text-[#0B2340] leading-[1.06] tracking-[-0.03em] mb-5">
                PLC Programming &amp;{' '}
                <span className="block text-[#E7651A]">
                  Industrial Control.
                </span>
              </h2>

              <p className="text-[#536578] text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                Deterministic IEC 61131-3 machine control, intuitive operator
                HMIs, UL/CE control cabinets, and seamless PLC-to-LabVIEW
                integration engineered for 24/7 plant reliability.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/book?service=plc-automation"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#E7651A] hover:bg-[#D05612] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(231,101,26,0.38)] transition-all group"
                >
                  <span>Discuss Your PLC Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/services/systems/plc-automation"
                  className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-[#FFF5EE] border border-[#0B2340]/25 hover:border-[#E7651A] px-6 py-3.5 text-sm font-semibold text-[#0B2340] hover:text-[#E7651A] transition-all"
                >
                  <span>Explore PLC Systems</span>
                </Link>
              </div>

              {/* Spec Strip */}
              <div className="mt-10 pt-6 border-t border-slate-200 grid grid-cols-1 min-[420px]:grid-cols-3 gap-4 max-w-lg">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#536578] mb-1">
                    Standards
                  </p>
                  <p className="text-sm font-bold text-[#0B2340]">
                    IEC 61131-3
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#536578] mb-1">
                    Fieldbus
                  </p>
                  <p className="text-sm font-bold text-[#0B2340]">
                    OPC UA · PROFINET
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#536578] mb-1">
                    Deliverable
                  </p>
                  <p className="text-sm font-bold text-[#0B2340]">
                    100% Unlocked Source
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right 3D Isometric Glassmorphic Console */}
            <div className="lg:col-span-6">
              <PlcHeroConsole />
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════
          2. SUPPORTED PLC & SCADA PLATFORMS (ALTERNATING 01–05 SHOWCASE)
      ═════════════════════════════════════════════════════════════════ */}
      <PlcPlatformsSection />

      {/* ═════════════════════════════════════════════════════════════════
          3. INTERACTIVE ARCHITECTURE PILLARS (WHITE)
      ═════════════════════════════════════════════════════════════════ */}
      <PlcArchitectureSection />

      {/* ═════════════════════════════════════════════════════════════════
          4. CORE CAPABILITIES MATRIX (WHITE)
      ═════════════════════════════════════════════════════════════════ */}
      <PlcCapabilitiesBento />

      {/* ═════════════════════════════════════════════════════════════════
          5. 6-STAGE ENGINEERING PROCESS (INTERACTIVE TWIN)
      ═════════════════════════════════════════════════════════════════ */}
      <PlcSatProcessSection />

      {/* ═════════════════════════════════════════════════════════════════
          6. WHITE CTA CARD BAND (LOGO COLORS ONLY)
      ═════════════════════════════════════════════════════════════════ */}
      <section className="pb-16 pt-4 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="rounded-3xl border border-[#0B2340]/12 bg-[#FFF9F5] p-8 sm:p-12 lg:p-14 text-center shadow-[0_14px_40px_-14px_rgba(11,35,64,0.08)]">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#E7651A] mb-3">
              READY FOR COMMISSIONING
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2340] tracking-[-0.03em] leading-[1.08] mb-4">
              Automate Your Plant Floor With{' '}
              <span className="text-[#E7651A]">Zero Vendor Lock-In.</span>
            </h2>
            <p className="text-[#536578] text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
              Share your I/O list, machine specs, or legacy cabinet photos and
              get a scoped PLC &amp; HMI engineering plan with 100% unlocked
              source handover.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book?service=plc-automation"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E7651A] hover:bg-[#D05612] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(231,101,26,0.38)] transition-all group"
              >
                <span>Start a PLC Project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/contact?topic=PLC%20Automation"
                className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-50 border border-[#0B2340]/25 hover:border-[#E7651A] px-6 py-3.5 text-sm font-semibold text-[#0B2340] hover:text-[#E7651A] transition-all"
              >
                <span>Talk to an Engineer</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
