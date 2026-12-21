"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { SplitScrollLines } from '@/components/animations/SplitScrollHeadline';

const CUBE_SLIDES = [
  {
    id: 1,
    title: 'Engineering Collaboration',
    category: 'TEAM & LAB',
    image: '/images/about/cube-slide-1.png',
    badge: 'Live Test Rig'
  },
  {
    id: 2,
    title: 'Automated Robotics Cell',
    category: 'HARDWARE AUTOMATION',
    image: '/images/about/cube-slide-2.png',
    badge: 'Industrial Cell'
  },
  {
    id: 3,
    title: 'AI Machine Vision Inspection',
    category: 'QUALITY ASSURANCE',
    image: '/images/about/cube-slide-3.png',
    badge: '99.98% Accuracy'
  },
  {
    id: 4,
    title: 'LabVIEW Metrology System',
    category: 'INSTRUMENTATION',
    image: '/images/about/cube-slide-4.png',
    badge: 'Sub-Micron QA'
  }
];

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Auto-play smooth crossfade every 6.5 seconds
  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CUBE_SLIDES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  return (
    <section ref={heroRef} className="relative bg-white pt-10 pb-8 sm:pt-12 sm:pb-12 lg:pt-14 lg:pb-14 overflow-x-clip">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Life at VEST Content */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 z-10"
          >
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-6">
              <Link href="/" className="hover:text-[#E7651A] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-[#0B2340]">About</span>
            </nav>

            {/* Main Headline */}
            <h1
              aria-label="We Build What's Next."
              className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-slate-950 tracking-tight leading-[1.06] mb-6"
            >
              <SplitScrollLines
                targetRef={heroRef}
                lines={[
                  { text: 'We Build', direction: 1, delay: 0.08 },
                  { text: "What's Next.", direction: -1, delay: 0.28, className: 'text-[#FF4D15]' },
                ]}
              />
            </h1>

            {/* Narrative Description */}
            <p className="text-base sm:text-lg md:text-[18px] text-slate-700 leading-relaxed font-normal mb-4 max-w-xl">
              <strong className="font-bold text-slate-900">VEST Innovations</strong> is an engineering and technology company uniting industrial automation, test instrumentation, AI machine vision, and custom digital software under one roof.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal mb-8 max-w-xl">
              From our engineering headquarters near Tambaram, Chennai and our office in Ciudad Juárez, Mexico, our teams architect modular LabVIEW test stations (CompactDAQ, CompactRIO, PXI), deterministic PLC &amp; SCADA cells, AI Vision Check inspection systems, and enterprise SaaS platforms built with complete source-code ownership.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-transparent hover:bg-transparent border-1.5 border-[#0B2340] hover:border-[#E7651A] text-[#0B2340] hover:text-[#E7651A] text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] rounded-none transition-all active:scale-95 group shadow-none"
              >
                <span>GET IN TOUCH</span>
                <ArrowRight className="w-4 h-4 text-[#0B2340] group-hover:text-[#E7651A] transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#who-we-are"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-transparent hover:bg-transparent border-1.5 border-[#0B2340] hover:border-[#E7651A] text-[#0B2340] hover:text-[#E7651A] text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] rounded-none transition-all active:scale-95 group shadow-none"
              >
                <span>LEARN MORE</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Isometric 3D Tech Cube Slider */}
          <motion.div 
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 flex flex-col items-center lg:items-end justify-center relative select-none"
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
          >
            {/* Cube Stage Container */}
            <div className="relative w-full max-w-[440px] sm:max-w-[480px] lg:max-w-[500px] aspect-[519/587] flex items-center justify-center group">
              
              {/* Dynamic ambient blur glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF4D15]/20 via-[#E7651A]/15 to-transparent blur-3xl opacity-60 rounded-full pointer-events-none transform scale-90 transition-opacity duration-700" />
              
              {/* Seamless In-Place Crossfade Transition (zero jump, zero scale, zero blank gap) */}
              <div className="relative w-full h-full">
                {CUBE_SLIDES.map((slide, idx) => (
                  <motion.div
                    key={slide.id}
                    initial={false}
                    animate={{ 
                      opacity: currentSlide === idx ? 1 : 0
                    }}
                    transition={{ duration: 1.6, ease: [0.4, 0, 0.2, 1] }}
                    className="absolute inset-0 w-full h-full"
                    style={{ pointerEvents: currentSlide === idx ? 'auto' : 'none' }}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      priority={idx === 0}
                      className="object-contain drop-shadow-[0_20px_45px_rgba(0,0,0,0.12)] select-none"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 520px"
                    />
                  </motion.div>
                ))}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
