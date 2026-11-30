'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useInView } from 'framer-motion';

const FuzzyCritters = dynamic(() => import('@/components/ui/FuzzyCritters'), {
  ssr: false,
});
import {
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  ArrowRight,
  LayoutGrid,
  FileText,
  BookOpen,
  Users,
  Info,
  Mail,
  Gauge,
  Cpu,
  Sparkles,
  Globe,
  Code,
  Smartphone,
  Cloud,
  TrendingUp,
  MapPin,
  Package,
  Layers,
  Calendar,
  Boxes,
  Factory,
  HelpCircle,
  Compass,
  FileCode2
} from 'lucide-react';
import { ScrambleText, ScrambleContext } from '@/components/ui/scramble-text';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.1 });

  return (
    <footer ref={footerRef} className="relative border-t border-white/10 bg-black pt-20 pb-8 text-[#A0AEC0] overflow-hidden">
      <ScrambleContext.Provider value={isInView}>
        {/* Ensure solid pure black background */}
        <div className="absolute inset-0 bg-black -z-10" />

        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 md:gap-5 lg:gap-6 xl:gap-8 mb-20">

            {/* Col 1: Brand & Follow */}
            <div className="flex flex-col">
              {/* Logo */}
              <Link href="/" className="inline-flex items-center gap-3.5 group select-none">
                <Image
                  src="/images/logo.png"
                  alt="VEST Logo"
                  width={48}
                  height={48}
                  className="h-11 w-11 object-contain rounded-xl shadow-md group-hover:scale-105 transition-transform"
                />
                <div className="flex flex-col">
                  <span className="font-black text-2xl tracking-tight text-white leading-none">
                    VEST
                  </span>
                  <span className="font-bold text-[10.5px] tracking-[0.24em] text-[#8DABC8] uppercase mt-1 leading-none">
                    SOLUTIONS
                  </span>
                </div>
              </Link>

              {/* Orange Accent Line */}
              <div className="w-12 h-0.5 bg-[#E7651A] rounded-full my-5" />

              {/* Description */}
              <p className="text-[13.5px] leading-relaxed text-[#8DABC8] max-w-sm mb-7">
                Precision Engineering & Intelligent Automation. Delivering innovative test, measurement and industrial automation solutions for global enterprises.
              </p>

              {/* Follow Us */}
              <div>
                <h5 className="text-[11px] font-bold tracking-widest text-[#8DABC8] uppercase mb-3.5">
                  FOLLOW US
                </h5>
                <div className="flex items-center gap-3">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-[#B3C7DA] hover:border-[#E7651A] hover:text-[#E7651A] hover:bg-white/10 transition-all hover:scale-105"
                  >
                    <Linkedin size={16} />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-[#B3C7DA] hover:border-[#E7651A] hover:text-[#E7651A] hover:bg-white/10 transition-all hover:scale-105"
                  >
                    <Instagram size={16} />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-[#B3C7DA] hover:border-[#E7651A] hover:text-[#E7651A] hover:bg-white/10 transition-all hover:scale-105"
                  >
                    <Facebook size={16} />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-[#B3C7DA] hover:border-[#E7651A] hover:text-[#E7651A] hover:bg-white/10 transition-all hover:scale-105"
                  >
                    <Youtube size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* Col 2: Core Expertise */}
            <div>
              <h4 className="text-white font-bold text-base tracking-tight mb-2">Core Expertise</h4>
              <div className="w-12 h-0.5 bg-[#E7651A] rounded-full mb-5" />
              <div className="flex flex-col gap-y-3.5">
                <a
                  href="/services/labview-engineering"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Gauge size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>LabVIEW Engineering</span>
                </a>
                <a
                  href="/services/systems"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Cpu size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>PLC & Industrial Automation</span>
                </a>
                <a
                  href="/services/systems"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Sparkles size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Intelligent Automation (AI)</span>
                </a>
                <a
                  href="/services/technology/website-development"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Globe size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Website Development</span>
                </a>
                <a
                  href="/services/technology/software-development"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Code size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Software Development</span>
                </a>
                <a
                  href="/services/technology/mobile-app-development"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Smartphone size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Mobile App Development</span>
                </a>
                <a
                  href="/services/technology/cloud-ai"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Cloud size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Cloud & AI</span>
                </a>
                <a
                  href="/services/technology/digital-marketing"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <TrendingUp size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Digital Marketing</span>
                </a>
              </div>
            </div>

            {/* Col 3: Company */}
            <div>
              <h4 className="text-white font-bold text-base tracking-tight mb-2">Company</h4>
              <div className="w-12 h-0.5 bg-[#E7651A] rounded-full mb-5" />
              <div className="flex flex-col gap-y-3.5">
                <a
                  href="/services/engineering"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <LayoutGrid size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Services</span>
                </a>
                <a
                  href="/projects"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <FileText size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Case Studies</span>
                </a>
                <a
                  href="/blogs"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <BookOpen size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Blog</span>
                </a>
                <a
                  href="/careers"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Users size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Careers</span>
                </a>
                <a
                  href="/about"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Info size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>About</span>
                </a>
                <a
                  href="/contact"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Mail size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Contact</span>
                </a>
              </div>
            </div>

            {/* Col 4: Quick Links */}
            <div>
              <h4 className="text-white font-bold text-base tracking-tight mb-2">Quick Links</h4>
              <div className="w-12 h-0.5 bg-[#E7651A] rounded-full mb-5" />
              <div className="flex flex-col gap-y-3.5">
                <a
                  href="/pricing"
                  className="flex items-center gap-2.5 text-[#E7651A] hover:text-[#FF8A3D] transition-colors group text-[13px] xl:text-[13.5px] font-bold"
                >
                  <Calendar size={17} className="text-[#E7651A] group-hover:text-[#FF8A3D] transition-colors shrink-0" />
                  <span>Book a Demo ↗</span>
                </a>
                <a
                  href="/products"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Boxes size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Products</span>
                </a>
                <a
                  href="/industries"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Factory size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Industries</span>
                </a>
                <a
                  href="/faq"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <HelpCircle size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>FAQ</span>
                </a>
                <a
                  href="/sitemap"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Compass size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>Sitemap</span>
                </a>
                <a
                  href="/llms.txt"
                  className="flex items-center gap-2.5 text-[#8DABC8]/70 hover:text-[#E7651A] transition-colors group text-[12.5px] xl:text-[13px]"
                >
                  <FileCode2 size={17} className="text-[#8DABC8]/70 group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>llms.txt</span>
                </a>
              </div>
            </div>

            {/* Col 5: Products */}
            <div>
              <h4 className="text-white font-bold text-base tracking-tight mb-2">Products</h4>
              <div className="w-12 h-0.5 bg-[#E7651A] rounded-full mb-5" />
              <div className="flex flex-col gap-y-3.5 mb-6">
                <a
                  href="/products/compactdaq"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Package size={16} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>CompactDAQ</span>
                </a>
                <a
                  href="/products/compactrio"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Cpu size={16} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>CompactRIO</span>
                </a>
                <a
                  href="/products/pxi"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Layers size={16} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>PXI</span>
                </a>
                <a
                  href="/services/technology"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Sparkles size={16} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <span>AI Vision Check</span>
                </a>
              </div>

              {/* Talk to our Experts Card */}
              <Link
                href="/contact"
                className="group relative block overflow-hidden rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-[#E7651A]/20 w-full max-w-[280px]"
              >
                <Image
                  src="/images/talk-to-experts-card@2x.png"
                  alt="Talk to our Experts"
                  width={496}
                  height={280}
                  className="w-full h-auto object-cover rounded-2xl"
                  priority
                />
              </Link>
            </div>

          </div>

          {/* BOTTOM METRICS & LOCATIONS */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-10 border-b border-white/10 pb-16 mb-8">

            <div className="flex flex-wrap items-center gap-3">
              {/* Location Pill 1 */}
              <div className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[10px] bg-white/[0.03]">
                <MapPin size={12} className="text-[#E7651A] shrink-0" />
                <ScrambleText className="text-white">INDIA HQ • TAMBARAM • CHENNAI</ScrambleText>
              </div>
              {/* Location Pill 2 */}
              <div className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[10px] bg-white/[0.03]">
                <MapPin size={12} className="text-[#E7651A] shrink-0" />
                <ScrambleText className="text-[#B3C7DA]">MEXICO OFFICE • CIUDAD JUÁREZ</ScrambleText>
              </div>
              {/* Location Pill 3 */}
              <div className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[10px] bg-white/[0.03]">
                <Globe size={12} className="text-[#8DABC8] shrink-0" />
                <ScrambleText className="text-[#B3C7DA]">GLOBAL TECH SUPPORT</ScrambleText>
              </div>
              {/* Stats Pill */}
              <div className="flex items-center gap-2.5 rounded-full border border-[#E7651A]/30 px-4 py-2 text-[10px] bg-[#E7651A]/10 text-white">
                <ScrambleText className="text-white">3+ YEARS • 70+ PROJECTS • 3+ COUNTRIES</ScrambleText>
              </div>
            </div>

          </div>

          {/* COPYRIGHT & LEGAL */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-[10px] text-[#8DABC8]">
            <div>
              <ScrambleText>© {currentYear} VEST SOLUTIONS® — PRECISION ENGINEERING & INTELLIGENT AUTOMATION</ScrambleText>
            </div>
            <div className="flex items-center gap-6">
              <a href="/privacy-policy" className="hover:text-[#E7651A] transition-colors"><ScrambleText>PRIVACY POLICY</ScrambleText></a>
              <a href="/terms-and-conditions" className="hover:text-[#E7651A] transition-colors"><ScrambleText>TERMS AND CONDITIONS</ScrambleText></a>
              <a href="/cookies" className="hover:text-[#E7651A] transition-colors"><ScrambleText>COOKIES</ScrambleText></a>
            </div>
          </div>

        </div>

        {/* FUZZY CRITTERS INTERACTIVE ANIMATION */}
        <FuzzyCritters wordmark="VEST INNOVATION" />
      </ScrambleContext.Provider>
    </footer>
  );
}
