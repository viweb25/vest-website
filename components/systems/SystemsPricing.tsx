'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface PricingCard {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  image: string;
  imageAlt: string;
  entryOffset: { x: number; y: number };
}

const PRICING: PricingCard[] = [
  {
    id: 'turnkey-ai',
    title: 'LabVIEW + AI System Buildout',
    subtitle: 'TURNKEY TEST & AUTOMATION',
    desc: 'Turnkey NI DAQ hardware, LabVIEW control, ONNX deployment, and PLC commissioning.',
    image: '/images/labview-ai/pricing-turnkey.jpg',
    imageAlt: 'Automated orange industrial robotic cell integrated with LabVIEW control',
    entryOffset: { x: -28, y: 20 },
  },
  {
    id: 'vision-retrofit',
    title: 'AI Vision & Anomaly Retrofit',
    subtitle: 'EXISTING CELL MODERNIZATION',
    desc: 'Upgrade live TestStand benches or PLCs with optical inspection, vibration AI, and OEE alerts.',
    image: '/images/labview-ai/pricing-vision.jpg',
    imageAlt: 'Optical machine vision station running real-time AI defect detection and analytics',
    entryOffset: { x: 0, y: 32 },
  },
  {
    id: 'support',
    title: 'On-Demand Edge & DAQ Support',
    subtitle: 'PER-DAY / SPRINT ENGINEERING',
    desc: 'Dedicated LabVIEW, FPGA, PLC, and Edge AI engineering sprints for tuning or debugging.',
    image: '/images/labview-ai/pricing-edge-daq.jpg',
    imageAlt: 'Edge AI processor node streaming high-speed camera and DAQ telemetry signals',
    entryOffset: { x: 28, y: 20 },
  },
];

// Chamfered architectural top-right corner matching dark industrial cards
const CARD_CHAMFER =
  'polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)';

export default function SystemsPricing() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-white text-[#0B2340] border-t border-slate-200/80 relative overflow-hidden">
      {/* Subtle Ambient VEST Brand Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#E7651A]/[0.06] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-28 w-[420px] h-[420px] rounded-full bg-[#0B2340]/[0.04] blur-[120px]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-black text-[#0B2340] tracking-[-0.03em] leading-[1.06]">
            Engineering Support &amp;{' '}
            <span className="block sm:inline text-[#E7651A]">Custom Scoping.</span>
          </h2>
        </motion.div>

        {/* 3 White Chamfered Architectural Image + Content Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PRICING.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, x: item.entryOffset.x, y: item.entryOffset.y }
              }
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              style={{ clipPath: CARD_CHAMFER }}
              className="group relative flex flex-col bg-white border border-slate-200 hover:border-[#E7651A]/60 rounded-2xl overflow-hidden shadow-[0_20px_50px_-18px_rgba(11,35,64,0.12)] hover:shadow-[0_28px_60px_-18px_rgba(11,35,64,0.18)] transition-all duration-300 h-full"
            >
              {/* Top Animated Photo Frame */}
              <div className="relative h-52 sm:h-56 lg:h-60 w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { scale: [1, 1.045, 1] }
                  }
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 1.1,
                  }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    quality={95}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-108"
                  />
                </motion.div>

                {/* Top Animated Orange Accent Sweep Bar on Hover */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full bg-[#E7651A] transition-all duration-500"
                />
              </div>

              {/* Card Body Content */}
              <div className="p-7 sm:p-8 flex-1 flex flex-col bg-white">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B2340] mb-3 leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#536578] leading-relaxed mb-7 flex-grow">
                  {item.desc}
                </p>

                <Link
                  href={`/contact?topic=${encodeURIComponent(item.title)}&pricing=1`}
                  className="group/btn mt-auto w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 bg-[#F8FAFC] hover:bg-[#E7651A] hover:border-[#E7651A] text-[#0B2340] hover:text-white font-mono text-xs font-bold tracking-[0.14em] uppercase transition-all duration-300"
                >
                  <span>REQUEST CURRENT PRICING</span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#E7651A] group-hover/btn:text-white transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
