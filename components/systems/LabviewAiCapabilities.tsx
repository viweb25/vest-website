'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CapabilityPillar {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  calloutHeading: string;
  lead: string;
  points: string[];
  image: string;
  imageAlt: string;
}

const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'vision-aoi',
    index: '01',
    title: 'AI Machine Vision & Optical Inspection',
    shortDesc: 'GigE Vision & quantized ONNX segmentation under 10 ms.',
    calloutHeading: 'SUB-10 MS DEFECT & OCR REJECTION AT LINE SPEED.',
    lead: 'High-speed GigE Vision acquisition with quantized ONNX defect segmentation and direct PLC reject actuation.',
    points: [
      'Encoder-synced multi-camera strobe inspection',
      'Sub-pixel OCR, scratch & solder verification',
      'Hardware digital I/O reject triggers',
    ],
    image: '/images/labview-ai/cap-vision-aoi.jpg',
    imageAlt:
      'AI machine vision optical inspection camera detecting surface and assembly defects in real time',
  },
  {
    id: 'predictive-health',
    index: '02',
    title: 'Predictive Maintenance & Anomaly AI',
    shortDesc: 'CompactRIO vibration & acoustic anomaly scoring.',
    calloutHeading: 'EARLY BEARING & DRIFT ALERTS BEFORE DOWNTIME.',
    lead: 'Continuous triaxial vibration and current sensing on NI CompactRIO scored locally by ONNX autoencoders.',
    points: [
      '24-bit IEPE vibration & motor-current DSP',
      'On-chassis LabVIEW FPGA FFT windowing',
      'Live RUL alarms pushed to SCADA HMIs',
    ],
    image: '/images/labview-ai/cap-predictive-ai.jpg',
    imageAlt:
      'Predictive maintenance edge telemetry display showing vibration and thermal anomaly monitoring',
  },
  {
    id: 'adaptive-teststand',
    index: '03',
    title: 'Adaptive TestStand & Waveform Analytics',
    shortDesc: 'TestStand EOL sequencing with ML waveform scoring.',
    calloutHeading: 'GOLDEN-ENVELOPE CORRELATION & SQL REPORTING.',
    lead: 'Combine NI TestStand EOL sequencing with ML waveform classification and automated SQL test certificates.',
    points: [
      'Inline Python Node & ONNX in TestStand',
      'Golden-envelope acoustic & torque matching',
      'TDMS waveforms indexed per serial ID',
    ],
    image: '/images/labview-ai/cap-teststand-analytics.jpg',
    imageAlt:
      'Adaptive NI TestStand waveform analytics correlating multi-unit production test batches',
  },
  {
    id: 'closed-loop-plc',
    index: '04',
    title: 'Closed-Loop PLC + AI Cell Orchestration',
    shortDesc: 'Deterministic OPC UA & PROFINET links to PLCs.',
    calloutHeading: 'FAIL-SAFE INTERLOCKS WITH ADAPTIVE TUNING.',
    lead: 'Deterministic industrial bridges linking Siemens and Rockwell PLCs to LabVIEW edge AI for live recipe tuning.',
    points: [
      'Dual-channel watchdog safety fallback',
      'Native PROFINET, EtherNet/IP & OPC UA',
      'Live torque & dispense offset tuning',
    ],
    image: '/images/labview-ai/cap-closed-loop-plc.jpg',
    imageAlt:
      'Closed-loop PLC and LabVIEW industrial fieldbus control console on plant floor',
  },
];

type VisualSlot = 'left' | 'center' | 'right' | 'hidden';

function getSlotForIndex(idx: number, activeIndex: number, total: number): VisualSlot {
  const diff = (idx - activeIndex + total) % total;
  if (diff === 0) return 'center';
  if (diff === 1) return 'right';
  if (diff === total - 1) return 'left';
  return 'hidden';
}

export default function LabviewAiCapabilities() {
  const trackRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.min(
      CAPABILITY_PILLARS.length - 1,
      Math.floor(clamped * CAPABILITY_PILLARS.length)
    );
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const selectIndex = (idx: number) => {
    setActiveIndex(idx);
    if (
      typeof window !== 'undefined' &&
      window.innerWidth >= 1024 &&
      trackRef.current
    ) {
      const rect = trackRef.current.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const targetProgress = (idx + 0.15) / CAPABILITY_PILLARS.length;
      window.scrollTo({
        top: trackTop + scrollable * Math.min(0.96, targetProgress),
        behavior: 'smooth',
      });
    }
  };

  const handlePrev = () => {
    const next =
      activeIndex === 0 ? CAPABILITY_PILLARS.length - 1 : activeIndex - 1;
    selectIndex(next);
  };

  const handleNext = () => {
    const next =
      activeIndex === CAPABILITY_PILLARS.length - 1 ? 0 : activeIndex + 1;
    selectIndex(next);
  };

  const total = CAPABILITY_PILLARS.length;
  const current = CAPABILITY_PILLARS[activeIndex];
  const prevItem = CAPABILITY_PILLARS[(activeIndex - 1 + total) % total];
  const nextItem = CAPABILITY_PILLARS[(activeIndex + 1) % total];

  return (
    <section
      id="labview-ai-capabilities"
      ref={trackRef}
      className="relative bg-[#F8FAFC] border-t border-slate-200/80 overflow-x-clip lg:h-[320vh]"
    >
      {/* Sticky Full-Viewport Stage on Desktop, Clean Flow on Mobile */}
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center py-12 sm:py-16 lg:py-16">
        <div className="max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[43px] font-black text-[#0B2340] tracking-[-0.03em] leading-[1.06]">
              Where Deterministic DAQ Meets{' '}
              <span className="text-[#E7651A]">Edge Intelligence.</span>
            </h2>

            <div className="flex items-center gap-2.5 self-start sm:self-end shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous capability"
                className="w-10 h-10 rounded-full border border-slate-300 bg-white text-[#0B2340] hover:border-[#E7651A] hover:text-[#E7651A] flex items-center justify-center transition-colors shadow-2xs"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next capability"
                className="w-10 h-10 rounded-full border border-slate-300 bg-white text-[#0B2340] hover:border-[#E7651A] hover:text-[#E7651A] flex items-center justify-center transition-colors shadow-2xs"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════════════════
              DESKTOP (lg+): 3-SLOT ANIMATED MOVING STAGE
              Left = Past (Green Covered) | Center = Active (Clear HD + Full Content) | Right = Next (Green Covered)
          ═══════════════════════════════════════════════════════════════════ */}
          <div className="hidden lg:block relative w-full h-[600px] xl:h-[630px]">
            {CAPABILITY_PILLARS.map((pillar, idx) => {
              const slot = getSlotForIndex(idx, activeIndex, total);
              const isCenter = slot === 'center';
              const isLeft = slot === 'left';
              const isRight = slot === 'right';
              const isVisible = slot !== 'hidden';

              // Geometric positions so all cards glide horizontally across Left -> Center -> Right
              const targetLeft = isLeft
                ? '0%'
                : isCenter
                  ? '29%'
                  : isRight
                    ? '75%'
                    : '105%';
              const targetWidth = isCenter ? '42%' : '23.5%';
              const targetImgHeight = isCenter ? 320 : 176;

              return (
                <motion.div
                  key={pillar.id}
                  initial={false}
                  animate={{
                    left: targetLeft,
                    width: targetWidth,
                    opacity: isVisible ? 1 : 0,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0.05 : 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    zIndex: isCenter ? 20 : isVisible ? 10 : 1,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  className="absolute top-0 flex flex-col"
                >
                  {/* Card Image Frame */}
                  <motion.button
                    type="button"
                    onClick={() => selectIndex(idx)}
                    aria-label={`Focus ${pillar.title}`}
                    animate={{
                      height: targetImgHeight,
                    }}
                    transition={{
                      duration: shouldReduceMotion ? 0.05 : 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`relative w-full overflow-hidden rounded-lg text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7651A] ${
                      isCenter
                        ? 'shadow-[0_24px_50px_-14px_rgba(11,35,64,0.22)] ring-1 ring-slate-200'
                        : 'shadow-sm'
                    }`}
                  >
                    <Image
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      fill
                      quality={95}
                      priority={idx === 0}
                      sizes={isCenter ? '42vw' : '24vw'}
                      className="object-cover object-center"
                    />
                  </motion.button>

                  {/* Content Below Card (Clean Numbered Excerpt on Sides, Full Technical Details in Center) */}
                  <div className="pt-5">
                    {isCenter ? (
                      <motion.div
                        key={`${pillar.id}-center`}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                      >
                        <div className="flex items-start gap-4 mb-3">
                          <span className="font-mono text-[12px] xl:text-[14px] font-extrabold text-[#0B2340] pt-1.5 shrink-0">
                            {pillar.index}
                          </span>
                          <div>
                            <h3 className="font-display text-[22px] xl:text-[27px] font-black text-[#0B2340] leading-tight mb-2.5">
                              {pillar.title}
                            </h3>
                            <p className="text-[14px] xl:text-[15px] text-[#334155] leading-relaxed font-medium mb-4">
                              {pillar.lead}
                            </p>
                            <ul className="space-y-2 pt-3.5 border-t border-slate-200/80">
                              {pillar.points.map((pt) => (
                                <li
                                  key={pt}
                                  className="flex items-start gap-2.5 text-[12px] xl:text-[13px] font-medium text-[#0B2340] leading-snug"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#E7651A] mt-1.5 shrink-0" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    ) : isLeft ? (
                      <div
                        onClick={() => selectIndex(idx)}
                        className="flex items-start gap-3.5 cursor-pointer group"
                      >
                        <span className="font-mono text-[12px] font-extrabold text-[#0B2340] pt-0.5 shrink-0">
                          {pillar.index}
                        </span>
                        <p className="text-[12px] xl:text-[13px] text-slate-600 group-hover:text-[#0B2340] leading-relaxed transition-colors">
                          {pillar.shortDesc}
                        </p>
                      </div>
                    ) : isRight ? (
                      <div
                        onClick={() => selectIndex(idx)}
                        className="cursor-pointer group"
                      >
                        <p className="font-display text-[14px] xl:text-[15px] font-black uppercase tracking-tight text-[#0B2340] group-hover:text-[#E7651A] leading-snug transition-colors">
                          {pillar.calloutHeading}
                        </p>
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* ═══════════════════════════════════════════════════════════════════
              MOBILE / TABLET (< lg): CLEAN RESPONSIVE EQUIVALENT
          ═══════════════════════════════════════════════════════════════════ */}
          <div className="lg:hidden space-y-6">
            {/* Active Center Card */}
            <div className="space-y-4">
              <div className="relative w-full h-[240px] sm:h-[320px] rounded-xl overflow-hidden shadow-md border border-slate-200">
                <Image
                  src={current.image}
                  alt={current.imageAlt}
                  fill
                  quality={95}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="flex items-start gap-3">
                <span className="font-mono text-[12px] font-extrabold text-[#0B2340] pt-1.5 shrink-0">
                  {current.index}
                </span>
                <div>
                  <h3 className="font-display text-[22px] sm:text-[26px] font-black text-[#0B2340] leading-tight mb-2.5">
                    {current.title}
                  </h3>
                  <p className="text-[14px] text-[#334155] font-medium leading-relaxed mb-3.5">
                    {current.lead}
                  </p>
                  <ul className="space-y-2 pt-3 border-t border-slate-200/80">
                    {current.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-[12px] font-medium text-[#0B2340]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E7651A] mt-1.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Adjacent Preview Cards on Mobile */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200/80">
              {[prevItem, nextItem].map((adj) => {
                const adjIdx = CAPABILITY_PILLARS.findIndex(
                  (p) => p.id === adj.id
                );
                return (
                  <button
                    key={adj.id}
                    type="button"
                    onClick={() => selectIndex(adjIdx)}
                    className="text-left group cursor-pointer"
                  >
                    <div className="relative h-24 sm:h-32 w-full rounded-lg overflow-hidden mb-2">
                      <Image
                        src={adj.image}
                        alt={adj.imageAlt}
                        fill
                        quality={95}
                        sizes="45vw"
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#0B2340]">
                        {adj.index}
                      </span>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-[#E7651A] leading-snug">
                        {adj.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
