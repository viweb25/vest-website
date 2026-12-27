'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronRight, MonitorPlay, Sparkles, UploadCloud } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

const TECH_LABELS = [
  { text: 'LABVIEW',        x: '8%',  y: '22%', delay: 0.3 },
  { text: 'DAQ SYSTEMS',    x: '75%', y: '12%', delay: 0.7 },
  { text: 'PLC AUTOMATION', x: '5%',  y: '68%', delay: 1.1 },
  { text: 'AI INFERENCE',   x: '80%', y: '72%', delay: 1.5 },
  { text: 'SCADA',          x: '38%', y: '90%', delay: 1.9 },
];

export default function SystemsHero() {
  const { t } = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const headingY  = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentO  = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const canvasY   = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <section
      ref={ref}
      className="relative w-full min-h-[480px] sm:min-h-[540px] lg:min-h-[100dvh] flex items-center overflow-hidden bg-white"
    >
      {/* Subtle radial backdrop glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 74% 52%, rgba(231, 101, 26, 0.08) 0%, rgba(11, 35, 64, 0.03) 40%, rgba(255, 255, 255, 0) 70%)',
        }}
      />

      {/* Blueprint grid overlay */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(14,124,134,0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14,124,134,0.045) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />
      {/* Coordinate corner marks */}
      {[['top-10 left-10', '0,0'], ['top-10 right-10', '1,0'], ['bottom-10 left-10', '0,1'], ['bottom-10 right-10', '1,1']].map(([pos, coord]) => (
        <div key={coord} className={`absolute ${pos} pointer-events-none`}>
          <span className="text-[9px] font-mono text-[#E7651A]/30 tracking-widest">
            [{coord}]
          </span>
        </div>
      ))}

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 xl:px-16 pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 xl:gap-16">
          {/* ── Left: text content ─────────────────────────────── */}
          <motion.div style={{ y: headingY, opacity: contentO }} className="lg:col-span-6 flex flex-col items-start gap-6 md:gap-7 text-left">

          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 -mb-2">
            <Link href="/" className="hover:text-[#E7651A] transition-colors">
              {t('common.home')}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-[#0B2340]">{t('common.systems')}</span>
          </nav>

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E7651A]/25 bg-[#e6f4f5] w-fit"
          >
            <Sparkles size={14} className="text-[#E7651A]" />
            <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#0B2340]">
              {t('systems.hero.eyebrow')}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="font-black text-black leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2.4rem, 5.5vw, 5rem)' }}
          >
            {t('systems.hero.titleLine1')} <br />{' '}
            {t('systems.hero.titleLine2')} <br />{' '}
            {t('systems.hero.titleLine3')}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
            className="font-bold leading-relaxed max-w-[60ch] text-[#536578]"
            style={{ fontSize: 'clamp(0.95rem, 1.1vw, 1.1rem)' }}
          >
            {t('systems.hero.description')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/contact?topic=LabVIEW%20Development"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-transparent hover:bg-transparent border-1.5 border-[#0B2340] hover:border-[#E7651A] text-[#0B2340] hover:text-[#E7651A] text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] rounded-none transition-all active:scale-95 group shadow-none"
            >
              <UploadCloud size={17} className="text-[#0B2340] group-hover:text-[#E7651A] transition-colors" />
              <span>{t('common.requestQuote')}</span>
            </Link>
            <Link
              href="/book?service=LabVIEW%20Development"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-transparent hover:bg-transparent border-1.5 border-[#0B2340] hover:border-[#E7651A] text-[#0B2340] hover:text-[#E7651A] text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] rounded-none transition-all active:scale-95 group shadow-none"
            >
              <MonitorPlay size={17} className="text-[#0B2340] group-hover:text-[#E7651A] transition-colors" />
              <span>BOOK A DEMO</span>
              <ArrowUpRight size={17} className="text-[#0B2340] group-hover:text-[#E7651A] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>


        </motion.div>

          {/* ── Right: Collaborative Robotic Arm Showcase Image ── */}
          <motion.div
            initial={{ opacity: 0, x: 28, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: canvasY }}
            className="lg:col-span-6 w-full"
          >
            <div className="relative w-full aspect-[3/2] rounded-3xl overflow-hidden border border-[#0B2340]/10 bg-slate-100 shadow-[0_24px_60px_-18px_rgba(11,35,64,0.16)]">
              <Image
                src="/images/systems/hero-robot-cell.jpg"
                alt="ABB CRB15000 collaborative robotic arm and automated industrial test cell"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
