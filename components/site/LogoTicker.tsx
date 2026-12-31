'use client';

import React from 'react';
import { motion } from 'framer-motion';
import UniqueLaurelBranch from '@/components/site/UniqueLaurelBranch';

const clientLogoFiles = [
  { name: 'Alstom', file: 'ALSTOM Logo with Red Circular Emblem.png' },
  { name: 'Apollo Tyres', file: 'Apollo Tyres Purple Logo.png' },
  { name: 'ZF', file: 'Bold Blue ZF Circular Logo.png' },
  { name: 'Sona Comstar', file: 'Bold Geometric SONA COMSTAR Logo.png' },
  { name: 'Caparo', file: 'CAPARO Retro Capsule Logo.png' },
  { name: 'Delphi-TVS Technologies', file: 'Delphi-TVS Technologies Lion Logo.png' },
  { name: 'UCAL', file: 'Green Circular Arrows with UCAL Logo.png' },
  { name: 'IG Defence', file: 'IG Defence_ Precision in Flight.png' },
  { name: 'Lucas TVS', file: 'Lucas TVS Driven Lion Logo.png' },
  { name: 'L&T', file: 'Minimalist Blue LT Circular Logo.png' },
  { name: 'Napcen', file: 'Napcen Green Emblem Logo.png' },
  { name: 'OPmobility', file: 'OPmobility Blue Wordmark.png' },
  { name: 'Poclain Hydraulics', file: 'Poclain Hydraulics Blue Logo.png' },
  { name: 'Rane', file: 'Rane Blue and Gray Logo.png' },
  { name: 'RICO Auto Industries', file: 'RICO Auto Industries Logo.png' },
  { name: 'Royal Enfield', file: 'Royal Enfield Red Wordmark.png' },
  { name: 'Sanmar', file: 'Sanmar Blue Triangle Logo.png' },
  { name: 'Solar', file: 'Solar S® Ribbon Logo.png' },
  { name: 'TSF Brakes India', file: 'TSF Brakes India Logo.png' },
  { name: 'VVDN Technologies', file: 'VVDN Technologies Blue Ribbon Logo.png' },
  { name: 'Wheels India Limited', file: 'Wheels India Limited Blue Logo.png' },
  { name: 'ZF India', file: 'ZF India Blue Wordmark.png' },
];

const logos = clientLogoFiles.map(({ name, file }) => ({
  name,
  icon: (
    <img
      src={encodeURI(`/client logos/${file}`)}
      alt={`${name} — VEST Innovations Client`}
      loading="lazy"
      className="h-10 sm:h-12 md:h-14 w-auto object-contain max-w-[140px] sm:max-w-[180px] mix-blend-multiply"
    />
  ),
}));

const firstRowLogos = logos.slice(0, Math.ceil(logos.length / 2));
const secondRowLogos = logos.slice(Math.ceil(logos.length / 2));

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
      <div className="relative w-full group py-2 overflow-hidden">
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
                className="flex items-center justify-center opacity-95 hover:opacity-100 transition-opacity duration-300"
              >
                {logo.icon}
              </div>
            ))}
          </div>
        ) : (
          /* Clipped inner track so no logos or faded edges ever show outside the laurel leaves */
          <div className="relative flex flex-col gap-5 sm:gap-8 overflow-hidden mx-3 sm:mx-16 md:mx-28 lg:mx-36">
            {/* Soft white fades inside the laurel edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-12 md:w-16 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-12 md:w-16 bg-gradient-to-l from-white to-transparent z-10" />

            {/* First Row (Left to Right) */}
            <motion.div
              className="flex flex-nowrap items-center gap-10 sm:gap-16 md:gap-24 pl-8 sm:pl-16 md:pl-24 w-max"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                ease: 'linear',
                duration: 42,
                repeat: Infinity,
              }}
            >
              {[...firstRowLogos, ...firstRowLogos].map((logo, idx) => (
                <div
                  key={`row1-${idx}`}
                  className="flex flex-col md:flex-row items-center gap-3 opacity-95 hover:opacity-100 hover:scale-105 transition-all duration-300 shrink-0"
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
                duration: 46,
                repeat: Infinity,
              }}
            >
              {[...secondRowLogos, ...secondRowLogos].map((logo, idx) => (
                <div
                  key={`row2-${idx}`}
                  className="flex flex-col md:flex-row items-center gap-3 opacity-95 hover:opacity-100 hover:scale-105 transition-all duration-300 shrink-0"
                >
                  {logo.icon}
                </div>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
