'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  Code,
  Smartphone,
  Cloud,
  Brain,
  TrendingUp,
  Network,
  LayoutDashboard,
  ShoppingCart,
  ShieldCheck,
  CheckCircle,
  Star,
  ArrowUpRight,
} from 'lucide-react';
import Link from 'next/link';

const UNIFIED_STATS = [
  { value: '350+', label: 'SOLUTIONS DELIVERED' },
  { value: '4.9', label: 'CLIENT RATING ★' },
  { value: '99%', label: 'SYSTEM UPTIME' },
  { value: '30+', label: 'INDUSTRIES SERVED' },
];

const UNIFIED_CAPABILITIES = [
  { name: 'Website Development', desc: 'Corporate, B2B & custom web apps', icon: Globe },
  { name: 'Enterprise Software', desc: 'Mission-critical desktop & SaaS platforms', icon: Code },
  { name: 'Mobile Applications', desc: 'Native iOS, Android & field apps', icon: Smartphone },
  { name: 'Cloud Architecture', desc: 'Scalable AWS, Azure & multi-cloud', icon: Cloud },
  { name: 'AI & Machine Learning', desc: 'Computer vision & predictive analytics', icon: Brain },
  { name: 'Digital Marketing & SEO', desc: 'Search growth, PPC & brand reach', icon: TrendingUp },
  { name: 'API & OT Integration', desc: 'Seamless ERP, PLC & cloud sync', icon: Network },
  { name: 'Real-Time Dashboards', desc: 'Live telemetry & business insights', icon: LayoutDashboard },
  { name: 'E-Commerce & CMS', desc: 'Scalable storefronts & content control', icon: ShoppingCart },
  { name: 'DevOps & Cloud Security', desc: 'Hardened deployment & 24/7 monitoring', icon: ShieldCheck },
];

export default function TechnologyHero() {
  return (
    <section className="pt-32 pb-14 md:pt-36 md:pb-20 bg-white relative overflow-hidden flex items-center">
      <div className="max-w-[1400px] mx-auto w-full px-4 md:px-8 xl:px-12 flex flex-col pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="flex flex-col lg:flex-row gap-12 flex-1 min-h-0"
        >
          {/* LEFT COLUMN: COMBINED HEADING, COMMON COPY & HUB VISUAL */}
          <div className="lg:w-[45%] flex flex-col">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-4">
              TECHNOLOGY SOLUTIONS
            </p>
            <h1 className="text-[clamp(2.4rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.1] text-black mb-6">
              Technology that drives business.
            </h1>
            <p className="text-[17px] leading-relaxed max-w-lg mb-8 animate-shimmer font-medium">
              Unified websites, custom enterprise software, mobile apps, cloud &amp; AI systems, and data-driven digital marketing — engineered to scale your operations and accelerate measurable growth.
            </p>

            {/* Unified Technology Ecosystem Graphic */}
            <div className="relative flex-1 min-h-[220px] sm:min-h-[260px] flex items-center justify-center lg:justify-start mt-2 md:mt-4 w-full max-w-[540px]">
              <img
                src="/AI-Powered Digital Development Hub.png"
                alt="VEST Innovations Full-Stack Technology, Cloud, AI & Digital Solutions"
                className="w-full h-auto object-contain drop-shadow-xl mix-blend-multiply dark:mix-blend-normal max-h-[320px] md:max-h-[390px]"
              />
            </div>
          </div>

          {/* RIGHT COLUMN: COMMON STATS BAR, UNIFIED SERVICES GRID & CTA */}
          <div className="lg:w-[55%] flex flex-col h-full pt-2">
            {/* STATS BAR */}
            <div className="grid grid-cols-2 sm:grid-cols-4 md:flex md:items-center md:justify-between gap-4 border-b border-slate-200/60 pb-6 mb-6">
              {UNIFIED_STATS.map((stat, idx) => (
                <React.Fragment key={stat.label}>
                  <div className="flex flex-col gap-1">
                    <span className="text-2xl md:text-[28px] font-extrabold text-black tracking-tight leading-none">
                      {stat.value}
                    </span>
                    <span className="text-[9px] text-slate-400 font-bold tracking-widest uppercase mt-1">
                      {stat.label}
                    </span>
                  </div>
                  {idx < UNIFIED_STATS.length - 1 && (
                    <div className="hidden md:block w-px h-8 bg-slate-200/80" />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* UNIFIED 2-COLUMN CAPABILITIES GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-0 pb-2 flex-1">
              {UNIFIED_CAPABILITIES.map((item, idx) => {
                const ItemIcon = item.icon;
                const isLastRow = idx >= UNIFIED_CAPABILITIES.length - 2;

                return (
                  <div
                    key={item.name}
                    className={`flex items-center gap-4 py-4 ${
                      !isLastRow ? 'border-b border-slate-200/60' : ''
                    }`}
                  >
                    <div className="flex-shrink-0 w-11 h-11 bg-transparent flex items-center justify-center">
                      <ItemIcon size={21} strokeWidth={1.75} className="text-[#E7651A]" />
                    </div>

                    <div className="flex-1 flex flex-col justify-center">
                      <h2 className="text-[14px] font-bold text-black mb-0.5 tracking-tight">
                        {item.name}
                      </h2>
                      <p className="text-[11.5px] text-slate-500 leading-tight">{item.desc}</p>
                    </div>

                    <CheckCircle
                      size={15}
                      strokeWidth={2.5}
                      className="text-[#0B2340] opacity-85 flex-shrink-0"
                    />
                  </div>
                );
              })}
            </div>

            {/* BOTTOM ACTION AREA */}
            <div className="mt-auto pt-6 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-6">
              {/* Trustpilot Review */}
              <div className="flex flex-col max-w-[280px]">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-xs font-bold text-slate-700 ml-2">4.9/5 on Trustpilot</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed italic">
                  &ldquo;Their team unified our web platform, enterprise software, and cloud automation into one reliable system.&rdquo;
                </p>
              </div>

              {/* CTA */}
              <div className="flex flex-col items-start sm:items-end gap-3 w-full sm:w-auto">
                <p className="text-sm font-bold text-slate-800">Need an end-to-end digital system?</p>
                <Link
                  href="/contact?topic=Technology%20Project"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-none border-1.5 border-[#0B2340] hover:border-[#E7651A] bg-transparent text-[#0B2340] hover:text-[#E7651A] hover:bg-transparent transition-all text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] shadow-none"
                >
                  START YOUR PROJECT
                  <ArrowUpRight
                    size={17}
                    strokeWidth={2.5}
                    className="text-[#0B2340] group-hover:text-[#E7651A] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Custom Shine Animation for Description */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .animate-shimmer {
          background: linear-gradient(90deg, #64748b 0%, #94a3b8 30%, #334155 50%, #94a3b8 70%, #64748b 100%);
          background-size: 200% auto;
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
          animation: shimmer 5s linear infinite;
        }
      `,
        }}
      />
    </section>
  );
}
