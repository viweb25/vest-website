'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const FEATURED_PRODUCTS = [
  {
    id: 'compactdaq',
    title: 'CompactDAQ',
    category: 'Modular Data Acquisition',
    image: '/CompactDAQ and LabVIEW Monitoring Setup.png',
    description:
      'CompactDAQ systems collect and deliver data validation to meet test requirements at any distance, in any environment. Portable, modular solutions that synchronize measurements across networks to digitize data closer to sensors.',
    href: '/products/compactdaq',
  },
  {
    id: 'compactrio',
    title: 'CompactRIO',
    category: 'Distributed Measurement and Control',
    image: '/CompactRIO with LabVIEW Real-Time Control.png',
    description:
      'CompactRIO systems combine high-performance real-time processing, FPGA hardware logic, and conditioned I/O modules, making them ideal for Industrial IoT, autonomous field data logging, and closed-loop control.',
    href: '/products/compactrio',
  },
  {
    id: 'pxi',
    title: 'PXI',
    category: 'High-Performance Test',
    image: '/PXI Test System LabVIEW Dashboard.png',
    description:
      'PXI is an open, modular test and measurement platform combining multi-channel instrumentation and sub-nanosecond synchronization to build high-throughput automated validation and production test systems.',
    href: '/products/pxi',
  },
];

export default function Hero() {
  const { t } = useTranslation();
  const productSliderRef = useRef<HTMLDivElement>(null);
  const [activeProductIdx, setActiveProductIdx] = useState(0);

  const featuredProducts = FEATURED_PRODUCTS.map((p) => ({
    ...p,
    title: t(`hero.featured.${p.id}.title`, { defaultValue: p.title }),
    category: t(`hero.featured.${p.id}.category`, { defaultValue: p.category }),
    description: t(`hero.featured.${p.id}.description`, { defaultValue: p.description }),
  }));

  const handleProductScroll = () => {
    const el = productSliderRef.current;
    if (!el) return;
    const card = el.querySelector(':scope > a') as HTMLElement | null;
    const cardWidth = card ? card.offsetWidth + 20 : 300;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveProductIdx(Math.min(Math.max(idx, 0), FEATURED_PRODUCTS.length - 1));
  };

  const scrollToProduct = (idx: number) => {
    const el = productSliderRef.current;
    if (!el) return;
    const card = el.querySelector(':scope > a') as HTMLElement | null;
    const cardWidth = card ? card.offsetWidth + 20 : 300;
    el.scrollTo({ left: idx * cardWidth, behavior: 'smooth' });
    setActiveProductIdx(idx);
  };
  return (
    <section
      id="home"
      className="relative w-full bg-white text-slate-900 overflow-hidden pt-[196px] sm:pt-[220px] lg:pt-44 xl:pt-48 pb-8 lg:pb-10 min-h-[85svh] lg:min-h-[100dvh] flex items-center"
    >
      {/* Background Soft Glow & Curved Technological Waves (Matching Reference Image) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-0">
        {/* Soft Radial Ambient Glow behind the isometric ecosystem */}
        <div className="absolute top-[45%] right-[5%] -translate-y-1/2 w-[700px] lg:w-[900px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(231,101,26,0.08)_0%,rgba(11,35,64,0.03)_40%,rgba(255,255,255,0)_70%)]" />

        {/* Ambient technological concentric wave arcs (Top Right behind robotic hand) */}
        <svg
          className="absolute -top-12 -right-12 w-[800px] h-[800px] opacity-40 text-slate-200"
          viewBox="0 0 800 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="700" cy="150" r="320" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="700" cy="150" r="460" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="700" cy="150" r="620" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="700" cy="150" r="780" stroke="currentColor" strokeWidth="1" strokeDasharray="8 8" />
        </svg>

        {/* Subtle Bottom Grid Floor Shadow */}
        <div
          className="absolute bottom-0 inset-x-0 h-40 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(203, 213, 225, 0.6) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(203, 213, 225, 0.6) 1px, transparent 1px)
            `,
            backgroundSize: '64px 32px',
            transform: 'perspective(480px) rotateX(60deg)',
            transformOrigin: 'bottom center',
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 60%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 60%, black 100%)',
          }}
        />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-[1840px] w-full mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6 xl:gap-8">

          {/* ================= LEFT COLUMN: Headline, Intro & Actions (~45%) ================= */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-5 xl:col-span-5 flex flex-col items-start text-left z-20"
          >
            {/* Bottom-Left Holly & Berries Sprig under BOOK A DEMO */}
            <Image
              src="/images/hero-holly-corner.png"
              alt=""
              width={165}
              height={149}
              aria-hidden="true"
              className="hidden sm:block pointer-events-none select-none absolute -left-8 lg:-left-11 -bottom-16 lg:-bottom-20 w-[135px] lg:w-[162px] h-auto z-0"
            />

            {/* Christmas Tree & Gifts tucked close to the right side of EXPLORE SOLUTIONS */}
            <Image
              src="/images/hero-christmas-tree-gifts.png"
              alt=""
              width={205}
              height={272}
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute right-2 xl:-right-2 -bottom-14 xl:-bottom-16 w-[175px] xl:w-[205px] h-auto z-10"
            />

            {/* Eyebrow Tagline */}
            <div className="relative z-20 inline-flex items-center gap-2.5 mb-5 sm:mb-6">
              <span className="text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#536578]">
                {t('hero.eyebrow')}
              </span>
            </div>

            {/* Main Headline (Exact typography & line breaks from user reference) */}
            <h1 className="relative z-20 text-[clamp(1.9rem,8.5vw,2.75rem)] sm:text-5xl lg:text-[46px] xl:text-[54px] font-black tracking-[-0.03em] text-[#0B2340] leading-[1.08] mb-5 sm:mb-6">
              {t('hero.titleLine1')} <br />
              {t('hero.titleLine2')} <br />
              <span className="text-[#E7651A]">{t('hero.titleAccent')}</span>
            </h1>

            {/* Description Paragraph */}
            <p className="relative z-20 text-[14px] sm:text-[15px] xl:text-[16px] text-[#536578] leading-relaxed font-normal max-w-[480px] mb-8 sm:mb-10">
              <strong className="text-[#0B2340] font-semibold">{t('hero.descriptionPrefix')}</strong> {t('hero.description')}
            </p>

            {/* CTA Buttons + Responsive Mobile/Tablet Christmas Tree */}
            <div className="relative z-20 flex items-end justify-between gap-2 sm:gap-4 w-full max-w-[540px] lg:max-w-none">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 min-w-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 sm:gap-2.5 px-4 min-[380px]:px-6 sm:px-7 py-3 sm:py-3.5 bg-transparent hover:bg-transparent border-1.5 border-[#0B2340] hover:border-[#E7651A] text-[#0B2340] hover:text-[#E7651A] text-[11px] sm:text-sm font-extrabold uppercase tracking-[0.09em] sm:tracking-[0.12em] rounded-none transition-all active:scale-95 group shadow-none"
                >
                  <span>{t('hero.bookDemo')}</span>
                  <ArrowUpRight size={16} className="text-[#0B2340] group-hover:text-[#E7651A] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </Link>

                <Link
                  href="/services/systems"
                  className="inline-flex items-center gap-2 sm:gap-2.5 px-4 min-[380px]:px-6 sm:px-7 py-3 sm:py-3.5 bg-transparent hover:bg-transparent border-1.5 border-[#0B2340] hover:border-[#E7651A] text-[#0B2340] hover:text-[#E7651A] text-[11px] sm:text-sm font-extrabold uppercase tracking-[0.09em] sm:tracking-[0.12em] rounded-none transition-all active:scale-95 group shadow-none"
                >
                  <span>{t('hero.exploreSolutions')}</span>
                  <ArrowUpRight size={16} className="text-[#0B2340] group-hover:text-[#E7651A] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </Link>
              </div>

              <Image
                src="/images/hero-christmas-tree-gifts.png"
                alt=""
                width={205}
                height={272}
                aria-hidden="true"
                className="lg:hidden pointer-events-none select-none shrink-0 w-[98px] min-[375px]:w-[122px] min-[420px]:w-[142px] sm:w-[175px] md:w-[195px] h-auto -mb-2 sm:-mb-4"
              />
            </div>
          </motion.div>

          {/* ================= RIGHT COLUMN: Prominent Isometric IIoT Factory Ecosystem (~55%) ================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:col-span-7 xl:col-span-7 relative flex items-center justify-center lg:justify-end my-4 sm:my-6 lg:my-0 z-10 overflow-visible w-full"
          >
            {/* Glowing Floor Pedestal Reflection under platforms (Shifted right with graphic) */}
            <div className="absolute -bottom-4 sm:-bottom-11 left-1/2 lg:left-[64%] -translate-x-1/2 w-80 sm:w-[460px] lg:w-[580px] h-24 sm:h-28 bg-[#E7651A]/20 rounded-full blur-2xl sm:blur-3xl pointer-events-none" />

            <div className="relative w-full mx-auto lg:mx-0 flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-[520px] sm:max-w-none flex items-center justify-center lg:justify-end">
                <Image
                  src="/Industrial Technology Automation Ecosystem.png"
                  alt="Isometric IIoT Factory Ecosystem - VEST Innovations"
                  width={1536}
                  height={1024}
                  priority
                  className="w-full lg:w-[108%] xl:w-[112%] lg:max-w-none lg:-mr-8 xl:-mr-12 2xl:-mr-14 lg:translate-x-3 xl:translate-x-4 h-auto max-h-[440px] sm:max-h-[560px] lg:max-h-[640px] xl:max-h-[760px] 2xl:max-h-[840px] object-contain lg:object-right select-none pointer-events-none drop-shadow-[0_20px_40px_rgba(11,35,64,0.1)]"
                />
              </div>
            </div>
          </motion.div>

        </div>

        {/* ================= 3 FEATURED PRODUCTS SHOWCASE (Products Page Top 3) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="mt-16 sm:mt-20 lg:mt-24 pt-4"
        >
          {/* Products Container: Horizontal Slide Carousel on Mobile, 3-Col Grid on Desktop */}
          <div
            ref={productSliderRef}
            onScroll={handleProductScroll}
            className="flex md:grid md:grid-cols-3 gap-5 sm:gap-6 md:gap-8 w-full overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 no-scrollbar pb-3 pt-1"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {featuredProducts.map((prod) => (
              <Link
                key={prod.id}
                href={prod.href}
                className="group flex flex-col items-center cursor-pointer select-none w-[82vw] max-w-[340px] md:w-auto shrink-0 snap-center md:snap-align-none"
              >
                {/* White Rounded Card Box with Hover Description Overlay */}
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9.5] bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-[0_4px_20px_-4px_rgba(11,35,64,0.06)] group-hover:border-slate-300 group-hover:shadow-[0_16px_36px_-6px_rgba(11,35,64,0.14)] group-hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
                  {/* Default State: Full Product Image (Contain to show 100% of the image without side cropping) */}
                  <div className="absolute inset-0 flex items-center justify-center p-2.5 sm:p-3">
                    <div className="relative w-full h-full">
                      <Image
                        src={prod.image}
                        alt={prod.title}
                        fill
                        sizes="(max-width: 768px) 85vw, 33vw"
                        className="object-contain object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Hover Overlay: Light Frosted Card with Black Text over Full Product Image */}
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 sm:p-6 flex flex-col justify-between z-20">
                    {/* Black Description Text */}
                    <p className="relative z-10 text-black text-xs sm:text-[13px] md:text-[13.5px] leading-relaxed font-medium">
                      {prod.description}
                    </p>

                    {/* Read More Button with » icon */}
                    <div className="relative z-10 flex justify-end items-center mt-2">
                      <span className="text-[#E7651A] font-bold text-xs sm:text-sm inline-flex items-center gap-1 transition-colors">
                        {t('common.readMore')} <span className="text-base">&raquo;</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Typography Below Card */}
                <div className="mt-4 sm:mt-5 text-center">
                  <h3 className="text-base sm:text-lg font-bold text-[#0B2340] group-hover:text-[#E7651A] transition-colors leading-snug">
                    {prod.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#E7651A] font-semibold mt-1">
                    {prod.category}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Slider Pagination Bars (Mobile Only - Hidden on Desktop) */}
          <div className="flex md:hidden items-center justify-center gap-2 mt-6">
            {FEATURED_PRODUCTS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToProduct(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${activeProductIdx === idx
                  ? 'w-10 bg-[#E7651A]'
                  : 'w-7 bg-slate-300 hover:bg-slate-400'
                  }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
