"use client"

import React from 'react'
import { Search, ChevronDown, X, Bookmark, Plus, Cpu, Code } from 'lucide-react'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import Navbar from '@/components/site/Navbar'
import Footer from '@/components/site/Footer'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { trackProductInteraction } from '@/lib/analytics'

const productsData = [
  {
    id: "ai-vision-tester",
    title: "AI Vision PCB Tester",
    subtitle: "Inline Automated Optical & AI Inspection",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "/products/ai-vision-tester",
    tags: ["Hardware", "AI Vision", "LabVIEW"],
    imageMock: (
      <img src="/ai-vision-pcb-inspection-station.jpg" alt="AI Vision PCB Inspection Tester evaluating an assembled circuit board by VEST Innovations" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "ecu-functional-tester",
    title: "ECU Functional Tester",
    subtitle: "Black-Box Automotive & EV Module Validation",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "/products/ecu-functional-tester",
    tags: ["Hardware", "Automotive ATE", "LabVIEW"],
    imageMock: (
      <img src="/automotive-ecu-functional-tester-rack.jpg" alt="ECU Functional Tester rack connected to a sealed automotive control module by VEST Innovations" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "end-of-line-tester",
    title: "End-of-Line (EOL) Tester",
    subtitle: "High-Throughput PCBA & Unit Verification",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "/products/end-of-line-tester",
    tags: ["Hardware", "Production ATE", "NI TestStand"],
    imageMock: (
      <img src="/pcba-end-of-line-eol-test-station.jpg" alt="End-of-Line PCBA spring-pin test station by VEST Innovations" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "radio-frequency-tester",
    title: "Radio Frequency (RF) Tester",
    subtitle: "Shielded Wireless & Telematics Validation",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "/products/radio-frequency-tester",
    tags: ["Hardware", "RF & Wireless ATE", "LabVIEW"],
    imageMock: (
      <img src="/shielded-rf-test-chamber-ate.jpg" alt="Shielded Radio Frequency RF test chamber and analyzer setup by VEST Innovations" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "vehicle-test-bench",
    title: "Vehicle Test Bench",
    subtitle: "Multi-Subsystem Harness & Load Integration",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "/products/vehicle-test-bench",
    tags: ["Hardware", "HIL & Bench ATE", "CAN / LIN"],
    imageMock: (
      <img src="/automotive-vehicle-subsystem-test-bench.jpg" alt="Modular Automotive Vehicle Test Bench with ECU harness breakout panels by VEST Innovations" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "compactdaq",
    title: "CompactDAQ",
    subtitle: "Modular Data Acquisition",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "/products/compactdaq",
    tags: ["Hardware", "Modular DAQ", "LabVIEW"],
    imageMock: (
      <img src="/CompactDAQ and LabVIEW Monitoring Setup.png" alt="CompactDAQ" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "compactrio",
    title: "CompactRIO",
    subtitle: "Distributed Measurement and Control",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "/products/compactrio",
    tags: ["Hardware", "Embedded RT & FPGA", "LabVIEW"],
    imageMock: (
      <img src="/CompactRIO with LabVIEW Real-Time Control.png" alt="CompactRIO" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "pxi",
    title: "PXI",
    subtitle: "High-Performance Test",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "/products/pxi",
    tags: ["Hardware", "High-Speed Test", "LabVIEW"],
    imageMock: (
      <img src="/PXI Test System LabVIEW Dashboard.png" alt="PXI" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "labview-suite",
    title: "LabVIEW+ Suite",
    subtitle: "Automated Test System Development Software",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "/products/labview-suite",
    tags: ["Software", "Development Suite", "LabVIEW"],
    imageMock: (
      <img src="/Lab Monitor_ Reflective Lab Workspace.png" alt="LabVIEW+ Suite" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "teststand",
    title: "NI TestStand",
    subtitle: "Automated Test Management & Execution Platform",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "/products/teststand",
    tags: ["Software", "NI TestStand", "Automation"],
    imageMock: (
      <img src="/NI TestStand Laptop Workstation.png" alt="NI TestStand Automated Test Management & Execution Platform Workstation" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "cellpulse-eol",
    title: "CellPulse EOL",
    subtitle: "Automated Battery Cell Validation Bench",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "/products/cellpulse-eol",
    tags: ["Hardware", "Battery ATE", "LabVIEW"],
    imageMock: (
      <img src="/CellPulse EOL Battery Validation Bench.jpg" alt="CellPulse EOL Automated Battery Cell Validation Bench by VEST Innovations" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "erp",
    title: "VEST ERP",
    subtitle: "Enterprise Business Platform",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png", // Or a default avatar
    featured: true,
    liveLink: "#",
    tags: ["Software", "Enterprise", "SaaS"],
    imageMock: (
      <img src="/erp.png" alt="VEST ERP" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "repairsync",
    title: "RepairSync",
    subtitle: "Mobile Phone Repair Shop Software",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "https://repairsys.vercel.app/",
    tags: ["Software", "SaaS", "Mobile"],
    imageMock: (
      <img src="/repair.png" alt="RepairSync Mobile Phone Repair Shop Management Software by VEST Innovations" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "lpgconnect",
    title: "LPGConnect",
    subtitle: "Inventory, Sales & Billing for LPG Agencies",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: true,
    liveLink: "/products/lpgconnect",
    tags: ["Software", "Android & Windows", "Inventory & Billing"],
    imageMock: (
      <div className="w-full h-full bg-[#FFF8F6] flex items-center justify-center">
        <img
          src="/WhatsApp Image 2026-12-03 at 11.57.19 PM.jpeg"
          alt="LPGConnect — Inventory, sales and billing for LPG agencies"
          className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
        />
      </div>
    )
  },
  {
    id: "auto-posting",
    title: "n8n Auto Posting",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: false,
    liveLink: "#",
    tags: ["Software", "Social Media", "Automation"],
    imageMock: (
      <img src="/n8n.png" alt="n8n Auto Posting" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  },
  {
    id: "puro",
    title: "Puro Firing Box",
    maker: "VEST Innovations",
    makerAvatar: "/images/logo.png",
    featured: false,
    liveLink: "#",
    tags: ["Hardware", "Industrial"],
    imageMock: (
      <img src="/Firing Box Installation.png" alt="Puro Firing Box" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
    )
  }
];

export default function ProductsPage() {
  const { t } = useTranslation();
  const [search, setSearch] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<'All' | 'Hardware' | 'Software'>('All');
  const [filterOpen, setFilterOpen] = React.useState(false);
  const [bookmarks, setBookmarks] = React.useState<Set<string>>(new Set());

  // Deep link support from query param (e.g. /products?filter=hardware)
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const filter = params.get('filter');
      if (filter) {
        const lower = filter.toLowerCase();
        if (lower === 'hardware') setSelectedCategory('Hardware');
        else if (lower === 'software') setSelectedCategory('Software');
      }
    }
  }, []);

  const hardwareCount = React.useMemo(
    () => productsData.filter((p) => p.tags.includes('Hardware')).length,
    []
  );
  const softwareCount = React.useMemo(
    () => productsData.filter((p) => p.tags.includes('Software')).length,
    []
  );

  const filteredProducts = React.useMemo(() => {
    return productsData.filter((p) => {
      // 1. Search text match
      const q = search.toLowerCase().trim();
      const localizedTitle = t(`products.items.${p.id}.title`, p.title);
      const localizedSubtitle = 'subtitle' in p && typeof p.subtitle === 'string'
        ? t(`products.items.${p.id}.subtitle`, p.subtitle)
        : '';
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        localizedTitle.toLowerCase().includes(q) ||
        p.maker.toLowerCase().includes(q) ||
        ('subtitle' in p && typeof p.subtitle === 'string' && p.subtitle.toLowerCase().includes(q)) ||
        localizedSubtitle.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q));

      if (!matchesSearch) return false;

      // 2. Hardware / Software filter match
      if (selectedCategory === 'Hardware') {
        return p.tags.includes('Hardware');
      }
      if (selectedCategory === 'Software') {
        return p.tags.includes('Software');
      }

      return true;
    });
  }, [search, selectedCategory, t]);

  const toggleBookmark = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const product = productsData.find((p) => p.id === id);
    trackProductInteraction({
      action: 'bookmark',
      productId: id,
      productName: product?.title,
      category: product?.tags.includes('Hardware') ? 'Hardware' : 'Software',
    });
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory('All');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Navbar />

      <main className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 md:py-32">
        {/* Header */}
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight mb-8 sm:mb-10">
          {t('products.pageTitle')}
        </h1>

        {/* Unified Search & Filter Pill (Matching Reference Image) */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          {/* Pill Container with Search Icon on Left and + Button on Right */}
          <div className="relative flex items-center w-full max-w-[420px] h-12 bg-[#f1f3f5] rounded-full pl-4 pr-1.5 border border-slate-200/50 shadow-sm transition-all focus-within:ring-2 focus-within:ring-[#0B2340]/15 focus-within:bg-white focus-within:border-slate-300">
            {/* Search Icon */}
            <Search className="w-4 h-4 text-slate-700 shrink-0 mr-2" strokeWidth={2.4} />

            {/* Input Field */}
            <input
              type="text"
              placeholder={t('products.searchPlaceholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent border-none outline-none text-sm text-slate-900 placeholder:text-slate-400 font-normal pr-2"
            />

            {/* Active Category Badge Inside Input (If Filtered) */}
            {selectedCategory !== 'All' && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white text-xs font-bold text-[#0B2340] border border-slate-200 shadow-xs shrink-0 mr-1.5 animate-in fade-in zoom-in-95">
                {selectedCategory === 'Hardware' ? (
                  <Cpu className="size-3.5 text-amber-500 shrink-0" />
                ) : (
                  <Code className="size-3.5 text-emerald-500 shrink-0" />
                )}
                <span>{selectedCategory === 'Hardware' ? t('products.hardware') : t('products.software')}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCategory('All');
                  }}
                  className="w-4 h-4 rounded-full flex items-center justify-center hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors ml-0.5"
                  aria-label="Clear category filter"
                >
                  <X className="size-3" />
                </button>
              </div>
            )}

            {/* Right + Button with Dropdown (Only Hardware & Software) */}
            <Popover open={filterOpen} onOpenChange={setFilterOpen}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  aria-label="Filter products"
                  className={cn(
                    "w-9 h-9 rounded-full bg-white hover:bg-slate-50 text-slate-900 flex items-center justify-center shadow-sm border border-slate-200/80 transition-all hover:scale-105 active:scale-95 shrink-0",
                    selectedCategory !== 'All' && "ring-2 ring-[#0B2340] bg-slate-50"
                  )}
                >
                  <Plus className={cn("w-4 h-4 text-slate-800 transition-transform duration-200 stroke-[2.4]", filterOpen && "rotate-45")} />
                </button>
              </PopoverTrigger>
              <PopoverContent align="end" sideOffset={8} className="w-[190px] p-2 bg-white rounded-2xl shadow-xl border border-slate-200">
                <div className="flex flex-col gap-1.5">
                  <div className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {t('products.filterBy')}
                  </div>

                  {/* Hardware Option */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory((prev) => {
                        const next = prev === 'Hardware' ? 'All' : 'Hardware';
                        trackProductInteraction({ action: 'filter_category', category: next });
                        return next;
                      });
                      setFilterOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer",
                      selectedCategory === 'Hardware'
                        ? "bg-[#0B2340] text-white shadow-sm font-bold"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <Cpu className={cn("size-4", selectedCategory === 'Hardware' ? "text-amber-400" : "text-amber-500")} />
                      <span>{t('products.hardware')}</span>
                    </div>
                    <span className={cn("text-[11px] font-bold", selectedCategory === 'Hardware' ? "text-white/80" : "text-slate-400")}>
                      ({hardwareCount})
                    </span>
                  </button>

                  {/* Software Option */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory((prev) => {
                        const next = prev === 'Software' ? 'All' : 'Software';
                        trackProductInteraction({ action: 'filter_category', category: next });
                        return next;
                      });
                      setFilterOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer",
                      selectedCategory === 'Software'
                        ? "bg-[#0B2340] text-white shadow-sm font-bold"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <Code className={cn("size-4", selectedCategory === 'Software' ? "text-emerald-400" : "text-emerald-500")} />
                      <span>{t('products.software')}</span>
                    </div>
                    <span className={cn("text-[11px] font-bold", selectedCategory === 'Software' ? "text-white/80" : "text-slate-400")}>
                      ({softwareCount})
                    </span>
                  </button>

                  {/* Show All / Reset if filtered */}
                  {selectedCategory !== 'All' && (
                    <>
                      <div className="h-px bg-slate-100 my-0.5" />
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory('All');
                          setFilterOpen(false);
                        }}
                        className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <X className="size-3" />
                        <span>{t('products.showAll')}</span>
                      </button>
                    </>
                  )}
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {/* Results Count & Reset Button */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 font-medium">
              {t('products.showingPrefix')} <strong className="text-slate-900 font-bold">{filteredProducts.length}</strong> {t('products.showingMid')} {productsData.length} {t('products.showingSuffix')}
            </span>

            {(search || selectedCategory !== 'All') && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-rose-50 border border-rose-200/80 rounded-full text-xs font-semibold hover:bg-rose-100 transition-all text-rose-600 shadow-2xs"
              >
                <X className="w-3.5 h-3.5" />
                <span>{t('products.reset')}</span>
              </button>
            )}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center text-slate-500">
            {t('products.noResults')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group cursor-pointer transform transition-transform duration-300 hover:-translate-y-4 relative z-0 hover:z-10">
                {/* Image Container */}
                <Link
                  href={`/products/${product.id}`}
                  onClick={() =>
                    trackProductInteraction({
                      action: 'click_card',
                      productId: product.id,
                      productName: product.title,
                      category: product.tags.includes('Hardware') ? 'Hardware' : 'Software',
                    })
                  }
                  className="block relative aspect-[16/10] rounded-[1.5rem] overflow-hidden bg-white mb-4 border border-slate-200/60 shadow-sm transition-shadow duration-150 group-hover:shadow-xl"
                >

                  {/* Custom corner borders to match the original VEST design */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#168a9f] z-10 opacity-40 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#168a9f] z-10 opacity-40 group-hover:opacity-100 transition-opacity" />

                  {/* Category Badge on Card */}
                  <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase text-[#0B2340] shadow-sm z-20 border border-slate-200/70">
                    {product.tags.includes('Hardware') ? t('products.hardware') : t('products.software')}
                  </div>

                  {/* Render the custom CSS mock instead of an image */}
                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    {product.imageMock}
                  </div>

                  {/* Bookmark Icon */}
                  <button
                    onClick={(e) => toggleBookmark(e, product.id)}
                    className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-slate-700 hover:text-slate-900 hover:scale-110 transition-all shadow-sm z-20"
                  >
                    <Bookmark className="w-4 h-4" fill={bookmarks.has(product.id) ? "currentColor" : "none"} />
                  </button>
                </Link>

                {/* Card Footer */}
                <div className="relative flex flex-col px-1">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3 bg-white relative z-10 w-full py-1">
                      <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-50 flex-shrink-0 flex items-center justify-center border border-slate-200 p-1">
                        <img
                          src={product.makerAvatar || "/images/logo.png"}
                          alt={product.maker}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex flex-col">
                        <h3 className="font-semibold text-base leading-tight tracking-tight mb-0.5">
                          {t(`products.items.${product.id}.title`, product.title)}
                        </h3>
                        {'subtitle' in product && product.subtitle ? (
                          <p className="text-xs font-semibold text-[#E7651A] leading-tight mb-0.5">
                            {t(`products.items.${product.id}.subtitle`, product.subtitle)}
                          </p>
                        ) : null}
                        <p className="text-xs text-slate-500">
                          {t('products.madeBy')} <span className="text-slate-900 font-medium">{product.maker}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Hover Actions Row */}
                  <div className="absolute left-1 right-1 top-full pt-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 ease-out pointer-events-none group-hover:pointer-events-auto flex items-center justify-between">
                    <Link href={`/products/${product.id}`} className="bg-transparent border border-slate-900 hover:bg-slate-900 hover:text-white text-slate-900 font-bold text-xs sm:text-sm px-6 py-2.5 rounded-none transition-all duration-150 ease-out hover:-translate-y-1 active:scale-95 flex items-center justify-center uppercase tracking-wider">
                      {t('products.seeDetails')}
                    </Link>
                    <div className="flex items-center gap-2">

                      <div className="relative group/tooltip flex items-center justify-center">
                        <button
                          disabled={!product.liveLink}
                          className={`w-10 h-10 rounded-none border flex items-center justify-center transition-all duration-150 bg-white shadow-sm hover:-translate-y-1 group/arrowbtn ${product.liveLink
                            ? "border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900 hover:bg-slate-50 active:scale-95 cursor-pointer hover:shadow-md"
                            : "border-slate-100 text-slate-300 cursor-not-allowed opacity-75"
                            }`}
                          onClick={(e) => {
                            if (product.liveLink) {
                              e.stopPropagation();
                              // window.open(product.liveLink, '_blank');
                            }
                          }}
                        >
                          <svg className={`transition-transform duration-150 ${product.liveLink ? 'group-hover/arrowbtn:translate-x-0.5 group-hover/arrowbtn:-translate-y-0.5' : ''}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                        </button>

                        <div className="absolute top-full mt-2 opacity-0 group-hover/tooltip:opacity-100 transition-opacity bg-white border border-slate-200 text-black text-[13px] py-1 px-2.5 pointer-events-none whitespace-nowrap shadow-sm z-20 font-medium">
                          {product.liveLink ? t('products.liveDemo') : t('products.noLiveDemo')}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
