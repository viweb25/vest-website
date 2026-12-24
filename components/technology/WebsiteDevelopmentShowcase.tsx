'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  AppWindow,
  ArrowUpRight,
  Award,
  BarChart3,
  Bell,
  Bluetooth,
  Briefcase,
  Building2,
  Cloud,
  Database,
  Download,
  Factory,
  Globe,
  Layers,
  MapPin,
  Monitor,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Star,
  Tablet,
  TrendingUp,
  UserCircle,
  Users,
  type LucideIcon,
} from 'lucide-react';

interface CapabilityItem {
  name: string;
  shortDesc: string;
  icon: LucideIcon;
}

interface StatMetric {
  value: string;
  label: string;
  icon: LucideIcon;
  toneClass: string;
}

interface BuildFeatureRow {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  toneClass: string;
}

interface BentoStageData {
  id: string;
  headline: string;
  summary: string;
  summaryExtra: string;
  capabilities: CapabilityItem[];
  performanceTitle: string;
  metrics: StatMetric[];
  kanbanPrimary: {
    title: string;
    tags: { label: string; toneClass: string }[];
    meta: string;
  };
  kanbanSecondary: {
    title: string;
    tag: string;
  };
  kanbanReviews: {
    label: string;
    stars: number;
  }[];
  whatWeBuild: BuildFeatureRow[];
  primaryCta: { label: string; href: string };
  imageSrc: string;
  imageAlt: string;
}

const BENTO_STAGES: BentoStageData[] = [
  {
    id: 'website-development',
    headline: 'Websites that drive business.',
    summary:
      'Modern, SEO-engineered websites tailored for page-one search rankings and enterprise lead generation. Every site ships with semantic HTML, structured JSON-LD schema markup, clean URL architecture, mobile-first Google indexing, sub-second Core Web Vitals speed, CMS publishing, and cloud CDN reliability.',
    summaryExtra:
      'From flagship corporate platforms and B2B distributor portals to custom web applications and headless e-commerce, our sites pair conversion-focused UX with live CRM/ERP API sync so every organic visit turns into measurable business growth.',
    capabilities: [
      { name: 'Corporate Websites', shortDesc: 'Professional websites for your brand', icon: Monitor },
      { name: 'Responsive Design', shortDesc: 'Perfect on all devices', icon: Smartphone },
      { name: 'Engineering Websites', shortDesc: 'Industry-focused web solutions', icon: Building2 },
      { name: 'SEO', shortDesc: 'Higher visibility, more customers', icon: TrendingUp },
      { name: 'B2B Websites', shortDesc: 'Scalable platforms for business growth', icon: Users },
      { name: 'API Integration', shortDesc: 'Seamless third-party integration', icon: Settings },
      { name: 'E-Commerce', shortDesc: 'Feature-rich online stores', icon: ShoppingCart },
      { name: 'CMS', shortDesc: 'Easy content management', icon: Database },
      { name: 'Web Applications', shortDesc: 'Custom web applications for your needs', icon: AppWindow },
      { name: 'Cloud Deployment', shortDesc: 'Secure, scalable and reliable', icon: Cloud },
    ],
    performanceTitle: 'Web performance',
    metrics: [
      { value: '100+', label: 'Projects built', icon: Globe, toneClass: 'bg-[#C2410C] text-white' },
      { value: '4.9 ★', label: 'Client rating', icon: Star, toneClass: 'bg-amber-400/90 text-[#0B2340]' },
      {
        value: '98%',
        label: 'Client retention',
        icon: ShieldCheck,
        toneClass: 'bg-emerald-600 text-white',
      },
      { value: '30+', label: 'Industries served', icon: Award, toneClass: 'bg-[#0F4C5C] text-white' },
    ],
    kanbanPrimary: {
      title: 'Technical SEO & Schema',
      tags: [
        { label: 'Next.js', toneClass: 'bg-sky-100 text-sky-800' },
        { label: 'JSON-LD', toneClass: 'bg-emerald-100 text-emerald-800' },
      ],
      meta: '99 Core Web Vitals',
    },
    kanbanSecondary: {
      title: 'Headless CMS & ERP',
      tag: 'Edge CDN',
    },
    kanbanReviews: [
      { label: 'Crawl & Sitemaps', stars: 5 },
      { label: 'CRM API Sync', stars: 4 },
    ],
    whatWeBuild: [
      {
        title: 'Corporate & B2B sites',
        subtitle: 'Conversion-focused flagship platforms',
        icon: Monitor,
        toneClass: 'bg-[#C2410C] text-white',
      },
      {
        title: 'Technical SEO & Schema',
        subtitle: 'Structured metadata for page-one rank',
        icon: Search,
        toneClass: 'bg-[#0F4C5C] text-white',
      },
      {
        title: 'Web applications',
        subtitle: 'Fast Next.js portals & live dashboards',
        icon: AppWindow,
        toneClass: 'bg-emerald-600 text-white',
      },
      {
        title: 'E-Commerce & CMS',
        subtitle: 'Catalog checkouts & easy publishing',
        icon: ShoppingCart,
        toneClass: 'bg-indigo-700 text-white',
      },
      {
        title: 'Cloud & API integration',
        subtitle: 'Automated CRM, ERP & edge hosting',
        icon: Cloud,
        toneClass: 'bg-purple-700 text-white',
      },
    ],
    primaryCta: {
      label: 'Discuss Project',
      href: '/contact?topic=Website+Development+%26+SEO',
    },
    imageSrc: '/images/technology/bento-web-seo-orange.jpg',
    imageAlt: 'SEO-engineered web development and analytics architecture on orange backdrop',
  },
  {
    id: 'mobile-app-development',
    headline: 'Apps that connect users.',
    summary:
      'Native Android, iOS, and cross-platform Flutter / React Native mobile applications engineered for commercial and industrial teams. Every release delivers 60fps responsive UI, biometric SSO authentication, offline-first field synchronization, rugged tablet support, BLE/barcode scanning, and real-time MQTT/REST machine control right from your pocket.',
    summaryExtra:
      'Whether equipping plant technicians with rugged offline service tools or launching customer self-service portals on Google Play and the Apple App Store, each build ships with automated CI/CD updates, crash-free telemetry, and zero-trust API security.',
    capabilities: [
      { name: 'Android Apps', shortDesc: 'Native performance for Android', icon: Smartphone },
      { name: 'iOS Applications', shortDesc: 'Premium experience for Apple', icon: Tablet },
      { name: 'Cross-Platform', shortDesc: 'Write once, deploy everywhere', icon: Layers },
      { name: 'Industrial Mobile', shortDesc: 'Rugged device compatibility', icon: Factory },
      { name: 'Business Apps', shortDesc: 'Internal tooling on the go', icon: Briefcase },
      { name: 'Field Service', shortDesc: 'Offline-first capabilities', icon: MapPin },
      { name: 'Customer Portals', shortDesc: 'Direct engagement channels', icon: UserCircle },
    ],
    performanceTitle: 'App performance',
    metrics: [
      { value: '1M+', label: 'Downloads', icon: Download, toneClass: 'bg-[#C2410C] text-white' },
      { value: '4.8 ★', label: 'Store score', icon: Star, toneClass: 'bg-amber-400/90 text-[#0B2340]' },
      {
        value: '99%',
        label: 'Crash-free',
        icon: ShieldCheck,
        toneClass: 'bg-emerald-600 text-white',
      },
      { value: 'iOS / Android', label: 'Platforms', icon: Smartphone, toneClass: 'bg-[#0F4C5C] text-white' },
    ],
    kanbanPrimary: {
      title: 'Push notifications',
      tags: [
        { label: 'iOS', toneClass: 'bg-sky-100 text-sky-800' },
        { label: 'Android', toneClass: 'bg-emerald-100 text-emerald-800' },
      ],
      meta: 'In 2 days',
    },
    kanbanSecondary: {
      title: 'Offline sync',
      tag: 'Backend',
    },
    kanbanReviews: [
      { label: 'Store listing', stars: 5 },
      { label: 'Bluetooth pairing', stars: 4 },
    ],
    whatWeBuild: [
      {
        title: 'Mobile apps',
        subtitle: 'Custom apps for iOS and Android',
        icon: Smartphone,
        toneClass: 'bg-[#C2410C] text-white',
      },
      {
        title: 'Offline sync',
        subtitle: 'Keeps working without a connection',
        icon: RefreshCw,
        toneClass: 'bg-[#0F4C5C] text-white',
      },
      {
        title: 'Push notifications',
        subtitle: 'Timely updates that bring users back',
        icon: Bell,
        toneClass: 'bg-emerald-600 text-white',
      },
      {
        title: 'Device connectivity',
        subtitle: 'Bluetooth and Wi-Fi integration',
        icon: Bluetooth,
        toneClass: 'bg-indigo-700 text-white',
      },
      {
        title: 'Analytics dashboards',
        subtitle: 'Clear views of usage and performance',
        icon: BarChart3,
        toneClass: 'bg-purple-700 text-white',
      },
    ],
    primaryCta: {
      label: 'Discuss Project',
      href: '/contact?topic=Mobile+App+Development',
    },
    imageSrc: '/images/technology/bento-mobile-apps-orange.jpg',
    imageAlt: 'Connected mobile app and robotics telemetry interface on orange backdrop',
  },
];

/**
 * Interactive multi-layer studio collage matching the target layout:
 * Reacts smoothly with 3D tilt + differential layer parallax when pointing the mouse.
 */
function InteractiveStageCollage({
  stage,
  shouldReduceMotion,
}: {
  stage: BentoStageData;
  shouldReduceMotion: boolean | null;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 18, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 18, mass: 0.5 });

  // Differential depth parallax transforms on hover movement
  const kanbanX = useTransform(smoothX, [-1, 1], [7, -7]);
  const kanbanY = useTransform(smoothY, [-1, 1], [6, -6]);
  const tiltY = useTransform(smoothX, [-1, 1], [-3, 3]);
  const tiltX = useTransform(smoothY, [-1, 1], [3, -3]);

  const perfX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const perfY = useTransform(smoothY, [-1, 1], [-10, 10]);

  const artX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const artY = useTransform(smoothY, [-1, 1], [12, -12]);

  const listX = useTransform(smoothX, [-1, 1], [16, -16]);
  const listY = useTransform(smoothY, [-1, 1], [-14, 14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1100 }}
      className="relative w-full h-[465px] sm:h-[505px] overflow-visible select-none p-2 sm:p-3"
    >
      {/* Center-Back Kanban Board Layer (enlarged & unobstructed between Performance and What We Build) */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { x: kanbanX, y: kanbanY, rotateX: tiltX, rotateY: tiltY }
        }
        className="relative ml-[145px] sm:ml-[196px] xl:ml-[216px] mr-2 sm:mr-[96px] xl:mr-[106px] mt-6 rounded-xl bg-white border border-slate-200/90 hover:border-[#E7651A]/60 shadow-[0_16px_38px_rgba(11,35,64,0.08)] p-3.5 sm:p-4 z-10 transition-colors duration-200"
      >
        <div className="grid grid-cols-2 gap-3.5">
          {/* In Progress Column */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-[#0B2340] mb-2">
              <span>In progress</span>
              <span className="text-slate-400">3</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden flex mb-3">
              <div className="w-1/3 bg-emerald-600" />
              <div className="w-1/2 bg-[#E7651A]" />
            </div>

            <div className="space-y-2.5">
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -3, x: 2, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="rounded-lg border border-slate-200/90 hover:border-[#E7651A] hover:bg-[#FFF8F3] hover:shadow-[0_6px_16px_rgba(231,101,26,0.14)] p-3 bg-white transition-colors duration-150 cursor-pointer"
              >
                <p className="text-[11px] font-bold text-[#0B2340]">
                  {stage.kanbanPrimary.title}
                </p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {stage.kanbanPrimary.tags.map((t) => (
                    <span
                      key={t.label}
                      className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${t.toneClass}`}
                    >
                      {t.label}
                    </span>
                  ))}
                </div>
                <p className="text-[9px] text-slate-400 mt-1.5">
                  {stage.kanbanPrimary.meta}
                </p>
              </motion.div>

              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -3, x: 2, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="rounded-lg border border-slate-200/90 hover:border-[#E7651A] hover:bg-[#FFF8F3] hover:shadow-[0_6px_16px_rgba(231,101,26,0.14)] p-3 bg-white transition-colors duration-150 cursor-pointer"
              >
                <p className="text-[11px] font-bold text-[#0B2340]">
                  {stage.kanbanSecondary.title}
                </p>
                <span className="inline-block mt-1.5 text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#FFF4ED] text-[#E7651A]">
                  {stage.kanbanSecondary.tag}
                </span>
              </motion.div>
            </div>
          </div>

          {/* To Review Column */}
          <div>
            <div className="text-xs font-bold text-[#0B2340] mb-2">To review</div>
            <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden flex mb-3">
              <div className="w-2/3 bg-emerald-600" />
            </div>

            {/* Wireframe Screen Miniatures (Tall Phone Mockups) */}
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -3, x: 2, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="rounded-lg border border-slate-200/90 hover:border-[#E7651A] hover:bg-[#FFF8F3] hover:shadow-[0_6px_16px_rgba(231,101,26,0.14)] p-3 bg-white mb-2.5 transition-colors duration-150 cursor-pointer"
            >
              <p className="text-[10px] font-bold text-[#0B2340] mb-2">
                {stage.id === 'website-development' ? 'Page screens' : 'App screens'}
              </p>
              <div className="grid grid-cols-3 gap-1.5 h-16">
                <div className="rounded border border-[#0B2340]/75 p-1 flex flex-col gap-1 bg-white">
                  <div className="h-4 rounded-sm bg-[#E7651A]" />
                  <div className="h-1.5 rounded-sm bg-slate-200" />
                  <div className="h-1.5 rounded-sm bg-slate-200 w-2/3" />
                </div>
                <div className="rounded border border-[#0B2340]/75 p-1 flex flex-col justify-between bg-white">
                  <div className="h-4 rounded-sm bg-[#FED7AA]" />
                  <div className="h-2.5 rounded-full bg-[#E7651A]" />
                </div>
                <div className="rounded border border-[#0B2340]/75 p-1 flex flex-col justify-between bg-white">
                  <div className="h-3 rounded-sm bg-slate-200" />
                  <div className="h-2 rounded-sm bg-slate-100" />
                  <div className="h-3 rounded-sm bg-[#E7651A]" />
                </div>
              </div>
            </motion.div>

            <div className="space-y-2">
              {stage.kanbanReviews.map((rev) => (
                <motion.div
                  key={rev.label}
                  whileHover={shouldReduceMotion ? undefined : { y: -2, x: 2, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="rounded-md border border-slate-200/90 hover:border-[#E7651A] hover:bg-[#FFF8F3] hover:shadow-[0_4px_12px_rgba(231,101,26,0.12)] px-2.5 py-2 flex items-center justify-between text-[9.5px] font-semibold text-[#0B2340] bg-white transition-colors duration-150 cursor-pointer"
                >
                  <span className="truncate">{rev.label}</span>
                  <span className="text-[#E7651A] tracking-tighter ml-1">
                    {'★'.repeat(rev.stars)}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Top-Left Floating Metrics Card */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: perfX, y: perfY }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="absolute top-4 left-2.5 sm:left-3.5 w-[185px] sm:w-[205px] xl:w-[222px] rounded-xl bg-white border border-slate-200/90 hover:border-[#E7651A] shadow-[0_18px_40px_rgba(11,35,64,0.14)] p-3.5 z-30 transition-colors duration-200"
      >
        <p className="text-xs font-extrabold text-[#0B2340] mb-2.5">
          {stage.performanceTitle}
        </p>
        <div className="space-y-1.5">
          {stage.metrics.map((m) => {
            const MetricIcon = m.icon;
            return (
              <motion.div
                key={m.label}
                whileHover={shouldReduceMotion ? undefined : { x: 4, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                className="flex items-center justify-between rounded-lg border border-transparent hover:border-[#E7651A] hover:bg-[#FFF4ED] hover:shadow-[0_4px_12px_rgba(231,101,26,0.12)] px-2 py-1.5 transition-colors duration-150 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 rounded-md flex items-center justify-center ${m.toneClass}`}
                  >
                    <MetricIcon className="w-3.5 h-3.5" strokeWidth={2.2} />
                  </span>
                  <span className="text-[11px] font-medium text-slate-600">
                    {m.label}
                  </span>
                </div>
                <span className="text-[11.5px] font-extrabold text-[#0B2340]">
                  {m.value}
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Bottom-Left Floating Orange Artwork Card */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: artX, y: artY }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
        className="absolute top-[258px] sm:top-[276px] left-2.5 sm:left-3.5 w-[235px] sm:w-[265px] xl:w-[290px] aspect-[16/9.2] rounded-xl bg-white border border-slate-200/80 hover:border-[#E7651A] p-1.5 shadow-[0_22px_45px_rgba(11,35,64,0.18)] z-40 overflow-hidden transition-colors duration-200"
      >
        <div className="relative w-full h-full rounded-lg overflow-hidden bg-[#E7651A]">
          <Image
            src={stage.imageSrc}
            alt={stage.imageAlt}
            fill
            sizes="300px"
            quality={95}
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* Right Floating "What we build" Feature List Card */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: listX, y: listY }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 240, damping: 20 }}
        className="hidden sm:block absolute bottom-3.5 right-2.5 sm:right-3.5 w-[225px] xl:w-[248px] rounded-xl bg-white border border-slate-200/90 hover:border-[#E7651A] shadow-[0_24px_55px_rgba(11,35,64,0.16)] p-3.5 sm:p-4 z-30 transition-colors duration-200"
      >
        <p className="text-xs font-extrabold text-[#0B2340] mb-2.5">
          What we build
        </p>
        <div className="space-y-1.5">
          {stage.whatWeBuild.map((feat) => {
            const FeatIcon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                whileHover={shouldReduceMotion ? undefined : { x: 4, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                className="flex items-start gap-2.5 rounded-lg border border-transparent hover:border-[#E7651A] hover:bg-[#FFF4ED] hover:shadow-[0_4px_12px_rgba(231,101,26,0.12)] px-2 py-1.5 transition-colors duration-150 cursor-pointer"
              >
                <span
                  className={`w-6.5 h-6.5 p-1.5 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${feat.toneClass}`}
                >
                  <FeatIcon className="w-3.5 h-3.5" strokeWidth={2.1} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#0B2340] leading-tight">
                    {feat.title}
                  </p>
                  <p className="text-[10px] text-slate-500 leading-snug mt-0.5">
                    {feat.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

function BentoGridCardView({
  stage,
  shouldReduceMotion,
}: {
  stage: BentoStageData;
  shouldReduceMotion: boolean | null;
}) {
  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* ═══════════════════════════════════════════════════════════════════
          LEFT HALF (5 cols): HEADER + BOXLESS CAPABILITY LIST
      ═══════════════════════════════════════════════════════════════════ */}
      <div className="lg:col-span-5 flex flex-col justify-start gap-5">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-4xl xl:text-[2.75rem] font-extrabold tracking-tight text-[#0B2340] leading-[1.08]">
            {stage.headline}
          </h2>

          <p className="text-[14.5px] text-slate-600 leading-relaxed max-w-xl">
            {stage.summary}
          </p>

          <p className="text-[14.5px] text-slate-600 leading-relaxed max-w-xl">
            {stage.summaryExtra}
          </p>
        </div>

        {/* Boxless 2-Column Capability Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3">
          {stage.capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.name}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min(idx * 0.035, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={`/contact?topic=${encodeURIComponent(cap.name)}`}
                  className="group py-1 flex items-center gap-3 transition-transform duration-200 hover:translate-x-0.5"
                >
                  <div className="w-6 h-6 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Icon className="w-[18px] h-[18px] text-[#E7651A]" strokeWidth={1.9} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-[#0B2340] group-hover:text-[#E7651A] leading-tight transition-colors truncate">
                      {cap.name}
                    </div>
                    <div className="text-[11.5px] text-slate-500 leading-snug truncate">
                      {cap.shortDesc}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Bottom Action Strip */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <Link
            href={stage.primaryCta.href}
            className="inline-flex items-center gap-2 rounded-full bg-[#111827] hover:bg-[#E7651A] text-white text-xs font-bold px-5 py-2.5 shadow-sm transition-colors"
          >
            {stage.primaryCta.label}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F4F6] hover:bg-slate-200/80 text-[#0B2340] text-xs font-bold px-4 py-2.5 transition-colors"
          >
            Custom Architecture &amp; Delivery
          </Link>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          RIGHT HALF (7 cols): ENLARGED INTERACTIVE MOUSE-PARALLAX COLLAGE
      ═══════════════════════════════════════════════════════════════════ */}
      <div className="lg:col-span-7">
        <InteractiveStageCollage
          stage={stage}
          shouldReduceMotion={shouldReduceMotion}
        />
      </div>
    </div>
  );
}

export default function WebsiteDevelopmentShowcase() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const nextIdx = latest < 0.48 ? 0 : 1;
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const scrollToStage = (index: number) => {
    if (!trackRef.current || typeof window === 'undefined') return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = trackRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) {
      setActiveIndex(index);
      return;
    }
    const targetProgress = index === 0 ? 0.08 : 0.88;
    window.scrollTo({
      top: trackTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
    setActiveIndex(index);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const jumpFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'mobile-app-development' && window.innerWidth >= 1024) {
        setTimeout(() => scrollToStage(1), 80);
      } else if (hash === 'website-development' && window.innerWidth >= 1024) {
        setTimeout(() => scrollToStage(0), 80);
      }
    };
    jumpFromHash();
    window.addEventListener('hashchange', jumpFromHash);
    return () => window.removeEventListener('hashchange', jumpFromHash);
  }, []);

  const activeStage = BENTO_STAGES[activeIndex];

  return (
    <div
      id="website-development"
      ref={trackRef}
      className="scroll-mt-24 relative lg:h-[220vh]"
    >
      <span id="mobile-app-development" className="sr-only" aria-hidden="true" />

      {/* Desktop (lg+): Sticky Bento Grid switching Websites & SEO -> Mobile Apps on scroll */}
      <div className="hidden lg:block lg:sticky lg:top-[84px] py-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <BentoGridCardView
              stage={activeStage}
              shouldReduceMotion={shouldReduceMotion}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile & Tablet (< lg): Both Showcases Stacked Sequentially */}
      <div className="lg:hidden space-y-16 py-4">
        {BENTO_STAGES.map((stage) => (
          <BentoGridCardView
            key={stage.id}
            stage={stage}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>
    </div>
  );
}
