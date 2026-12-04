'use client';

import React from 'react';
import { motion } from 'framer-motion';
import UniqueLaurelBranch from '@/components/site/UniqueLaurelBranch';

const logos = [
  { name: 'Logo 1', icon: <img src="/1.png" alt="VEST Innovations Client Partner 1" loading="lazy" className="h-9 sm:h-12 md:h-16 w-auto object-contain max-w-[100px] sm:max-w-none" /> },
  { name: 'Logo 2', icon: <img src="/2.png" alt="VEST Innovations Client Partner 2" loading="lazy" className="h-9 sm:h-12 md:h-16 w-auto object-contain max-w-[100px] sm:max-w-none" /> },
  { name: 'Logo 3', icon: <img src="/3.webp" alt="VEST Innovations Client Partner 3" loading="lazy" className="h-9 sm:h-12 md:h-16 w-auto object-contain max-w-[100px] sm:max-w-none" /> },
  { name: 'Logo 4', icon: <img src="/4.png" alt="VEST Innovations Client Partner 4" loading="lazy" className="h-9 sm:h-12 md:h-16 w-auto object-contain max-w-[100px] sm:max-w-none" /> },
  { name: 'Logo 5', icon: <img src="/5.png" alt="VEST Innovations Client Partner 5" loading="lazy" className="h-9 sm:h-12 md:h-16 w-auto object-contain max-w-[100px] sm:max-w-none" /> },
  { name: 'Napcen', icon: <img src="/Napcen-logo.webp" alt="Napcen — VEST Innovations Industrial Client" loading="lazy" className="h-9 sm:h-12 md:h-16 w-auto object-contain max-w-[100px] sm:max-w-none" /> },
];

export default function LogoTicker() {
  return (
    <section className="bg-white py-10 sm:py-16 md:py-20 overflow-hidden relative border-b border-slate-100">
      {/* Title Label with Subtle Orange Dots */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-6 sm:mb-10">
        <div className="inline-flex items-center gap-2.5">
          <p className="text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.25em] text-[#536578]">
            TRUSTED BY INDUSTRY LEADERS &amp; GLOBAL ENTERPRISES
          </p>
        </div>
      </div>

      {/* Marquee Wrapper Framed by Unique Laurel Branches */}
      <div className="relative flex flex-col gap-5 sm:gap-8 overflow-hidden w-full group py-2">
        {/* Left/Right Smooth Fades Behind Laurel */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-36 md:w-60 lg:w-72 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-36 md:w-60 lg:w-72 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

        {/* Left Laurel Branch Emblem (Hidden on mobile, visible on tablet & desktop) */}
        <div className="hidden sm:block absolute sm:left-4 md:left-10 lg:left-16 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <UniqueLaurelBranch side="left" height={200} className="sm:scale-80 md:scale-100 lg:scale-105 origin-left sm:opacity-100" />
        </div>

        {/* Right Laurel Branch Emblem (Hidden on mobile, visible on tablet & desktop) */}
        <div className="hidden sm:block absolute sm:right-4 md:right-10 lg:right-16 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <UniqueLaurelBranch side="right" height={200} className="sm:scale-80 md:scale-100 lg:scale-105 origin-right sm:opacity-100" />
        </div>

        {logos.length <= 2 ? (
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-10 sm:gap-16 px-6 py-4">
            {logos.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center justify-center opacity-85 hover:opacity-100 transition-opacity duration-300"
              >
                {logo.icon}
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* First Row (Left to Right) */}
            <motion.div
              className="flex flex-nowrap items-center gap-10 sm:gap-16 md:gap-24 pl-8 sm:pl-16 md:pl-24 w-max"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                ease: 'linear',
                duration: 30,
                repeat: Infinity,
              }}
            >
              {[...logos, ...logos].map((logo, idx) => (
                <div
                  key={`row1-${idx}`}
                  className="flex flex-col md:flex-row items-center gap-3 text-slate-400 opacity-60 hover:opacity-100 hover:text-black transition-all duration-300 shrink-0 grayscale hover:grayscale-0"
                >
                  {logo.icon}
                </div>
              ))}
            </motion.div>

            {/* Second Row (Right to Left) */}
            <motion.div
              className="flex flex-nowrap items-center gap-10 sm:gap-16 md:gap-24 pl-8 sm:pl-16 md:pl-24 w-max"
              animate={{ x: ['-50%', '0%'] }}
              transition={{
                ease: 'linear',
                duration: 32,
                repeat: Infinity,
              }}
            >
              {[...[...logos].reverse(), ...[...logos].reverse()].map((logo, idx) => (
                <div
                  key={`row2-${idx}`}
                  className="flex flex-col md:flex-row items-center gap-3 text-slate-400 opacity-60 hover:opacity-100 hover:text-black transition-all duration-300 shrink-0 grayscale hover:grayscale-0"
                >
                  {logo.icon}
                </div>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
