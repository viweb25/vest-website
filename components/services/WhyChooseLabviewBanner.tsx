'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Play, X } from 'lucide-react';

export default function WhyChooseLabviewBanner() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    if (!isVideoOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsVideoOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVideoOpen]);

  return (
    <section id="why-choose-labview" className="py-16 sm:py-24 bg-white relative isolate overflow-hidden">
      {/* Subtle Warm Glow in Background */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-orange-100/30 via-amber-50/20 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-6">

          {/* ═══════════════════════════════════════════════════════════════════
              LEFT COLUMN: MANIFESTO & ACTION CTAs
          ═══════════════════════════════════════════════════════════════════ */}
          <div className="w-full lg:w-[42%] flex flex-col justify-center">

            {/* Top Eyebrow Category */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2.5 mb-4"
            >

              <span className="text-xs sm:text-[13px] font-mono font-bold tracking-widest text-[#0B2340] uppercase">
                ENGINEERING / AUTOMATION / TEST &amp; MEASUREMENT
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2340] tracking-tight leading-[1.1] mb-3"
            >
              Why Choose <span className="text-[#E7651A]">LabVIEW?</span>
            </motion.h2>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 }}
              className="text-sm sm:text-base font-bold text-[#0B2340] tracking-tight mb-4"
            >
              Engineering Intelligence. Advanced Automation. Precision Testing.
            </motion.p>

            {/* Section Tagline */}
            <motion.h3
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className="text-sm sm:text-[15px] font-bold text-[#E7651A] tracking-normal mb-3"
            >
              Beyond Conventional Programming – A Complete Engineering Ecosystem
            </motion.h3>

            {/* Narrative Body Copy */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-3 text-slate-600 text-xs sm:text-[13.5px] leading-relaxed mb-6 font-normal"
            >
              <p>
                In today&apos;s rapidly evolving industrial landscape, engineering teams require more than conventional programming tools. They need an integrated environment capable of connecting physical systems, acquiring high-speed measurements, executing complex test sequences, processing engineering data, and delivering actionable insights.
              </p>

              <p>
                <em className="text-[#0B2340] font-semibold not-italic">NI LabVIEW (Laboratory Virtual Instrument Engineering Workbench)</em> provides a flexible graphical programming and system development environment for building sophisticated test, measurement, control, and automation applications.
              </p>

              <p className="text-slate-700 font-medium">
                From individual sensor measurements to distributed automated test facilities, LabVIEW enables engineers to design, integrate, deploy, and maintain application-specific engineering solutions.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Link
                href="#solutions"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-transparent hover:bg-transparent border-1.5 border-[#0B2340] hover:border-[#E7651A] text-[#0B2340] hover:text-[#E7651A] text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] rounded-none transition-all active:scale-95 group shadow-none"
              >
                <span>Explore Solutions</span>
                <ArrowUpRight className="w-4 h-4 text-[#0B2340] group-hover:text-[#E7651A] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-transparent hover:bg-transparent border-1.5 border-[#0B2340] hover:border-[#E7651A] text-[#0B2340] hover:text-[#E7651A] text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] rounded-none transition-all active:scale-95 group shadow-none cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current text-[#0B2340] group-hover:text-[#E7651A] transition-colors" />
                <span>Watch Overview</span>
              </button>
            </motion.div>

          </div>

          {/* ═══════════════════════════════════════════════════════════════════
              RIGHT COLUMN: DYNAMIC SLANTED 3-PANEL HARDWARE & LABVIEW VISUAL
          ═══════════════════════════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-[58%] flex items-center justify-center relative lg:-mr-6 xl:-mr-10"
          >
            <div className="relative w-full max-w-[960px] xl:max-w-[1060px] aspect-[1376/768] group">
              <Image
                src="/why-labview-panels.png"
                alt="NI & LabVIEW-Driven Test and Automation Solutions Panels"
                fill
                priority
                className="object-contain scale-[1.08] lg:scale-[1.14] transition-transform duration-500 group-hover:scale-[1.16]"
              />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Video Overview Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsVideoOpen(false)}
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Engineering Video Showcase"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-slate-950 border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-slate-900/95 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#E7651A]" />
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                    VEST Innovations — Test &amp; Automation Showcase
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(false)}
                  aria-label="Close video popup"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E7651A] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-black">
                <video
                  src="/Video Project 1.mp4"
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
