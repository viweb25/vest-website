'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MessageSquare,
  ArrowRight,
  ChevronRight,
  HelpCircle,
  Layers,
  Cpu,
  ShieldCheck,
  Clock,
  Sparkles,
  Phone,
  Mail,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';

interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  tags: string[];
}

const CATEGORIES = [
  'All',
  'LabVIEW & Architecture',
  'Hardware & NI Integration',
  'PLC & Industrial Automation',
  'Project Delivery & IP',
  'Commissioning & Support',
];

const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'LabVIEW & Architecture',
    question: "What software architectures do you implement in LabVIEW?",
    answer: "We engineer enterprise applications strictly around certified National Instruments design patterns. Our primary architectures are Delacor Queued Message Handler (DQMH) and Actor Framework (AF) for asynchronously decoupled, message-driven subsystems, alongside State Machine Toolkit and Object-Oriented LabVIEW (LVOOP). This prevents thread locks, eliminates spaghetti wires, and enables multi-developer teams to collaborate cleanly without git merge conflicts.",
    tags: ['DQMH', 'Actor Framework', 'LVOOP', 'Architecture'],
  },
  {
    id: 'faq-2',
    category: 'LabVIEW & Architecture',
    question: "Can you audit and refactor our existing legacy LabVIEW code?",
    answer: "Yes, legacy refactoring is one of our flagship specialties. We perform a complete architectural health audit using the Desktop Execution Trace Toolkit (DETT) and VI Analyzer to pinpoint race conditions, memory leaks, UI thread bottlenecks, and deprecated drivers. We then refactor monolithic VIs into clean, modular sub-assemblies or migrate them smoothly to LabVIEW 2024+ with zero downtime for factory floor operations.",
    tags: ['Refactoring', 'Legacy Code', 'DETT', 'VI Analyzer'],
  },
  {
    id: 'faq-3',
    category: 'LabVIEW & Architecture',
    question: "How do you avoid spaghetti code and ensure long-term maintainability?",
    answer: "We enforce strict Certified LabVIEW Architect (CLA) coding standards. Every project uses Hardware Abstraction Layers (HAL) and Measurement Abstraction Layers (MAL) to isolate instrument-specific drivers from business logic. If an oscilloscope or power supply model is discontinued, only the abstraction plug-in is swapped—the main sequence and UI remain 100% untouched.",
    tags: ['HAL/MAL', 'CLA Standards', 'Spaghetti Code', 'Abstraction'],
  },
  {
    id: 'faq-4',
    category: 'Hardware & NI Integration',
    question: "Which National Instruments (NI) platforms do you support?",
    answer: "We natively support the full National Instruments ecosystem: PXIe modular chassis and high-speed digitizers, CompactRIO (cRIO) for real-time FPGA control, CompactDAQ (cDAQ) for bench and test-cell measurements, FlexRIO for custom FPGA DSP, and USB DAQ modules. We also build custom SystemLink server pipelines for enterprise data management and fleet health monitoring.",
    tags: ['PXIe', 'CompactRIO', 'CompactDAQ', 'FPGA', 'SystemLink'],
  },
  {
    id: 'faq-5',
    category: 'Hardware & NI Integration',
    question: "Do you integrate third-party instruments from Keysight, Chroma, Tektronix, and Rohde & Schwarz?",
    answer: "Yes. We have multi-vendor driver mastery across Keysight, Chroma, Tektronix, Keithley, Rohde & Schwarz, Pickering, and BK Precision. We communicate via VISA, IVI-C, IVI-COM, SCPI over Ethernet/LAN, GPIB, USB, and RS-232/485, encapsulating all instrumentation into reusable object-oriented driver libraries.",
    tags: ['Keysight', 'Chroma', 'Tektronix', 'SCPI', 'GPIB', 'VISA'],
  },
  {
    id: 'faq-6',
    category: 'Hardware & NI Integration',
    question: "What industrial communication protocols do you interface with?",
    answer: "For automotive and aerospace test systems, we integrate CAN, CAN-FD, LIN, FlexRay, and Automotive Ethernet. For factory industrial networking, we natively support Modbus TCP/RTU, EtherNet/IP, PROFINET, OPC UA, EtherCAT, and MQTT for industrial IoT cloud telemetry.",
    tags: ['CAN-FD', 'Modbus', 'EtherNet/IP', 'OPC UA', 'MQTT'],
  },
  {
    id: 'faq-7',
    category: 'PLC & Industrial Automation',
    question: "How do you coordinate NI LabVIEW testbenches with factory PLCs?",
    answer: "We deploy deterministic handshakes between NI PC controllers and PLCs (Siemens S7, Allen-Bradley, Omron, Mitsubishi). The PLC manages safety interlocks, pneumatic actuators, parts clamping, and light curtains, while LabVIEW handles high-speed analog acquisition, signal processing, and pass/fail grading. Communication is synchronized over industrial fieldbuses (OPC UA, Modbus TCP, EtherNet/IP) with sub-millisecond response guarantees.",
    tags: ['PLC', 'Siemens S7', 'Allen-Bradley', 'Safety Interlocks'],
  },
  {
    id: 'faq-8',
    category: 'PLC & Industrial Automation',
    question: "Can you provide turnkey Automated Test Equipment (ATE) and End-of-Line (EOL) stations?",
    answer: "Yes. We deliver turnkey ATE racks and EOL testing stations complete with 19-inch industrial enclosures, mass interconnect fixtures (Virginia Panel / Mac Panel), custom PCB signal conditioning, safety relays, emergency-stop circuits, barcode scanners, thermal regulation, and calibrated master reference units.",
    tags: ['ATE', 'EOL Testing', 'Virginia Panel', 'Turnkey'],
  },
  {
    id: 'faq-9',
    category: 'Project Delivery & IP',
    question: "Who owns the source code and intellectual property (IP)?",
    answer: "You own 100% of all deliverables, intellectual property, and source code. At project completion and final milestone sign-off, we provide fully uncompiled LabVIEW source files (.lvproj), custom VI packages, hardware wiring schematics, CAD designs, and build documentation. There are zero vendor lock-ins and no hidden recurring runtime royalties.",
    tags: ['Source Code', 'IP Ownership', 'Zero Lock-in', 'Full Rights'],
  },
  {
    id: 'faq-10',
    category: 'Project Delivery & IP',
    question: "How are project milestones and delivery structured?",
    answer: "We work in transparent, trackable bi-weekly sprint cycles. Projects follow four rigorous phases: (1) Discovery & Architecture Design Document (ADD), (2) Hardware Abstraction & Core Module Development, (3) System Integration & Factory Acceptance Testing (FAT), and (4) On-Site Commissioning & Site Acceptance Testing (SAT). Weekly sprint demonstrations keep your team informed every step of the way.",
    tags: ['Milestones', 'FAT/SAT', 'Sprints', 'Timeline'],
  },
  {
    id: 'faq-11',
    category: 'Commissioning & Support',
    question: "Do your engineers travel for on-site commissioning and installation?",
    answer: "Yes, our certified engineers travel globally to deploy systems directly onto your plant floor. We supervise electrical hookups, calibrate sensor loops, verify safety systems, run golden-unit calibration runs, and conduct comprehensive operator and maintenance personnel training before final hand-off.",
    tags: ['On-site Commissioning', 'Global Travel', 'SAT', 'Training'],
  },
  {
    id: 'faq-12',
    category: 'Commissioning & Support',
    question: "What ongoing maintenance and warranty support do you provide?",
    answer: "All custom test stations and software projects include a standard 12-month technical SLA warranty covering bug fixes and driver optimizations. We also offer extended production support contracts that include guaranteed 24-hour response SLAs, remote telemetry diagnostics, and scheduled preventive calibration audits.",
    tags: ['SLA Warranty', '24-hour Support', 'Maintenance', 'Diagnostics'],
  },
];

export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-1': true,
    'faq-4': true,
    'faq-9': true,
  });

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredFaqs = useMemo(() => {
    return FAQS.filter((faq) => {
      const matchesCategory =
        selectedCategory === 'All' || faq.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q) ||
        faq.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-[#E7651A] selection:text-white">
      {/* 1. Global Navigation */}
      <Navbar />

      {/* 2. Hero Section */}
      <section className="relative pt-28 sm:pt-36 pb-12 sm:pb-20 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100 overflow-hidden">
        {/* Subtle decorative background grids */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-6">
            <Link href="/" className="hover:text-[#E7651A] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#0B2340]">FAQ</span>
          </nav>

          <div className="max-w-3xl">
            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200/60 text-[#E7651A] text-xs font-extrabold uppercase tracking-widest mb-4"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Knowledge Base & Technical FAQ</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-[#0B2340] tracking-tight leading-[1.08] mb-6"
            >
              Frequently Asked <br />
              <span className="text-[#E7651A]">Engineering Questions.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal"
            >
              Explore clear, detailed answers about our certified NI LabVIEW architecture, custom test rack integration, multi-vendor instrumentation, and source code ownership.
            </motion.p>
          </div>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-8 sm:mt-10 max-w-2xl relative"
          >
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                placeholder="Search questions by keyword (e.g. DQMH, PXIe, IP ownership, SLA)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-300 focus:border-[#E7651A] focus:ring-4 focus:ring-orange-500/10 rounded-xl py-3.5 pl-12 pr-4 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 shadow-sm transition-all outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 text-xs font-bold text-slate-400 hover:text-slate-700 bg-slate-100 px-2 py-1 rounded"
                >
                  Clear
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Category Filter Tabs & FAQ Accordion Section */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-10 no-scrollbar select-none">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 border ${
                    active
                      ? 'bg-[#0B2340] text-white border-[#0B2340] shadow-sm'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-8 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-3">
            <span>
              Showing {filteredFaqs.length} {filteredFaqs.length === 1 ? 'Question' : 'Questions'}
            </span>
            {selectedCategory !== 'All' && (
              <span className="text-[#E7651A]">Category: {selectedCategory}</span>
            )}
          </div>

          {/* FAQ Accordion List */}
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
              <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h2 className="text-lg font-bold text-slate-900 mb-1">No matching questions found</h2>
              <p className="text-sm text-slate-600 mb-6">
                Try searching with different keywords or browse all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2 bg-[#0B2340] text-white rounded-lg text-xs font-bold hover:bg-[#E7651A] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = !!openIds[faq.id];
                return (
                  <motion.div
                    key={faq.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className={`rounded-2xl border transition-all duration-200 ${
                      isOpen
                        ? 'bg-slate-50/50 border-[#E7651A]/60 shadow-sm'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(faq.id)}
                      className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 select-none group"
                    >
                      <div className="flex-1 pr-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#E7651A] block mb-1.5">
                          {faq.category}
                        </span>
                        <h2 className="text-base sm:text-lg lg:text-xl font-bold text-[#0B2340] leading-snug group-hover:text-[#E7651A] transition-colors">
                          {faq.question}
                        </h2>
                      </div>

                      {/* Toggle Indicator Button */}
                      <div
                        className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 mt-1 ${
                          isOpen
                            ? 'bg-[#E7651A] text-white rotate-90'
                            : 'bg-slate-100 text-slate-600 group-hover:bg-orange-100 group-hover:text-[#E7651A]'
                        }`}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-slate-200/60 mt-1">
                            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal mb-4">
                              {faq.answer}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap items-center gap-2 pt-2">
                              {faq.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-[11px] font-semibold px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-600"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* 4. Still Have Questions CTA Banner */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B2340] rounded-3xl p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl">
            {/* Background decorative watermark */}
            <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10 pointer-events-none">
              <HelpCircle className="w-96 h-96 text-white" />
            </div>

            <div className="max-w-2xl relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E7651A] block mb-3">
                DIRECT ARCHITECT CONSULTATION
              </span>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
                Have a Complex System <br />
                Question We Didn&apos;t Cover?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                Speak directly with our Certified LabVIEW Architects (CLA) and industrial automation specialists. We evaluate your sensor schedules, instrument protocols, and timing budgets under NDA.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="btn-box !bg-[#E7651A] !border-[#E7651A] !text-white hover:!bg-[#095961] hover:!border-[#095961] !rounded-none whitespace-nowrap font-bold"
                >
                  <span>Talk with an Engineer</span>
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Link>

                <Link
                  href="/book"
                  className="btn-box !bg-transparent !border-white !text-white hover:!border-[#E7651A] hover:!text-[#E7651A] !rounded-none whitespace-nowrap font-bold"
                >
                  <span>Book Discovery Session</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
