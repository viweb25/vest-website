'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { DEFAULT_LANGUAGE, normalizeLanguageCode } from '@/src/i18n/geoLanguage';
import { translatePhrase } from '@/src/i18n/domTranslator';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { PlcHeroConsole } from '@/components/systems/PlcHeroVisual';
import { ScrollStepPlatformsSection } from '@/components/systems/ScrollStepPlatformsSection';
import PlcArchitectureSection from '@/components/systems/PlcArchitectureSection';
import PlcCapabilitiesBento from '@/components/systems/PlcCapabilitiesBento';
import PlcSatProcessSection from '@/components/systems/PlcSatProcessSection';
import { useLenis } from '@/hooks/use-lenis';
import { ArrowUpRight, ChevronRight } from 'lucide-react';

const FAQS = [
  {
    q: 'Which PLC brands do your engineers program?',
    a: 'We engineer projects across Siemens (TIA Portal S7-1200/1500), Allen-Bradley / Rockwell (Studio 5000 ControlLogix/CompactLogix), Schneider Electric (Modicon M340/M580), Omron (Sysmac NJ/NX), and Mitsubishi Electric (MELSEC iQ-R/iQ-F).',
  },
  {
    q: 'Can you connect our factory PLC directly with LabVIEW or NI TestStand?',
    a: 'Yes. This is one of our core specialties—linking PLC machine control (fixture clamping, conveyors, pneumatics, safety interlocks) with LabVIEW/TestStand automated measurements over OPC UA, Modbus TCP, PROFINET, or EtherNet/IP.',
  },
  {
    q: 'Do you upgrade old legacy PLCs without rewriting everything from scratch?',
    a: 'Yes. We audit legacy Siemens S7-300/400, Allen-Bradley SLC-500/PLC-5, or older FX rigs, map every existing rung and wire tag, and migrate cleanly onto modern hardware during planned maintenance windows.',
  },
  {
    q: 'Will we own the unlocked PLC project source files after commissioning?',
    a: 'Yes. You receive complete commented PLC source archives, HMI screens, updated I/O lists, wiring schematics, and commissioning reports with zero vendor lock-in.',
  },
];

const PLC_HERO_CSS = [
  '.plc-hero-ch{display:inline-block;animation:plc-hero-rise .7s cubic-bezier(.2,.75,.2,1) both}',
  '@keyframes plc-hero-rise{from{transform:translateY(42%);filter:blur(8px);opacity:.15}60%{opacity:1}to{transform:none;filter:blur(0);opacity:1}}',
  '@media (prefers-reduced-motion:reduce){.plc-hero-ch{animation:none!important}}',
].join('\n');

function easeSplitProgress(p: number) {
  const t = Math.min(1, Math.max(0, (p - 0.04) / 0.68));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Splits text into word-wrapped character spans for the HelixRibbonHero-style rise animation. */
function renderAnimatedLetters(text: string, delay0: number, step = 0.04) {
  let charIndex = 0;
  return text.split(' ').map((word, wordIdx) => {
    const letters = Array.from(word).map((ch, idx) => {
      const delay = delay0 + charIndex * step;
      charIndex += 1;
      return (
        <span
          key={idx}
          className="plc-hero-ch"
          style={{ animationDelay: `${delay.toFixed(3)}s` }}
        >
          {ch}
        </span>
      );
    });
    charIndex += 1;
    return (
      <React.Fragment key={wordIdx}>
        {wordIdx > 0 ? ' ' : null}
        <span className="inline-block whitespace-nowrap">{letters}</span>
      </React.Fragment>
    );
  });
}

export default function PlcAutomationPage() {
  useLenis();
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const line1X = useTransform(scrollYProgress, (p) =>
    shouldReduceMotion ? '0vw' : `${(easeSplitProgress(p) * 36).toFixed(2)}vw`
  );
  const line2X = useTransform(scrollYProgress, (p) =>
    shouldReduceMotion ? '0vw' : `${(-easeSplitProgress(p) * 36).toFixed(2)}vw`
  );
  const headlineOpacity = useTransform(scrollYProgress, (p) => {
    const t = easeSplitProgress(p);
    if (shouldReduceMotion) return 1 - Math.min(1, Math.max(0, p * 1.1));
    return 1 - Math.min(1, Math.max(0, (t - 0.72) / 0.28));
  });

  const { i18n } = useTranslation();
  const activeLang = normalizeLanguageCode(i18n.language);
  const [heroLines, setHeroLines] = useState<[string, string]>([
    'PLC Programming &',
    'Industrial Control.',
  ]);

  useEffect(() => {
    let cancelled = false;
    if (activeLang === DEFAULT_LANGUAGE) {
      setHeroLines(['PLC Programming &', 'Industrial Control.']);
      return;
    }

    void Promise.all([
      translatePhrase(activeLang, 'PLC Programming &'),
      translatePhrase(activeLang, 'Industrial Control.'),
    ]).then(([l1, l2]) => {
      if (!cancelled) {
        setHeroLines([l1, l2]);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [activeLang]);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white text-[#0B2340] font-sans selection:bg-[#E7651A]/15 selection:text-[#0B2340]">
      <style dangerouslySetInnerHTML={{ __html: PLC_HERO_CSS }} />
      <Navbar />

      <main className="flex flex-col relative z-10 overflow-x-clip">
        {/* ═════════════════════════════════════════════════════════════════
            1. HERO SECTION
        ═════════════════════════════════════════════════════════════════ */}
        <section
          ref={heroRef}
          className="relative pt-28 sm:pt-32 lg:pt-32 pb-16 lg:pb-20 lg:min-h-[100dvh] lg:flex lg:items-center bg-white overflow-x-clip"
        >
          <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-10 relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8">
              {/* Left Copy */}
              <div className="w-full lg:w-[54%]">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                >
                  <nav
                    aria-label="Breadcrumb"
                    className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-6"
                  >
                    <Link
                      href="/"
                      className="hover:text-[#E7651A] transition-colors"
                    >
                      Home
                    </Link>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    <Link
                      href="/services/systems"
                      className="hover:text-[#E7651A] transition-colors"
                    >
                      Systems
                    </Link>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[#0B2340]">PLC Automation</span>
                  </nav>
                </motion.div>

                <h1
                  aria-label={`${heroLines[0]} ${heroLines[1]}`}
                  data-no-translate="true"
                  className="font-black uppercase text-[#0B2340] mb-6"
                  style={{
                    fontSize: 'clamp(1.65rem, 4.6vw, 4.25rem)',
                    lineHeight: 0.98,
                    letterSpacing: '-0.035em',
                    WebkitTextStroke: '2px currentColor',
                  }}
                >
                  <motion.span
                    key={`plc-l1-${activeLang}`}
                    aria-hidden="true"
                    style={{ x: line1X, opacity: headlineOpacity }}
                    className="block sm:whitespace-nowrap will-change-transform"
                  >
                    {renderAnimatedLetters(heroLines[0], 0.08)}
                  </motion.span>
                  <motion.span
                    key={`plc-l2-${activeLang}`}
                    aria-hidden="true"
                    style={{ x: line2X, opacity: headlineOpacity }}
                    className="block text-[#E7651A] will-change-transform"
                  >
                    {renderAnimatedLetters(heroLines[1], 0.28)}
                  </motion.span>
                </h1>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                >
                  <p className="text-[#536578] text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                    Deterministic IEC 61131-3 machine control, intuitive
                    operator HMIs, UL/CE control cabinets, and seamless
                    PLC-to-LabVIEW integration engineered for 24/7 plant
                    reliability.
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href="/book?service=plc-automation"
                      className="btn-box-accent !rounded-none group"
                    >
                      <span>Discuss Your PLC Project</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    <Link
                      href="/contact?topic=PLC%20Automation"
                      className="btn-box !rounded-none group"
                    >
                      <span>Talk to an Engineer</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>

                  {/* Spec Strip */}
                  <div className="mt-10 pt-6 border-t border-slate-200 grid grid-cols-1 min-[420px]:grid-cols-3 gap-4 max-w-lg">
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                        Standards
                      </p>
                      <p className="text-sm font-bold text-[#0B2340]">
                        IEC 61131-3
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                        Fieldbus
                      </p>
                      <p className="text-sm font-bold text-[#0B2340]">
                        OPC UA · PROFINET
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                        Deliverable
                      </p>
                      <p className="text-sm font-bold text-[#0B2340]">
                        100% Unlocked Source
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right 3D Isometric Control Console Visual */}
              <div className="w-full lg:w-[46%] flex items-center justify-center">
                <PlcHeroConsole />
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            2. SUPPORTED PLC & SCADA PLATFORMS (SCROLL-STEPPED 01–05 SHOWCASE)
        ═════════════════════════════════════════════════════════════════ */}
        <ScrollStepPlatformsSection />

        {/* ═════════════════════════════════════════════════════════════════
            3. INTERACTIVE ARCHITECTURE PILLARS
        ═════════════════════════════════════════════════════════════════ */}
        <PlcArchitectureSection />

        {/* ═════════════════════════════════════════════════════════════════
            4. CORE CAPABILITIES MATRIX
        ═════════════════════════════════════════════════════════════════ */}
        <PlcCapabilitiesBento />

        {/* ═════════════════════════════════════════════════════════════════
            5. 6-STAGE ENGINEERING PROCESS (INTERACTIVE TWIN)
        ═════════════════════════════════════════════════════════════════ */}
        <PlcSatProcessSection />

        {/* ═════════════════════════════════════════════════════════════════
            6. FAQ
        ═════════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-white relative overflow-hidden">
          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="mb-12 md:mb-16"
            >
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2340] tracking-[-0.03em] leading-[1.08] mb-4">
                Frequently Asked <span className="text-[#E7651A]">Questions</span>
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
                Answers to common questions about supported PLC hardware,
                LabVIEW &amp; TestStand handshakes, legacy upgrades, and full
                unlocked source ownership.
              </p>
            </motion.div>

            <div className="border-t border-neutral-300">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="border-b border-neutral-300 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-6 sm:py-7 flex items-center justify-between text-left group select-none transition-colors"
                    >
                      <span className="text-base sm:text-lg md:text-xl font-normal text-neutral-900 group-hover:text-[#E7651A] transition-colors leading-snug pr-6">
                        {faq.q}
                      </span>

                      <span
                        className={`shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-90' : ''
                        }`}
                      >
                        <svg
                          className="w-2.5 h-2.5 fill-black group-hover:fill-[#E7651A] transition-colors"
                          viewBox="0 0 10 10"
                          aria-hidden="true"
                        >
                          <path d="M 0 10 L 10 0 L 10 10 Z" />
                        </svg>
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.35,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-7 pr-8 sm:pr-12 text-slate-600 text-[15px] sm:text-base leading-relaxed font-normal max-w-4xl">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
