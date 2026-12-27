'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FlowArt, FlowSection } from '@/components/ui/story-scroll';
import { TestimonialsSection } from './TestimonialsSection';
import { ChevronRight } from 'lucide-react';
import ProcessCardUnfold from '@/components/technology/ProcessCardUnfold';

const MISSION_PILLARS = [
  {
    title: 'Design',
    desc: 'Precision-engineered architectures that scale effortlessly with your business requirements.',
  },
  {
    title: 'Integration',
    desc: 'Seamless deployment of software and hardware ecosystems working in perfect harmony.',
  },
  {
    title: 'Quality',
    desc: 'Uncompromising standards across all engineering deliverables and documentation.',
  },
  {
    title: 'Automation',
    desc: 'Intelligent control systems, PLCs, and advanced industrial automation.',
  },
  {
    title: 'Data Systems',
    desc: 'Secure cloud infrastructure, analytics, and real-time monitoring platforms.',
  },
  {
    title: 'Testing',
    desc: 'LabVIEW-based DAQ, Hardware-in-the-Loop (HIL), and specialized machine testing.',
  },
];

const VISION_PILLARS = [
  {
    title: 'Global Reach',
    desc: 'Deploying complex systems across borders for international clients.',
  },
  {
    title: 'Intelligent',
    desc: 'AI-driven analytics, machine vision, and predictive maintenance.',
  },
  {
    title: '100% Reliable',
    desc: 'Mission-critical solutions designed for precision and zero downtime.',
  },
  {
    title: 'Seamless Integration',
    desc: 'Bridging IT and OT for complete operational visibility and control.',
  },
  {
    title: 'High Performance',
    desc: 'Optimized algorithms and hardware for real-time control and speed.',
  },
  {
    title: 'Enterprise Security',
    desc: 'Data protection, access control, and highly secure cloud architectures.',
  },
];

interface StatMetric {
  label: string;
  target: number;
  decimals?: number;
  suffix: string;
}

const HOW_IT_WORKS_STATS: StatMetric[] = [
  { label: 'Projects Delivered', target: 250, suffix: '+' },
  { label: 'On-Time Rollout & SLA', target: 99.8, decimals: 1, suffix: '%' },
  { label: 'Certified Engineers', target: 45, suffix: '+' },
];

/**
 * Counts a numeric metric up from 0 to its target value with easeOutCubic when scrolled into view.
 */
function AnimatedMetricValue({
  target,
  decimals = 0,
  suffix,
  delayMs = 0,
}: {
  target: number;
  decimals?: number;
  suffix: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>(() => `${target.toFixed(decimals)}${suffix}`);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(`${target.toFixed(decimals)}${suffix}`);
      return;
    }

    let rafId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const startCount = () => {
      cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);

      const duration = 1400;
      setDisplay(`${(0).toFixed(decimals)}${suffix}`);

      timeoutId = setTimeout(() => {
        const start = performance.now();
        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          setDisplay(`${current.toFixed(decimals)}${suffix}`);

          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplay(`${target.toFixed(decimals)}${suffix}`);
          }
        };
        rafId = requestAnimationFrame(tick);
      }, delayMs);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startCount();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [target, decimals, suffix, delayMs]);

  return (
    <span ref={ref} className="font-extrabold text-[#0B2340] text-base tabular-nums">
      {display}
    </span>
  );
}

export function FlowArtDemo() {
  return (
    <FlowArt aria-label="Présentation Flow Art">
      <FlowSection aria-label="Who we are" style={{ backgroundColor: '#ffffffff', color: '#000' }}>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E7651A]">Who we are</p>
        <div>
          <h2 className="text-[clamp(2.5rem,6.5vw,7.5rem)] font-extrabold leading-[0.95] uppercase tracking-tight w-full text-[#0B2340]">
            Engineering & Technology Excellence
          </h2>
        </div>
        <p className="mt-1 sm:mt-2 md:mt-auto max-w-[65ch] text-[clamp(1rem,1.75vw,1.4rem)] font-normal leading-relaxed text-slate-700">
          We are a technology and engineering solutions company helping businesses transform ideas into reliable, scalable and innovative solutions. From software development and digital experiences to industrial engineering, automation, cloud and AI, we combine technical expertise with practical innovation to build solutions that drive business growth and digital transformation.
        </p>
      </FlowSection>

      {/* Unified White Editorial Two-Column Section: Mission (Left) + Vision (Right, Staggered) */}
      <FlowSection
        aria-label="Mission and Vision"
        paddingClassName="pt-12 md:pt-16 pb-4 md:pb-6"
        style={{ backgroundColor: '#ffffff', color: '#0B2340' }}
      >
        <div className="w-full max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* LEFT COLUMN: THE MISSION — INNOVATION FIRST ALWAYS */}
          <article className="space-y-6">
            <div className="relative w-full aspect-[4/4.2] bg-slate-100 shadow-[0_18px_42px_rgba(11,35,64,0.08)] overflow-hidden">
              <Image
                src="/images/technology/web-seo-editorial.jpg"
                alt="VEST engineering and design team collaborating on integrated systems"
                fill
                sizes="(min-width: 1024px) 620px, 100vw"
                quality={95}
                className="object-cover"
              />
            </div>

            <div className="space-y-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A]">
                The Mission
              </p>

              <h2 className="text-3xl sm:text-4xl xl:text-[2.75rem] font-extrabold tracking-tight text-[#0B2340] leading-[1.08]">
                Innovation First Always.
              </h2>

              <p className="text-[15px] text-slate-600 leading-[1.75]">
                A team built for complex problem-solving. We&apos;re redefining how industrial
                hardware and software systems integrate seamlessly — starting every system we
                build with one question: does it solve the core problem?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 pt-2 border-t border-slate-200/80">
                {MISSION_PILLARS.map((item) => (
                  <div key={item.title} className="space-y-0.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B2340]">
                      <span className="text-[#E7651A] mr-1.5">/</span>
                      {item.title}
                    </p>
                    <p className="text-[12.5px] text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* RIGHT COLUMN (STAGGERED): THE VISION — FUTURE OF INDUSTRY */}
          <article className="space-y-6 md:mt-16">
            <div className="relative w-full aspect-[4/4.2] bg-slate-900 shadow-[0_18px_42px_rgba(11,35,64,0.12)] overflow-hidden">
              <Image
                src="/images/technology/mobile-app-editorial.jpg"
                alt="Future of intelligent industry and connected engineering platforms"
                fill
                sizes="(min-width: 1024px) 620px, 100vw"
                quality={95}
                className="object-cover"
              />
            </div>

            <div className="space-y-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A]">
                The Vision
              </p>

              <h2 className="text-3xl sm:text-4xl xl:text-[2.75rem] font-extrabold tracking-tight text-[#0B2340] leading-[1.08]">
                Future Of Industry.
              </h2>

              <p className="text-[15px] text-slate-600 leading-[1.75]">
                We&apos;re not just delivering projects — we&apos;re engineering the future.
                Traditional engineering is siloed, leaving hardware and software
                disconnected. We&apos;re here to unify them permanently across global
                facilities.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 pt-2 border-t border-slate-200/80">
                {VISION_PILLARS.map((item) => (
                  <div key={item.title} className="space-y-0.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B2340]">
                      <span className="text-[#E7651A] mr-1.5">/</span>
                      {item.title}
                    </p>
                    <p className="text-[12.5px] text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </FlowSection>

      {/* HOW IT WORKS — Matched to Clean 2-Column Guided Reference Layout */}
      <FlowSection
        aria-label="How it works"
        paddingClassName="pt-4 md:pt-6 pb-14 md:pb-20"
        style={{ backgroundColor: '#ffffff', color: '#0B2340' }}
      >
        <div className="w-full max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Column: Eyebrow, Two-Tone Headline, CTA & Bottom Metric Rows */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E7651A]" />
                <span>How It Works</span>
              </div>

              <h2 className="text-4xl sm:text-[2.75rem] font-semibold tracking-tight leading-[1.08] text-[#0B2340]">
                <span className="block">Analyze. Architect.</span>
                <span className="block text-slate-400 font-medium">Automate.</span>
              </h2>

              <p className="text-[14.5px] text-slate-600 leading-relaxed max-w-sm">
                Three phases. Zero complexity. We streamline your operations,
                software, and industrial systems from day one.
              </p>

              <div className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B2340] hover:bg-[#E7651A] text-white text-xs font-bold px-6 py-3 transition-colors shadow-sm"
                >
                  <span>Book Consultation</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Bottom Key-Value Metrics List */}
            <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              {HOW_IT_WORKS_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="flex items-center justify-between py-4 text-sm"
                >
                  <span className="font-medium text-slate-700">{stat.label}</span>
                  <AnimatedMetricValue
                    target={stat.target}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                    delayMs={idx * 120}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Hairline-Divided Animated Process Grid */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <ProcessCardUnfold />
          </div>
        </div>
      </FlowSection>

      <TestimonialsSection />
    </FlowArt>
  );
}
