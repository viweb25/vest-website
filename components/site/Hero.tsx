'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import NewYearGarland from '@/components/site/NewYearGarland';
import NewYearDecor from '@/components/site/NewYearDecor';

const HERO_VIDEOS = [
  {
    id: 'innovations-film',
    tag: '01 VEST Innovations',
    title: 'VEST Innovations — Engineering What\'s Next',
    src: 'https://res.cloudinary.com/ymk97lcd/video/upload/v1798526074/VEST_Innovations_film.mp4',
    poster: '/Industrial Technology Automation Ecosystem.png',
  },
  {
    id: 'rf-cable-bench',
    tag: '02 RF & Cable Bench',
    title: 'VEST RF & Cable Test Bench',
    src: 'https://res.cloudinary.com/ymk97lcd/video/upload/v1798526112/VEST_RF_cable_test_bench_film.mp4',
    poster: '/shielded-rf-test-chamber-ate.jpg',
  },
  {
    id: 'automation-suite',
    tag: '03 Automation Suite',
    title: 'LabVIEW Test & Data Acquisition',
    src: 'https://res.cloudinary.com/ymk97lcd/video/upload/v1798552050/Digital_Twin_Test_Bench.mp4',
    poster: '/CompactDAQ and LabVIEW Monitoring Setup.png',
  },
];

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
  const monitorVideoRef = useRef<HTMLVideoElement>(null);
  const previewVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const [activeProductIdx, setActiveProductIdx] = useState(0);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [isDeckHovered, setIsDeckHovered] = useState(false);
  const [isMonitorOpen, setIsMonitorOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  const activeVideo = HERO_VIDEOS[activeVideoIdx];

  const featuredProducts = FEATURED_PRODUCTS.map((p) => ({
    ...p,
    title: t(`hero.featured.${p.id}.title`, { defaultValue: p.title }),
    category: t(`hero.featured.${p.id}.category`, { defaultValue: p.category }),
    description: t(`hero.featured.${p.id}.description`, { defaultValue: p.description }),
  }));

  useEffect(() => {
    if (isMonitorOpen || isDeckHovered) return;
    const id = setInterval(() => {
      setActiveVideoIdx((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, 4200);
    return () => clearInterval(id);
  }, [isMonitorOpen, isDeckHovered]);

  useEffect(() => {
    previewVideoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === activeVideoIdx) {
        v.muted = true;
        v.play().catch(() => { });
      } else {
        v.pause();
      }
    });
  }, [activeVideoIdx]);

  useEffect(() => {
    if (!isMonitorOpen) return;
    const vid = monitorVideoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    vid.muted = false;
    vid.play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        vid.muted = true;
        vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      });
  }, [isMonitorOpen, activeVideoIdx]);

  useEffect(() => {
    previewVideoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === activeVideoIdx) {
        v.muted = true;
        v.play().catch(() => { });
      } else {
        v.pause();
      }
    });
  }, [activeVideoIdx]);

  useEffect(() => {
    if (!isMonitorOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMonitorOpen]);

  const togglePlay = () => {
    const vid = monitorVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => { });
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const openMonitor = (idx = activeVideoIdx) => {
    setActiveVideoIdx(idx);
    setIsMonitorOpen(true);
  };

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
    <section id="home" className="relative w-full bg-white text-slate-900 overflow-hidden">
      {/* ================= HERO BANNER (Pure White Background + Full-Size Editorial Layout + NY Decor) ================= */}
      <div className="relative w-full bg-white overflow-hidden pt-24 sm:pt-28 lg:pt-[132px]">
        <NewYearGarland />
        <NewYearDecor contained />
        {/* Interactive Foreground Stage */}
        <div className="relative z-10 max-w-[1620px] mx-auto px-5 sm:px-8 lg:px-10 pt-3 pb-0 sm:pt-4 sm:pb-0 lg:pt-4 lg:pb-0">
          <div className="w-full">
            {/* TOP ROW: Wide Bold Display Heading */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-2 lg:mb-2"
            >
              <h1 className="text-[clamp(2.5rem,7.2vw,5.75rem)] font-black tracking-[-0.04em] leading-[0.94] text-[#0B2340] uppercase">
                <span className="text-[#E7651A]">V</span>EST INNOVATIONS
              </h1>
            </motion.div>

            {/* SECOND ROW: Sub-heading + Summary + Deck Switcher Left | Animated 3-Card Video Deck Right */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-8">
              {/* LEFT COLUMN: Subhead + Summary + Square Arrow Video Switcher */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
                className="lg:col-span-4 flex flex-col items-start text-left max-w-md lg:self-center"
              >
                <p className="text-[clamp(1.4rem,3vw,2.45rem)] font-black tracking-[-0.03em] leading-[1.05] text-[#0B2340] uppercase">
                  Engineering What&apos;s Next.
                </p>

                <p className="text-sm sm:text-[15px] text-[#536578] leading-relaxed mt-5">
                  {t('hero.descriptionPrefix')} {t('hero.description')}
                </p>

                <p className="text-sm sm:text-[15px] text-[#536578] leading-relaxed mt-3.5">
                  From NI CompactDAQ, CompactRIO, and PXI automated test benches to PLC control panels, AI defect screening, and custom cloud software, our engineers build turnkey hardware and software built for continuous global manufacturing.
                </p>

                {/* Square Arrow-Only Video Switcher Control */}
                <div className="mt-7 inline-flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveVideoIdx((prev) => (prev - 1 + HERO_VIDEOS.length) % HERO_VIDEOS.length)
                    }
                    aria-label="Previous video"
                    className="w-10 h-10 rounded-lg bg-white border border-slate-200 text-[#0B2340] hover:bg-[#E7651A] hover:border-[#E7651A] hover:text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveVideoIdx((prev) => (prev + 1) % HERO_VIDEOS.length)
                    }
                    aria-label="Next video"
                    className="w-10 h-10 rounded-lg bg-[#0B2340] text-white hover:bg-[#E7651A] shadow-sm flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>

              {/* RIGHT COLUMN: Animated 3-Card Symmetric Fan Deck (Taller & Wider) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, x: 24 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
                className="lg:col-span-8 relative z-20 flex flex-col items-center lg:items-end mt-1 lg:-mt-2 pb-4 sm:pb-5 lg:pb-5"
              >
                <div
                  onMouseEnter={() => setIsDeckHovered(true)}
                  onMouseLeave={() => setIsDeckHovered(false)}
                  className="relative w-full max-w-none pl-4 pr-4 sm:pl-8 sm:pr-6 lg:pl-8 lg:pr-6 pt-0 pb-2"
                  style={{ perspective: '1200px' }}
                >
                  <div
                    className="relative w-full aspect-video"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {HERO_VIDEOS.map((vid, idx) => {
                      const offset = (idx - activeVideoIdx + HERO_VIDEOS.length) % HERO_VIDEOS.length;
                      const isFront = offset === 0;
                      const isRight = offset === 1;

                      const xPct = isFront ? '0%' : isRight ? '12%' : '-12%';
                      const yPx = isFront ? 0 : 10;
                      const scale = isFront ? 1 : 0.88;
                      const rotateDeg = isFront ? 0 : isRight ? 3.5 : -3.5;
                      const zIndex = isFront ? 30 : isRight ? 20 : 15;

                      return (
                        <motion.div
                          key={vid.id}
                          animate={{
                            x: xPct,
                            y: yPx,
                            scale,
                            rotate: rotateDeg,
                            opacity: isFront ? 1 : 0.92,
                          }}
                          transition={{
                            type: 'spring',
                            stiffness: 185,
                            damping: 22,
                            mass: 0.9,
                          }}
                          style={{
                            zIndex,
                            transformOrigin: 'center center',
                          }}
                          onClick={() => {
                            if (isFront) {
                              openMonitor(idx);
                            } else {
                              setActiveVideoIdx(idx);
                            }
                          }}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              if (isFront) openMonitor(idx);
                              else setActiveVideoIdx(idx);
                            }
                          }}
                          aria-label={isFront ? `Play ${vid.title}` : `Focus ${vid.tag}`}
                          className={`absolute inset-0 rounded-[22px] sm:rounded-[26px] overflow-hidden cursor-pointer select-none bg-white transition-shadow duration-300 ${isFront
                              ? 'group shadow-[0_24px_60px_-12px_rgba(0,0,0,0.18)]'
                              : 'shadow-[0_14px_36px_-10px_rgba(0,0,0,0.12)] hover:brightness-105'
                            }`}
                        >
                          <video
                            ref={(el) => {
                              previewVideoRefs.current[idx] = el;
                            }}
                            src={vid.src}
                            poster={vid.poster}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="auto"
                            className={`w-full h-full object-contain object-center bg-black transition-opacity duration-500 ${isFront ? '' : 'brightness-90'
                              }`}
                          />

                          <div
                            className={`absolute inset-0 pointer-events-none transition-colors ${isFront
                                ? 'bg-gradient-to-t from-[#060918]/20 via-transparent to-black/5 group-hover:bg-transparent'
                                : 'bg-[#060918]/15'
                              }`}
                          />

                          {/* Expand Pill Only on Front Card */}
                          {isFront && (
                            <div className="hidden sm:flex items-center gap-1.5 absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-white/90 text-[#0B2340] text-xs font-bold shadow-sm backdrop-blur-sm">
                              <Maximize2 size={12} />
                              <span>Click to expand</span>
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= CENTERED VIDEO POPUP MODAL (Stays Locked In Viewport) ================= */}
      <AnimatePresence>
        {isMonitorOpen && (
          <motion.div
            key="video-popup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  togglePlay();
                }
              }}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className="relative w-full max-w-[1180px] max-h-[88vh] aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl cursor-pointer select-none"
            >
              <video
                ref={monitorVideoRef}
                key={activeVideo.src}
                src={activeVideo.src}
                autoPlay
                loop
                playsInline
                preload="auto"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full h-full object-contain object-center"
              />

              {/* Single Close Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMonitorOpen(false);
                }}
                aria-label="Close expanded video"
                className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 w-10 h-10 rounded-full bg-white/95 hover:bg-[#E7651A] text-[#0B2340] hover:text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} strokeWidth={2.5} />
              </button>

              {!isPlaying && (
                <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/95 text-[#0B2340] shadow-xl flex items-center justify-center">
                    <Play size={24} className="ml-1 fill-current" />
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= 3 FEATURED PRODUCTS SHOWCASE (CompactDAQ, CompactRIO, PXI) ================= */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-3 pb-12 sm:pt-4 sm:pb-14 lg:pt-5 lg:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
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
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9.5] bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-[0_4px_20px_-4px_rgba(11,35,64,0.06)] group-hover:border-slate-300 group-hover:shadow-[0_16px_36px_-6px_rgba(11,35,64,0.14)] group-hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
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

                  <div className="absolute inset-0 bg-white/80 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 sm:p-6 flex flex-col justify-between z-20">
                    <p className="relative z-10 text-black text-xs sm:text-[13px] md:text-[13.5px] leading-relaxed font-medium">
                      {prod.description}
                    </p>
                    <div className="relative z-10 flex justify-end items-center mt-2">
                      <span className="text-[#E7651A] font-bold text-xs sm:text-sm inline-flex items-center gap-1 transition-colors">
                        {t('common.readMore')} <span className="text-base">&raquo;</span>
                      </span>
                    </div>
                  </div>
                </div>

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

          <div className="flex md:hidden items-center justify-center gap-2 mt-6">
            {FEATURED_PRODUCTS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToProduct(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${activeProductIdx === idx ? 'w-10 bg-[#E7651A]' : 'w-7 bg-slate-300 hover:bg-slate-400'
                  }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
