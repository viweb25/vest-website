'use client';

import React from 'react';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function TechnologyCTA() {
  return (
    <section className="relative w-full bg-black text-white py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 xl:px-12 relative z-10">

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start justify-between">

          {/* LEFT COLUMN */}
          <div className="flex-1 flex flex-col">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-8">
              LET&apos;S BUILD TOGETHER
            </p>

            <h2 className="text-[clamp(3rem,5vw,5rem)] font-bold tracking-tight leading-[1.05] text-white mb-8 max-w-2xl">
              Ready to build your<br />digital future?
            </h2>

            <p className="text-lg text-slate-400 leading-relaxed max-w-lg mb-14">
              Start a technical discussion with VEST Innovations engineers. We architect and deliver scalable websites, software, mobile apps, cloud &amp; AI, and digital growth solutions.
            </p>

            {/* Contact Details Grid */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col sm:flex-row gap-8">
                {/* Phone */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#111111] border border-white/5 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-[#f97316]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500 mb-1">SALES INQUIRY</span>
                    <a href="tel:+918886711810" className="text-white font-bold text-sm hover:text-[#f97316] transition-colors">
                      +91 88867 11810
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#111111] border border-white/5 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-[#f97316]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500 mb-1">GENERAL SUPPORT</span>
                    <a href="mailto:info@vestinnovations.com" className="text-white font-bold text-sm hover:text-[#f97316] transition-colors uppercase">
                      INFO@VESTINNOVATIONS.COM
                    </a>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#111111] border border-white/5 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-[#f97316]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500 mb-1">HQ & Operations</span>
                  <span className="text-[13px] font-bold text-white leading-relaxed">
                    G1, No. 10 Bharathi Street, Srinivasa Nagar,<br />
                    New Perungalathur, Chennai, Tamil Nadu 600063, IN
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (Quotation Card) */}
          <div className="w-full lg:w-[500px] xl:w-[550px] flex-shrink-0">
            <div className="w-full bg-[#0a0a0a] rounded-[24px] border border-white/10 p-8 md:p-12 shadow-2xl relative overflow-hidden group">

              {/* Subtle top gradient glow effect on the card */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-1 bg-gradient-to-r from-transparent via-[#0070f3]/30 to-transparent opacity-50" />

              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                Request a quotation
              </h3>

              <p className="text-slate-400 text-[15px] leading-relaxed mb-12">
                Share your project requirements, and our engineering team will prepare a tailored architecture and delivery proposal.
              </p>

              <Link
                href="/contact"
                className="w-full bg-white hover:bg-[#0B2340] border-1.5 border-[#0B2340] rounded-none px-6 py-4 flex items-center justify-between transition-all group/cta shadow-none"
              >
                <span className="text-xs sm:text-sm font-extrabold tracking-[0.12em] uppercase text-[#0B2340] group-hover/cta:text-white transition-colors">
                  GET MY QUOTATION
                </span>
                <div className="w-9 h-9 border border-[#0B2340] group-hover/cta:border-white bg-[#0B2340] group-hover/cta:bg-white flex items-center justify-center flex-shrink-0 transition-colors">
                  <ArrowRight size={16} className="text-white group-hover/cta:text-[#0B2340] transition-colors" />
                </div>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
