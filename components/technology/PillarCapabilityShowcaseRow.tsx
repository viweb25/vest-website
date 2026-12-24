'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

export interface ShowcaseCapabilityItem {
  name: string;
}

interface PillarCapabilityShowcaseRowProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: ShowcaseCapabilityItem[];
  separator?: ',' | '·';
  ctaLabel?: string;
  ctaHref: string;
  visualSide: 'left' | 'right';
  imageSrc: string;
  imageAlt: string;
  imageFrameBg?: string;
  imageEnterFrom?: 'top' | 'left' | 'right';
}

/**
 * Editorial asymmetric overlapping magazine layout:
 * Tall sharp-cornered image framed by a bold VEST orange vertical accent bar,
 * with a clean white content block overlapping the inner lower corner.
 */
export default function PillarCapabilityShowcaseRow({
  id,
  eyebrow,
  title,
  description,
  items,
  separator = ',',
  ctaLabel = 'Discover More',
  ctaHref,
  visualSide,
  imageSrc,
  imageAlt,
  imageFrameBg = 'bg-[#EFF5FC]',
  imageEnterFrom = 'top',
}: PillarCapabilityShowcaseRowProps) {
  const prefersReducedMotion = useReducedMotion();
  const isImageLeft = visualSide === 'left';
  const imageInitialOffset =
    imageEnterFrom === 'left'
      ? { opacity: 0, x: -140 }
      : imageEnterFrom === 'right'
        ? { opacity: 0, x: 140 }
        : { opacity: 0, y: -140 };

  return (
    <div id={id} className="scroll-mt-24 w-full bg-white py-14 md:py-20 overflow-x-clip">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-start">
          {/* Sharp-Cornered Image Column + Tall Vertical Orange Accent Bar */}
          <div
            className={`lg:col-span-6 relative z-10 ${
              isImageLeft ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            {/* Vertical VEST Orange Accent Rectangle sliding in from the LEFT */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className={`hidden sm:block absolute ${
                isImageLeft
                  ? '-left-4 xl:-left-5 -bottom-6 xl:-bottom-8'
                  : '-right-4 xl:-right-5 -top-6 xl:-top-8'
              } w-24 sm:w-28 h-[82%] bg-[#E7651A] z-0`}
            />

            {/* Main Crisp Sharp-Edged Image */}
            <motion.div
              initial={prefersReducedMotion ? false : imageInitialOffset}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className={`relative z-10 w-full aspect-[4/4.1] ${imageFrameBg} shadow-[0_22px_50px_rgba(11,35,64,0.1)] overflow-hidden`}
            >
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                quality={95}
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* Overlapping Crisp White Content Block sliding in from the RIGHT */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`lg:col-span-6 relative z-20 bg-white p-7 sm:p-10 lg:p-12 ${
              isImageLeft
                ? 'lg:order-2 lg:-ml-7 xl:-ml-9 lg:mt-20'
                : 'lg:order-1 lg:-mr-7 xl:-mr-9 lg:mt-24'
            }`}
          >
            <div className="space-y-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#E7651A]">
                {eyebrow}
              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.45rem] font-extrabold tracking-tight text-[#0B2340] leading-[1.12]">
                {title}
              </h2>

              <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-[1.72]">
                {description}
              </p>

              {/* Bold Inline Capability List */}
              <p className="text-[13px] font-bold text-[#0B2340] leading-[1.8]">
                {items.map((item, idx) => {
                  const isLast = idx === items.length - 1;
                  return (
                    <React.Fragment key={item.name}>
                      <Link
                        href={`/contact?topic=${encodeURIComponent(item.name)}`}
                        className="hover:text-[#E7651A] transition-colors"
                      >
                        {item.name}
                      </Link>
                      {!isLast && (
                        <span className="text-slate-400 font-semibold">
                          {separator === '·' ? ' · ' : ', '}
                        </span>
                      )}
                      {isLast && separator === ',' && '.'}
                    </React.Fragment>
                  );
                })}
              </p>

              <div className="pt-2">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center justify-center bg-[#E7651A] hover:bg-[#cf5612] text-white text-xs font-bold uppercase tracking-wider px-7 py-3 shadow-[0_10px_24px_rgba(231,101,26,0.22)] transition-all hover:-translate-y-0.5"
                >
                  {ctaLabel}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
