"use client";

import React, { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

const STEPS = [
  {
    num: "01",
    title: "DISCOVER.",
    text: "We dive deep into your brand, audience, and goals to build a strategic foundation that informs every decision."
  },
  {
    num: "02",
    title: "DESIGN.",
    text: "Our design team crafts intuitive, aesthetic wireframes and prototypes, bringing your vision to visual life."
  },
  {
    num: "03",
    title: "DEVELOP.",
    text: "Using cutting-edge frameworks, we build robust, scalable architectures with pixel-perfect precision."
  },
  {
    num: "04",
    title: "DEPLOY.",
    text: "Rigorous testing and seamless deployment ensure your product launches flawlessly and performs at scale."
  }
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Framer motion scroll progress tracker
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Pure Framer Motion reactive hook for silky smooth stage updates
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.25) {
      setActiveIndex(0);
    } else if (latest < 0.5) {
      setActiveIndex(1);
    } else if (latest < 0.75) {
      setActiveIndex(2);
    } else {
      setActiveIndex(3);
    }
  });

  // Smooth scroll to a target stage when clicking pill indicators or text
  const scrollToStage = (index: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const totalScrollable = rect.height - window.innerHeight;
    if (totalScrollable <= 0) return;
    const targetScroll = scrollTop + rect.top + (index / 3) * totalScrollable;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  // Helper styling for kinetic outline/solid typography
  const getTextStyle = (index: number) => {
    const isActive = activeIndex === index;
    return {
      color: isActive ? '#FF4D15' : 'transparent',
      WebkitTextStroke: isActive ? '0px transparent' : '1px rgba(255, 77, 21, 0.28)',
      transition: 'color 0.3s cubic-bezier(0.16, 1, 0.3, 1), -webkit-text-stroke 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
    };
  };

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative bg-white w-full h-[300vh] lg:h-[400vh] selection:bg-[#FF4D15] selection:text-white"
    >
      {/* Sticky Viewport Container - Pins smoothly for the full scroll duration */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden z-10 px-6 sm:px-12 lg:px-20 xl:px-28">
        <div className="max-w-[1320px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left Column: Clean Narrative Copy Aligned Left */}
          <div className="lg:col-span-4 flex flex-col justify-center items-start z-20">
            <div className="min-h-[96px] sm:min-h-[120px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-base sm:text-lg lg:text-[19px] text-slate-900 font-normal leading-relaxed max-w-xs sm:max-w-sm text-left">
                    {STEPS[activeIndex].text}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Giant Right-Aligned Kinetic Typography Stack */}
          <div className="lg:col-span-8 flex flex-col items-end justify-center select-none w-full">
            <div className="flex flex-col items-end tracking-tight leading-[0.94] uppercase font-black font-sans text-right w-full">

              {/* 1. DISCOVER. */}
              <div
                onClick={() => scrollToStage(0)}
                className="cursor-pointer py-0.5 sm:py-1 text-5xl sm:text-7xl md:text-8xl lg:text-[96px] xl:text-[116px] 2xl:text-[128px] text-right"
                style={getTextStyle(0)}
              >
                DISCOVER.
              </div>

              {/* 2. DESIGN. */}
              <div
                onClick={() => scrollToStage(1)}
                className="cursor-pointer py-0.5 sm:py-1 text-5xl sm:text-7xl md:text-8xl lg:text-[96px] xl:text-[116px] 2xl:text-[128px] text-right"
                style={getTextStyle(1)}
              >
                DESIGN.
              </div>

              {/* 3. DEVELOP. */}
              <div
                onClick={() => scrollToStage(2)}
                className="cursor-pointer py-0.5 sm:py-1 text-5xl sm:text-7xl md:text-8xl lg:text-[96px] xl:text-[116px] 2xl:text-[128px] text-right"
                style={getTextStyle(2)}
              >
                DEVELOP.
              </div>

              {/* 4. DEPLOY. */}
              <div
                onClick={() => scrollToStage(3)}
                className="cursor-pointer py-0.5 sm:py-1 text-5xl sm:text-7xl md:text-8xl lg:text-[96px] xl:text-[116px] 2xl:text-[128px] text-right"
                style={getTextStyle(3)}
              >
                DEPLOY.
              </div>

            </div>
          </div>

        </div>

        {/* Bottom-Center Vertical Fading Orange Accent Line */}
        <div className="w-full flex justify-center mt-10 sm:mt-14">
          <motion.div
            animate={{
              opacity: activeIndex === 3 ? 1 : 0.3,
              height: activeIndex === 3 ? 56 : 36
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-1 bg-gradient-to-b from-[#FF4D15] to-transparent rounded-full"
          />
        </div>
      </div>
    </section>
  );
}
