"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const DISCIPLINES = [
  {
    num: "01",
    eyebrow: "TEST & INSTRUMENTATION",
    title: "LabVIEW, CompactDAQ, CompactRIO & PXIe",
    description:
      "Modular DQMH and HAL architectures, SCPI bench automation, NI TestStand sequencing, and deterministic FPGA hardware-in-the-loop (HIL) validation benches.",
    href: "/services/labview-engineering",
    cta: "Explore LabVIEW",
  },
  {
    num: "02",
    eyebrow: "INDUSTRIAL & AI CONTROL",
    title: "PLC, SCADA & Optical Inspection",
    description:
      "Siemens, Allen-Bradley, Mitsubishi, and Omron PLC logic paired with operator HMIs, OPC UA factory telemetry, and line-speed AI vision defect detection.",
    href: "/services/industrial-automation",
    cta: "Explore Automation",
  },
  {
    num: "03",
    eyebrow: "SOFTWARE & SAAS",
    title: "VEST ERP, RepairSync & Custom Platforms",
    description:
      "Unified 12-department VEST ERP software, RepairSync mobile repair shop SaaS, high-speed Next.js web portals, and cross-platform enterprise mobile apps.",
    href: "/products",
    cta: "Explore Products",
  },
];

export default function Expertise() {
  return (
    <section className="py-16 sm:py-24 lg:py-28 relative z-10 bg-white border-t border-slate-100">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">

        {/* Clean Light Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl mb-14 sm:mb-18"
        >
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-slate-950 tracking-tight leading-[1.06] mb-5">
            Engineering Depth <span className="text-[#FF4D15]">Without Silos.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Most companies coordinate separate contractors for automated test benches, factory PLCs, and internal business software. VEST Innovations unifies all three under one engineering roof.
          </p>
        </motion.div>

        {/* 3 Clean Hairline Editorial Columns (Zero Card Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 mb-16 sm:mb-20">
          {DISCIPLINES.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="border-t-2 border-slate-900/15 pt-6 flex flex-col justify-between group hover:border-[#FF4D15] transition-colors duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-slate-400">
                    {item.eyebrow}
                  </span>
                  <span className="text-sm font-mono font-black text-[#FF4D15]">
                    {item.num}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight leading-snug mb-3 group-hover:text-[#FF4D15] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0B2340] group-hover:text-[#FF4D15] transition-colors"
                >
                  <span>{item.cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clean Two-Column Hardware Visual + Delivery & Global Footprint */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="border-t border-slate-200 pt-14 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
        >
          {/* Left: Clean Industrial & AI Engineering Showcase */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/Futuristic AI Robotics Industrial Collage.png"
                alt="VEST Innovations AI robotics, industrial automation, and test systems showcase"
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
          </div>

          {/* Right: Engineering Standards & Dual-Office Footprint */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-2.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#FF4D15]">
                Source Ownership &amp; Verification
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
                100% Uncompiled Source Code &amp; FAT → SAT Sign-Off
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                You keep complete ownership of every deliverable—uncompiled LabVIEW projects (.lvproj), PLC ladder logic, electrical schematics, and application source repositories—with no proprietary runtime lock-in, backed by Factory Acceptance Testing and on-site commissioning.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-2.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#FF4D15]">
                Chennai HQ &amp; Mexico Office
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
                Engineered in Tambaram, Delivered Globally
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                From our engineering headquarters in Tambaram West, Chennai (serving Oragadam, Sriperumbudur, and South India manufacturing corridors) to our regional presence in Ciudad Juárez, Mexico, we support industrial and software teams across time zones.
              </p>
            </div>

            <div className="pt-1 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border-1.5 border-[#0B2340] hover:border-[#FF4D15] text-[#0B2340] hover:text-[#FF4D15] text-xs font-extrabold uppercase tracking-[0.12em] rounded-none transition-colors"
              >
                <span>Connect With Our Team</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 hover:border-[#0B2340] text-slate-700 hover:text-[#0B2340] text-xs font-extrabold uppercase tracking-[0.12em] rounded-none transition-colors"
              >
                <span>Industries We Serve</span>
              </Link>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
