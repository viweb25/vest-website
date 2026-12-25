'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import Future from '@/components/about/Future';
import { useLenis } from '@/hooks/use-lenis';
import { SERVICES_DATA } from '@/data/servicesData';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';
import { ArrowDownRight, ArrowUpRight, Search, X } from 'lucide-react';

type ServiceCategoryId = 'all' | 'systems' | 'technology' | 'engineering';

interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategoryId, 'all'>;
  eyebrow: string;
  description: string;
  href: string;
  tags: string[];
}

const SYSTEMS_CORE: ServiceItem[] = [
  {
    id: 'labview-engineering',
    title: 'LabVIEW Engineering',
    category: 'systems',
    eyebrow: 'NI CERTIFIED ARCHITECTURE',
    description:
      'Modular DQMH & Actor Framework systems, FPGA real-time determinism, high-speed DAQ, and turnkey automated test stands.',
    href: '/services/labview-engineering',
    tags: ['NI LabVIEW', 'DQMH / Actor', 'FPGA & RT'],
  },
  {
    id: 'systems-automation',
    title: 'PLC & Industrial Automation',
    category: 'systems',
    eyebrow: 'FACTORY FLOOR & HMI',
    description:
      'Multi-brand PLC programming (Siemens, Rockwell, Omron), industrial SCADA dashboards, safety interlocking, and LabVIEW + AI control.',
    href: '/services/systems',
    tags: ['Siemens / Rockwell', 'HMI & SCADA', 'LabVIEW + AI'],
  },
];

const TECHNOLOGY_SERVICES: ServiceItem[] = [
  {
    id: 'technology-overview',
    title: 'Technology Solutions',
    category: 'technology',
    eyebrow: 'DIGITAL PLATFORMS',
    description:
      'End-to-end digital architecture combining custom software platforms, responsive web apps, mobile ecosystems, and cloud AI.',
    href: '/services/technology',
    tags: ['Full-Stack Web', 'Enterprise Apps', 'Cloud Systems'],
  },
  {
    id: 'website-development',
    title: 'Website Development',
    category: 'technology',
    eyebrow: 'WEB ENGINEERING',
    description:
      'High-speed corporate websites, interactive showcases, and B2B digital storefronts built with modern React & Next.js.',
    href: '/services/technology/website-development',
    tags: ['Next.js', 'React & TypeScript', 'Performance SEO'],
  },
  {
    id: 'software-development',
    title: 'Software Development',
    category: 'technology',
    eyebrow: 'ENTERPRISE SYSTEMS',
    description:
      'Custom ERP suites, operational workflow portals, database architectures, and tightly integrated internal software.',
    href: '/services/technology/software-development',
    tags: ['Custom ERP', 'REST & GraphQL', 'PostgreSQL'],
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    category: 'technology',
    eyebrow: 'IOS & ANDROID APPS',
    description:
      'Native and cross-platform mobile apps for field technicians, live order tracking, service management, and telemetry.',
    href: '/services/technology/mobile-app-development',
    tags: ['iOS & Android', 'Offline Sync', 'Live Telemetry'],
  },
  {
    id: 'cloud-ai',
    title: 'Cloud & AI Integration',
    category: 'technology',
    eyebrow: 'INFRASTRUCTURE & ML',
    description:
      'Scalable cloud backends, automated telemetry pipelines, predictive maintenance models, and intelligent workflow automation.',
    href: '/services/technology/cloud-ai',
    tags: ['AWS & Azure', 'Predictive AI', 'Data Pipelines'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & SEO',
    category: 'technology',
    eyebrow: 'GROWTH & ANALYTICS',
    description:
      'Technical search optimization, B2B lead generation campaigns, conversion analytics, and organic search visibility.',
    href: '/services/technology/digital-marketing',
    tags: ['Technical SEO', 'B2B Lead Gen', 'Analytics'],
  },
];

const ENGINEERING_SERVICES: ServiceItem[] = [
  {
    id: 'engineering-overview',
    title: 'Engineering Services',
    category: 'engineering',
    eyebrow: 'MULTIDISCIPLINARY CAD',
    description:
      'Coordinated structural, civil, and fabrication engineering deliverables tailored for industrial builds and global teams.',
    href: '/services/engineering',
    tags: ['BIM & CAD', 'AISC Standards', 'Global Delivery'],
  },
  {
    id: 'structural-engineering',
    title: 'Structural Engineering',
    category: 'engineering',
    eyebrow: '3D STEEL MODELING',
    description:
      'Structural steel detailing, connection calculations, erection drawings, and clash-free Tekla / BIM fabrication models.',
    href: '/services/structural-engineering',
    tags: ['Tekla Structures', 'Connection Design', 'Erection Plans'],
  },
  {
    id: 'civil-engineering',
    title: 'Civil Engineering',
    category: 'engineering',
    eyebrow: 'INFRASTRUCTURE DESIGN',
    description:
      'Site grading plans, industrial drainage layouts, foundation coordination, and construction-ready CAD documentation.',
    href: '/services/civil-engineering',
    tags: ['Civil 3D', 'Site Grading', 'Utility Layouts'],
  },
  {
    id: 'miscellaneous-steel-detailing',
    title: 'Miscellaneous Steel Detailing',
    category: 'engineering',
    eyebrow: 'SHOP DRAWINGS',
    description:
      'Detailed fabrication drawings for industrial stairs, access platforms, handrails, caged ladders, and pipe racks.',
    href: '/services/miscellaneous-steel-detailing',
    tags: ['Stairs & Rails', 'Platforms', 'Shop Packages'],
  },
  {
    id: 'bom-material-documentation',
    title: 'BOM & Material Documentation',
    category: 'engineering',
    eyebrow: 'PROCUREMENT SCHEDULES',
    description:
      'Traceable bills of materials, structural steel quantity take-offs, bolt lists, and mill-ready cutting schedules.',
    href: '/services/bom-material-documentation',
    tags: ['Material Take-Off', 'Bolt Lists', 'KSS / NC Files'],
  },
];

const DIVISION_META: Array<{
  id: Exclude<ServiceCategoryId, 'all'>;
  index: string;
  shortTitle: string;
  label: string;
  title: string;
  accent: string;
  subtitle: string;
  overviewHref: string;
  overviewLabel: string;
}> = [
  {
    id: 'systems',
    index: '01',
    shortTitle: 'Systems & LabVIEW',
    label: 'SYSTEMS & INDUSTRIAL AUTOMATION',
    title: 'LabVIEW, Test Systems &',
    accent: 'Industrial Control',
    subtitle:
      'Deterministic automated test equipment, NI PXI / CompactRIO hardware integration, PLC automation, and real-time AI vision inspection.',
    overviewHref: '/services/labview-engineering',
    overviewLabel: 'LabVIEW Overview',
  },
  {
    id: 'technology',
    index: '02',
    shortTitle: 'Technology & Digital',
    label: 'TECHNOLOGY & DIGITAL PLATFORMS',
    title: 'Software, Web, Mobile &',
    accent: 'Cloud AI Systems',
    subtitle:
      'Production-grade digital products engineered to connect operations, customers, and analytics dashboards across every device.',
    overviewHref: '/services/technology',
    overviewLabel: 'Technology Hub',
  },
  {
    id: 'engineering',
    index: '03',
    shortTitle: 'Engineering & Detailing',
    label: 'ENGINEERING & DETAILING',
    title: 'Structural, Civil &',
    accent: 'Steel Detailing',
    subtitle:
      'Fabrication-ready 3D structural models, civil layouts, shop drawings, and complete material take-off documentation.',
    overviewHref: '/services/engineering',
    overviewLabel: 'Engineering Hub',
  },
];

export default function ServicesPage() {
  useLenis();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryId>('all');
  const [query, setQuery] = useState('');

  const allServices = useMemo<ServiceItem[]>(() => {
    const specializedSystems: ServiceItem[] = Object.values(SERVICES_DATA).map((service) => {
      const frameworks = (service.technologies?.frameworks || [])
        .map((t) => t.replace(/\s*\(.*?\)\s*/g, '').trim())
        .filter(Boolean)
        .slice(0, 3);

      return {
        id: service.slug,
        title: `${service.hero.title} ${service.hero.titleAccent}`.trim(),
        category: 'systems',
        eyebrow: (service.hero.eyebrow || 'LABVIEW & TEST SYSTEMS').toUpperCase(),
        description: service.hero.description || service.meta.description,
        href: `/services/${service.slug}`,
        tags: frameworks.length > 0 ? frameworks : ['LabVIEW', 'NI Hardware', 'Automation'],
      };
    });

    return [
      ...SYSTEMS_CORE,
      ...specializedSystems,
      ...TECHNOLOGY_SERVICES,
      ...ENGINEERING_SERVICES,
    ];
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredServices = useMemo(() => {
    return allServices.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!normalizedQuery) return true;
      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.eyebrow.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [allServices, selectedCategory, normalizedQuery]);

  const activeGroups = useMemo(() => {
    return DIVISION_META.filter((g) => selectedCategory === 'all' || g.id === selectedCategory)
      .map((g) => ({
        ...g,
        items: filteredServices.filter((item) => item.category === g.id),
      }))
      .filter((g) => g.items.length > 0);
  }, [filteredServices, selectedCategory]);

  return (
    <div className="min-h-screen bg-white text-[#0B2340] font-sans flex flex-col">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-36">
        {/* Top Typographic Hero */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-12 sm:mb-16">
          <div className="pb-10 border-b border-slate-200">
            <div className="flex items-center gap-3 mb-4">
            
              <span className="font-mono text-xs font-extrabold uppercase tracking-[0.22em] text-[#E7651A]">
                VEST SERVICE CAPABILITIES
              </span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-black text-[#0B2340] tracking-[-0.035em] leading-[1.03] mb-5">
                  Precision Engineering,{' '}
                  <span className="text-[#E7651A]">Automation &amp; Software</span>
                </h1>
                <p className="text-[#536578] text-base sm:text-lg leading-relaxed max-w-2xl">
                  Browse our complete engineering directory across industrial test systems, LabVIEW architectures, full-stack software, and structural steel detailing.
                </p>
              </div>

              <div className="flex items-center gap-8 shrink-0">
                <div>
                  <p className="font-mono text-3xl sm:text-4xl font-black text-[#0B2340]">
                    {String(allServices.length).padStart(2, '0')}
                  </p>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mt-0.5">
                    Service Lines
                  </p>
                </div>
                <div className="h-11 w-px bg-slate-200" />
                <div>
                  <p className="font-mono text-3xl sm:text-4xl font-black text-[#E7651A]">03</p>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mt-0.5">
                    Core Divisions
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Architectural Division Switcher Blocks (Pure Typography, Zero Images) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8">
            {DIVISION_META.map((div) => {
              const count = allServices.filter((s) => s.category === div.id).length;
              const isSelected = selectedCategory === div.id;
              return (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => setSelectedCategory(isSelected ? 'all' : div.id)}
                  className={`group text-left p-6 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#0B2340] border-[#0B2340] text-white shadow-lg shadow-[#0B2340]/15'
                      : 'bg-[#F8FAFC] border-slate-200/90 hover:bg-white hover:border-[#E7651A]/60 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`font-mono text-xs font-black tracking-widest ${
                        isSelected ? 'text-[#E7651A]' : 'text-[#E7651A]'
                      }`}
                    >
                      {div.index} // DIVISION
                    </span>
                    <span
                      className={`font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-white/15 text-white'
                          : 'bg-white border border-slate-200 text-[#0B2340]'
                      }`}
                    >
                      {count} Services
                    </span>
                  </div>
                  <div>
                    <h2
                      className={`font-display text-lg sm:text-xl font-black tracking-tight mb-1.5 ${
                        isSelected ? 'text-white' : 'text-[#0B2340] group-hover:text-[#E7651A]'
                      } transition-colors`}
                    >
                      {div.shortTitle}
                    </h2>
                    <p
                      className={`text-xs sm:text-[13px] leading-relaxed line-clamp-2 ${
                        isSelected ? 'text-slate-300' : 'text-[#536578]'
                      }`}
                    >
                      {div.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Filter Pills + Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-7">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer border ${
                  selectedCategory === 'all'
                    ? 'bg-[#E7651A] border-[#E7651A] text-white'
                    : 'bg-white border-slate-200 text-[#0B2340] hover:border-[#E7651A]/60'
                }`}
              >
                Show All ({allServices.length})
              </button>
              {DIVISION_META.map((tab) => {
                const count = allServices.filter((s) => s.category === tab.id).length;
                const active = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#0B2340] border-[#0B2340] text-white'
                        : 'bg-white border-slate-200 text-[#0B2340] hover:border-[#E7651A]/60 hover:text-[#E7651A]'
                    }`}
                  >
                    {tab.shortTitle} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by service, stack or keyword..."
                className="w-full pl-10 pr-9 py-2.5 rounded-full border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-[#E7651A] focus:outline-none text-sm text-[#0B2340] placeholder:text-slate-400 transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B2340] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Two-Column Sticky Split Directory (Left Sticky Header + Right Interactive Rows) */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-20 sm:space-y-24 pb-20 sm:pb-28">
          {activeGroups.length === 0 ? (
            <div className="py-16 text-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/50">
              <p className="text-lg font-bold text-[#0B2340] mb-2">
                No services match &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E7651A] text-white text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            activeGroups.map((group) => (
              <section key={group.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
                {/* Left Sticky Division Summary */}
                <div className="lg:col-span-4 lg:sticky lg:top-28">
                  <div className="inline-flex items-center gap-2.5 font-mono text-xs font-black uppercase tracking-[0.2em] text-[#E7651A] mb-3">
                    <span>{group.index}</span>
                    <span className="w-5 h-px bg-[#E7651A]/50" />
                    <span>{group.label}</span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-black text-[#0B2340] tracking-tight leading-[1.08] mb-4">
                    {group.title}{' '}
                    <span className="text-[#E7651A] block sm:inline">{group.accent}</span>
                  </h2>

                  <p className="text-[#536578] text-sm sm:text-base leading-relaxed mb-6">
                    {group.subtitle}
                  </p>

                  <Link
                    href={group.overviewHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0B2340] text-[#0B2340] hover:bg-[#0B2340] hover:text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
                  >
                    <span>{group.overviewLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Right Interactive Architectural Ledger Rows */}
                <div className="lg:col-span-8 border-t border-b border-slate-200 divide-y divide-slate-200">
                  {group.items.map((item, idx) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-5 py-6 sm:py-7 px-3 sm:px-5 hover:bg-[#F8FAFC] transition-colors duration-200"
                    >
                      {/* Expanding Left Orange Rail */}
                      <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#E7651A] scale-y-0 group-hover:scale-y-100 origin-center transition-transform duration-300" />

                      <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                        <span className="font-mono text-xs sm:text-sm font-black text-slate-300 group-hover:text-[#E7651A] transition-colors pt-1 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>

                        <div className="min-w-0">
                          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#E7651A] mb-1">
                            {item.eyebrow}
                          </p>
                          <h3 className="font-display text-lg sm:text-[22px] font-black text-[#0B2340] group-hover:text-[#E7651A] tracking-tight leading-snug mb-1.5 transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-[#536578] text-sm leading-relaxed max-w-2xl mb-3">
                            {item.description}
                          </p>

                          {/* Concise Technical Stack Tags */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 group-hover:bg-orange-50 group-hover:text-[#0B2340] transition-colors"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B2340] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 hidden md:inline">
                          Explore
                        </span>
                        <ArrowDownRight className="w-5 h-5 text-[#0B2340] opacity-0 -translate-x-1.5 -translate-y-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 transition-all duration-200" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>

        {/* Future CTA Section */}
        <Future />
      </main>

      <Footer />
    </div>
  );
}
