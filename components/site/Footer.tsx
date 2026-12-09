'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useInView } from 'framer-motion';
import VestWordmark from '@/components/site/VestWordmark';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLinkedinIn,
  faInstagram,
  faFacebookF,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';

const FuzzyCritters = dynamic(() => import('@/components/ui/FuzzyCritters'), {
  ssr: false,
});
import {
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
  HelpCircle
} from 'lucide-react';
import { ScrambleText, ScrambleContext } from '@/components/ui/scramble-text';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.1 });

  return (
    <footer ref={footerRef} className="relative border-t border-white/10 bg-black pt-20 pb-8 text-[#A0AEC0] overflow-hidden">
      <ScrambleContext.Provider value={isInView}>
        {/* Ensure solid pure black background */}
        <div className="absolute inset-0 bg-black -z-10" />

        <div className="mx-auto max-w-[1440px] px-6 sm:px-10">

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8 mb-20">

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
                <VestWordmark
                  variant="white"
                  className="h-[26px] w-auto"
                />
              </Link>

              {/* Orange Accent Line */}
              <div className="w-12 h-0.5 bg-[#E7651A] rounded-full my-5" />

              {/* Description */}
              <p className="text-[13.5px] leading-relaxed text-[#8DABC8] max-w-sm mb-7">
                <ScrambleText>
                  {t('footer.tagline')}
                </ScrambleText>
              </p>

              {/* Follow Us */}
              <div>
                <h5 className="text-[11px] font-bold tracking-widest text-[#8DABC8] uppercase mb-3.5">
                  <ScrambleText>{t('footer.followUs')}</ScrambleText>
                </h5>
                <div className="flex items-center gap-3">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-xl border border-[#0A66C2]/40 bg-[#0A66C2]/10 flex items-center justify-center text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] transition-all duration-300 hover:scale-105 shadow-sm"
                  >
                    <FontAwesomeIcon icon={faLinkedinIn} className="w-4 h-4" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-xl border border-[#E4405F]/40 bg-[#E4405F]/10 flex items-center justify-center text-[#E4405F] hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white hover:border-transparent transition-all duration-300 hover:scale-105 shadow-sm"
                  >
                    <FontAwesomeIcon icon={faInstagram} className="w-4 h-4" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-xl border border-[#1877F2]/40 bg-[#1877F2]/10 flex items-center justify-center text-[#1877F2] hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-all duration-300 hover:scale-105 shadow-sm"
                  >
                    <FontAwesomeIcon icon={faFacebookF} className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="w-10 h-10 rounded-xl border border-[#FF0000]/40 bg-[#FF0000]/10 flex items-center justify-center text-[#FF0000] hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000] transition-all duration-300 hover:scale-105 shadow-sm"
                  >
                    <FontAwesomeIcon icon={faYoutube} className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Col 2: Core Expertise */}
            <div>
              <h4 className="text-white font-bold text-base tracking-tight mb-2">
                <ScrambleText>{t('footer.coreExpertise')}</ScrambleText>
              </h4>
              <div className="w-12 h-0.5 bg-[#E7651A] rounded-full mb-5" />
              <div className="flex flex-col gap-y-3.5">
                <a
                  href="/services/labview-engineering"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Gauge size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.labview')}</ScrambleText>
                </a>
                <a
                  href="/services/systems"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Cpu size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.plc')}</ScrambleText>
                </a>
                <a
                  href="/services/systems"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Sparkles size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.ai')}</ScrambleText>
                </a>
                <a
                  href="/services/technology/website-development"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Globe size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.web')}</ScrambleText>
                </a>
                <a
                  href="/services/technology/software-development"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Code size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.software')}</ScrambleText>
                </a>
                <a
                  href="/services/technology/mobile-app-development"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Smartphone size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.mobile')}</ScrambleText>
                </a>
                <a
                  href="/services/technology/cloud-ai"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Cloud size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.cloud')}</ScrambleText>
                </a>
                <a
                  href="/services/technology/digital-marketing"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <TrendingUp size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.marketing')}</ScrambleText>
                </a>
              </div>
            </div>

            {/* Col 3: Company */}
            <div>
              <h4 className="text-white font-bold text-base tracking-tight mb-2">
                <ScrambleText>{t('footer.company')}</ScrambleText>
              </h4>
              <div className="w-12 h-0.5 bg-[#E7651A] rounded-full mb-5" />
              <div className="flex flex-col gap-y-3.5">
                <Link
                  href="/services"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <LayoutGrid size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.services')}</ScrambleText>
                </Link>
                <a
                  href="/case-studies"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <FileText size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.caseStudies')}</ScrambleText>
                </a>
                <a
                  href="/blogs"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <BookOpen size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.blog')}</ScrambleText>
                </a>
                <a
                  href="/careers"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Users size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.careers')}</ScrambleText>
                </a>
                <a
                  href="/about"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Info size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.about')}</ScrambleText>
                </a>
                <a
                  href="/contact"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Mail size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.contact')}</ScrambleText>
                </a>
              </div>
            </div>

            {/* Col 4: Quick Links */}
            <div>
              <h4 className="text-white font-bold text-base tracking-tight mb-2">
                <ScrambleText>{t('footer.quickLinks')}</ScrambleText>
              </h4>
              <div className="w-12 h-0.5 bg-[#E7651A] rounded-full mb-5" />
              <div className="flex flex-col gap-y-3.5">
                <a
                  href="/pricing"
                  className="flex items-center gap-2.5 text-[#E7651A] hover:text-[#FF8A3D] transition-colors group text-[13px] xl:text-[13.5px] font-bold"
                >
                  <Calendar size={17} className="text-[#E7651A] group-hover:text-[#FF8A3D] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.bookDemo')}</ScrambleText>
                </a>
                <a
                  href="/products"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Boxes size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.products')}</ScrambleText>
                </a>
                <a
                  href="/industries"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Factory size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.industries')}</ScrambleText>
                </a>
                <a
                  href="/faq"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <HelpCircle size={17} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.faq')}</ScrambleText>
                </a>
              </div>
            </div>

            {/* Col 5: Products */}
            <div>
              <h4 className="text-white font-bold text-base tracking-tight mb-2">
                <ScrambleText>{t('footer.products')}</ScrambleText>
              </h4>
              <div className="w-12 h-0.5 bg-[#E7651A] rounded-full mb-5" />
              <div className="flex flex-col gap-y-3.5 mb-6">
                <a
                  href="/products/compactdaq"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Package size={16} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>CompactDAQ</ScrambleText>
                </a>
                <a
                  href="/products/compactrio"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Cpu size={16} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>CompactRIO</ScrambleText>
                </a>
                <a
                  href="/products/pxi"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Layers size={16} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>PXI</ScrambleText>
                </a>
                <a
                  href="/services/technology"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-[#E7651A] transition-colors group text-[13px] xl:text-[13.5px] font-medium"
                >
                  <Sparkles size={16} className="text-[#8DABC8] group-hover:text-[#E7651A] transition-colors shrink-0" />
                  <ScrambleText>{t('footer.links.aiVision')}</ScrambleText>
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

          {/* GLOBAL OFFICES */}
          <div className="border-t border-b border-white/10 pt-12 pb-12 mb-8">
            <div className="flex items-center gap-2.5 mb-8">
              <MapPin size={16} className="text-[#E7651A]" />
              <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em]">
                <ScrambleText>{t('footer.globalOffices')}</ScrambleText>
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* India */}
              <div className="flex flex-col">
                <h5 className="text-white font-bold text-base tracking-tight mb-2.5">
                  <ScrambleText>India</ScrambleText>
                </h5>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded bg-white/15 text-white text-[11px] font-semibold border border-white/10">
                    <ScrambleText>Primary</ScrambleText>
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-white/10 text-slate-300 text-[11px] font-medium border border-white/5">
                    <ScrambleText>VEST Innovations — India Office</ScrambleText>
                  </span>
                </div>
                <p className="text-[13px] leading-relaxed text-[#8DABC8]">
                  <ScrambleText>Anthanathan Nagar, Mannivakkam, Chennai, Tamilnadu 600048</ScrambleText>
                </p>
              </div>

              {/* Mexico */}
              <div className="flex flex-col">
                <h5 className="text-white font-bold text-base tracking-tight mb-2.5">
                  <ScrambleText>Mexico</ScrambleText>
                </h5>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded bg-white/10 text-slate-300 text-[11px] font-medium border border-white/5">
                    <ScrambleText>VEST Innovations — Mexico Office</ScrambleText>
                  </span>
                </div>
                <p className="text-[13px] leading-relaxed text-[#8DABC8]">
                  <ScrambleText>Arroz #6734, Granjero, Ciudad Juárez, Chihuahua 32690</ScrambleText>
                </p>
              </div>

              {/* Canada */}
              <div className="flex flex-col">
                <h5 className="text-white font-bold text-base tracking-tight mb-2.5">
                  <ScrambleText>Canada</ScrambleText>
                </h5>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded bg-white/10 text-slate-300 text-[11px] font-medium border border-white/5">
                    <ScrambleText>VEST Innovations — Canada Office</ScrambleText>
                  </span>
                </div>
                <p className="text-[13px] leading-relaxed text-[#8DABC8]">
                  <ScrambleText>2600B John St, Markham, Ontario (ON) L3R 3W3</ScrambleText>
                </p>
              </div>

              {/* United States */}
              <div className="flex flex-col">
                <h5 className="text-white font-bold text-base tracking-tight mb-2.5">
                  <ScrambleText>United States</ScrambleText>
                </h5>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded bg-white/10 text-slate-300 text-[11px] font-medium border border-white/5">
                    <ScrambleText>VEST Innovations — US Office</ScrambleText>
                  </span>
                </div>
                <p className="text-[13px] leading-relaxed text-[#8DABC8]">
                  <ScrambleText>7080 Columbia Gateway Dr, Columbia, Maryland (MD) 21046-2132</ScrambleText>
                </p>
              </div>
            </div>
          </div>

          {/* COPYRIGHT & LEGAL */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-[10px] text-[#8DABC8]">
            <div>
              <ScrambleText>{t('footer.legal.copyright', { year: currentYear })}</ScrambleText>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-[#E7651A] transition-colors"><ScrambleText>{t('footer.legal.privacy')}</ScrambleText></Link>
              <Link href="/terms-and-conditions" className="hover:text-[#E7651A] transition-colors"><ScrambleText>{t('footer.legal.terms')}</ScrambleText></Link>
              <Link href="/return-policy" className="hover:text-[#E7651A] transition-colors"><ScrambleText>{t('footer.legal.returnPolicy')}</ScrambleText></Link>
              <Link href="/cookies" className="hover:text-[#E7651A] transition-colors"><ScrambleText>{t('footer.legal.cookies')}</ScrambleText></Link>
              <Link href="/sitemap" className="hover:text-[#E7651A] transition-colors"><ScrambleText>{t('footer.legal.sitemap')}</ScrambleText></Link>
            </div>
          </div>

        </div>

        {/* FUZZY CRITTERS INTERACTIVE ANIMATION */}
        <FuzzyCritters wordmark="VEST INNOVATIONS" />
      </ScrambleContext.Provider>
    </footer>
  );
}
