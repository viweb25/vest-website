'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  Boxes,
  Building2,
  Compass,
  Cpu,
  FileCode2,
  FolderKanban,
  Headphones,
  Home,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import { SITEMAP_CATEGORIES, SitemapCategory } from '@/data/sitemapData';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  systems: Wrench,
  'technology-services': Cpu,
  products: Boxes,
  projects: FolderKanban,
  about: Building2,
  'resources-blog': BookOpen,
  'contact-support': Headphones,
};

export default function SitemapClient() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const totalPages = useMemo(
    () => SITEMAP_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0),
    []
  );

  const filteredCategories = useMemo<SitemapCategory[]>(() => {
    const q = query.trim().toLowerCase();

    return SITEMAP_CATEGORIES.filter(
      (cat) => activeCategory === 'all' || cat.id === activeCategory
    )
      .map((cat) => {
        if (!q) return cat;
        const items = cat.items.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.href.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q)
        );
        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [query, activeCategory]);

  const matchedCount = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [filteredCategories]
  );

  return (
    <main className="flex-1 pt-28 pb-24 md:pt-36 md:pb-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Corporate Directory Header */}
        <section aria-labelledby="sitemap-heading" className="pb-10 border-b border-slate-200 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-2">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E7651A] mb-3">
                <span className="w-2 h-2 rounded-[2px] bg-[#E7651A]" />
                <span>VEST Corporate Navigation Directory</span>
              </div>
              <h1
                id="sitemap-heading"
                className="font-display text-4xl md:text-5xl lg:text-6xl font-black tracking-[-0.03em] text-[#0B2340] leading-[1.04]"
              >
                Website <span className="text-black">Sitemap</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Navigate the complete VEST Innovations ecosystem across industrial systems, LabVIEW test engineering, technology platforms, NI modular hardware, delivered projects, and technical publications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-[#0B2340]">
                <span className="text-[#E7651A] font-black">{SITEMAP_CATEGORIES.length}</span> Sections
                <span className="mx-2 text-slate-300">|</span>
                <span className="text-[#E7651A] font-black">{totalPages}</span> Public Pages
              </div>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B2340] hover:bg-[#E7651A] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7651A]"
              >
                <FileCode2 className="w-4 h-4" />
                <span>XML Sitemap</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Search & Section Filter Bar */}
        <section aria-label="Sitemap filters" className="bg-slate-50/80 border border-slate-200/90 rounded-2xl p-4 sm:p-5 mb-12 space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by page title, capability, or path (e.g. LabVIEW, CompactDAQ, HIL, ERP)..."
                aria-label="Filter sitemap directory"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-[#E7651A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7651A]/20 text-sm text-slate-900 placeholder:text-slate-400 transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search filter"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="text-xs font-semibold text-slate-500 px-1 shrink-0">
              Showing <strong className="text-[#0B2340]">{matchedCount}</strong> of {totalPages} pages
            </div>
          </div>

          <nav aria-label="Sitemap category filter" className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7651A] ${
                activeCategory === 'all'
                  ? 'bg-[#0B2340] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-[#0B2340] hover:text-[#0B2340]'
              }`}
            >
              All Categories ({totalPages})
            </button>
            {SITEMAP_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7651A] ${
                  activeCategory === cat.id
                    ? 'bg-[#E7651A] text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-[#E7651A] hover:text-[#0B2340]'
                }`}
              >
                {cat.title} ({cat.items.length})
              </button>
            ))}
          </nav>
        </section>

        {/* Directory Sections */}
        {filteredCategories.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center">
            <p className="text-base font-bold text-[#0B2340] mb-1">
              No matching pages found
            </p>
            <p className="text-sm text-slate-600 mb-5">
              Try a different keyword or reset the category filter to view the full corporate directory.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
              }}
              className="px-5 py-2.5 rounded-full bg-[#0B2340] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#E7651A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7651A]"
            >
              Reset Directory Filter
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {filteredCategories.map((category, catIdx) => {
              const Icon = CATEGORY_ICONS[category.id] || Compass;
              const numLabel = String(catIdx + 1).padStart(2, '0');

              return (
                <section
                  key={category.id}
                  id={category.id}
                  aria-labelledby={`sitemap-cat-${category.id}`}
                  className="scroll-mt-28"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-6 border-b border-slate-200">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#E7651A] shadow-sm shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-[11px] font-bold text-[#E7651A] uppercase tracking-[0.2em] mb-0.5">
                          <span>Section {numLabel}</span>
                          <span className="w-5 h-[1.5px] bg-[#E7651A]/50" />
                        </div>
                        <h2
                          id={`sitemap-cat-${category.id}`}
                          className="font-display text-2xl md:text-3xl font-black text-[#0B2340] tracking-[-0.02em]"
                        >
                          {category.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0">
                      {category.items.length} {category.items.length === 1 ? 'Page' : 'Pages'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group relative bg-white border border-slate-200/90 hover:border-[#E7651A]/70 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7651A]"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2.5 mb-2">
                            <div className="flex items-start gap-2.5">
                              <span
                                className="w-2 h-2 rounded-[2px] bg-[#E7651A] mt-2 shrink-0 group-hover:scale-125 transition-transform"
                                aria-hidden="true"
                              />
                              <h3 className="text-sm sm:text-base font-bold text-black group-hover:text-[#E7651A] transition-colors leading-snug">
                                {item.title}
                              </h3>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#E7651A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-0.5" />
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed pl-4.5 line-clamp-2">
                            {item.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                          <span className="font-mono text-[11px] text-slate-400 group-hover:text-[#0B2340] transition-colors truncate">
                            {item.href}
                          </span>
                          <span className="text-[11px] font-bold text-[#E7651A] opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                            Visit
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
