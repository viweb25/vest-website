'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { useLenis } from '@/hooks/use-lenis';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Monitor,
  Network,
  Settings,
  ShieldCheck,
} from 'lucide-react';

interface PillarDetail {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  metrics: { label: string; value: string }[];
  bullets: string[];
}

const PLC_PILLARS: PillarDetail[] = [
  {
    id: 'logic',
    code: '01',
    title: 'PLC Logic & Sequence Control',
    subtitle: 'IEC 61131-3 · DETERMINISTIC SCAN',
    summary:
      'Structured Ladder Diagram (LD), Structured Text (ST), and Sequential Function Charts (SFC) engineered for high-speed assembly, indexing, and continuous process loops without race conditions.',
    image: '/Industrial SCADA Control System Collage.png',
    imageAlt: 'Siemens SIMATIC S7-1500, Allen-Bradley CompactLogix, and Schneider Modicon PLC suite',
    metrics: [
      { label: 'Scan Determinism', value: '1–5 ms Task Cycle' },
      { label: 'Coding Standard', value: 'IEC 61131-3 / PackML' },
    ],
    bullets: [
      'Modular Function Blocks (FBs) & Add-On Instructions (AOIs)',
      'Auto, Manual, Step-by-Step, and Home recovery state machines',
      'Hardware-interlocked pneumatic, hydraulic, and servo coordination',
      'Fault latching with root-cause first-out diagnostics',
    ],
  },
  {
    id: 'scada',
    code: '02',
    title: 'HMI & Plant SCADA Systems',
    subtitle: 'OPERATOR VISIBILITY & TRACEABILITY',
    summary:
      'High-clarity touchscreen HMIs and multi-line SCADA consoles built for zero operator ambiguity—delivering live OEE metrics, recipe selection, alarm acknowledgment, and SQL historian logging.',
    image: '/Industrial Automation Control Workstation.png',
    imageAlt: 'Dual-monitor industrial SCADA and HMI automation workstation',
    metrics: [
      { label: 'Platforms', value: 'WinCC · FactoryTalk · Ignition' },
      { label: 'Telemetry', value: 'Live OEE & Audit Trail' },
    ],
    bullets: [
      'Role-based operator, maintenance, and supervisor access control',
      'Real-time alarm banners, historical trend curves, and CSV/SQL export',
      'Barcode/QR recipe loading synced with MES and ERP orders',
      'ISA-101 situational awareness color hierarchy',
    ],
  },
  {
    id: 'hybrid',
    code: '03',
    title: 'PLC + LabVIEW Hybrid Cells',
    subtitle: 'OPC UA · PROFINET · MODBUS TCP',
    summary:
      'Combine rugged factory-floor PLCs for actuators, clamping, and safety relays with NI LabVIEW / TestStand for microsecond DAQ waveform capture, automated test limits, and PASS/FAIL reporting.',
    image: '/Industrial Robotic Automation Cell.png',
    imageAlt: 'Integrated robotic PLC and LabVIEW industrial inspection cell',
    metrics: [
      { label: 'Fieldbus Links', value: 'OPC UA · Modbus · EtherNet/IP' },
      { label: 'Handshake', value: 'Sub-10 ms UUT Sync' },
    ],
    bullets: [
      'Heartbeat watchdog handshaking between PLC cell and LabVIEW executive',
      'Synchronized clamping, fixturing, and high-voltage isolation checks',
      'Automated Pass/Fail gate routing directly to PLC diverters/markings',
      'Unified TDMS waveform archive tagged with PLC batch serial numbers',
    ],
  },
  {
    id: 'cabinets',
    code: '04',
    title: 'Control Cabinets & Safety',
    subtitle: 'UL / CE LAYOUT · FAIL-SAFE INTERLOCKS',
    summary:
      'End-to-end electrical panel engineering from E-CAD wiring schematics and DIN-rail power distribution to E-Stop safety relays, thermal derating, and point-to-point loop commissioning.',
    image: '/Exploded Industrial Control Cabinet.png',
    imageAlt: 'Exploded view of industrial PLC control cabinet with DIN rail modules and switchgear',
    metrics: [
      { label: 'Safety Design', value: 'Dual-Channel E-Stop' },
      { label: 'Deliverables', value: 'Wiring CAD & I/O Matrix' },
    ],
    bullets: [
      'Segregated 24 VDC control, analog signal, and 3-phase power wiring',
      'Hardware safety relays, light-curtain interlocking, and door switches',
      'Wire-numbered ferrule tagging matching full as-built schematics',
      'Pre-shipment FAT cold/hot loop verification before floor install',
    ],
  },
];

const PLATFORMS = [
  {
    code: '01',
    vendor: 'Siemens SIMATIC',
    series: 'S7-1200 · S7-1500 · ET 200SP',
    toolchain: 'TIA Portal · WinCC',
    bus: 'PROFINET / PROFIBUS',
    image: '/images/plc/siemens-s7-1500.jpg',
    imageAlt: 'Siemens SIMATIC S7-1500 PLC rack with ET 200SP I/O modules and SIMATIC TP700 HMI',
  },
  {
    code: '02',
    vendor: 'Allen-Bradley / Rockwell',
    series: 'ControlLogix · CompactLogix',
    toolchain: 'Studio 5000 · FactoryTalk',
    bus: 'EtherNet/IP / CIP',
    image: '/images/plc/allen-bradley-controllogix.jpg',
    imageAlt: 'Allen-Bradley ControlLogix modular PLC chassis with EtherNet/IP modules and FactoryTalk HMI',
  },
  {
    code: '03',
    vendor: 'Schneider Electric',
    series: 'Modicon M340 · M580 · M241',
    toolchain: 'EcoStruxure Control Expert',
    bus: 'Modbus TCP / OPC UA',
    image: '/images/plc/schneider-modicon-m580.jpg',
    imageAlt: 'Schneider Electric Modicon M580 PLC controller rack and Magelis telemetry HMI',
  },
  {
    code: '04',
    vendor: 'Omron Automation',
    series: 'Sysmac NX · NJ Series',
    toolchain: 'Sysmac Studio',
    bus: 'EtherCAT / EtherNet/IP',
    image: '/images/plc/omron-sysmac-nx.jpg',
    imageAlt: 'Omron Sysmac NJ / NX controller rack with slice I/O modules and Sysmac Studio display',
  },
  {
    code: '05',
    vendor: 'Mitsubishi Electric',
    series: 'MELSEC iQ-R · iQ-F · Q-Series',
    toolchain: 'GX Works3 · GOT2000',
    bus: 'CC-Link IE / SLMP',
    image: '/images/plc/mitsubishi-melsec-iqr.jpg',
    imageAlt: 'Mitsubishi Electric MELSEC iQ-R modular PLC rack and GOT2000 HMI terminal',
  },
];

const CAPABILITY_GROUPS = [
  {
    icon: Settings,
    title: 'Machine & Motion Control',
    items: [
      'IEC 61131-3 Ladder, ST & SFC programming',
      'Multi-axis servo & VFD drive commissioning',
      'PID temperature, pressure & flow loops',
      'PackML state machine & recipe management',
    ],
  },
  {
    icon: Monitor,
    title: 'HMI, SCADA & Telemetry',
    items: [
      'WinCC, FactoryTalk View, Ignition & Citect HMI',
      'Alarm prioritization & operator guidance screens',
      'Real-time OEE, downtime & shift reporting',
      'MSSQL / PostgreSQL plant historian integration',
    ],
  },
  {
    icon: Network,
    title: 'Industrial Fieldbus & LabVIEW',
    items: [
      'PROFINET, EtherNet/IP, Modbus TCP/RTU & EtherCAT',
      'OPC UA server/client bridges to LabVIEW & MES',
      'PLC-to-PC DAQ triggers & barcode verification',
      'Managed industrial ring topology & VLAN segmentation',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Retrofit & Troubleshooting',
    items: [
      'Legacy PLC-5 / S7-300 / SLC-500 migrations',
      'Panel rewiring & safety relay upgrades',
      'Intermittent fault diagnostics & scan optimization',
      'Clean reverse-engineering of undocumented code',
    ],
  },
];

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Process & I/O Audit',
    desc: 'Map sensors, actuators, safety zones, cycle-time targets, and fieldbus topology into a frozen I/O schedule.',
  },
  {
    step: '02',
    title: 'Panel & CAD Schematics',
    desc: 'Produce cabinet layouts, power budgets, terminal block maps, and dual-channel safety relay wiring diagrams.',
  },
  {
    step: '03',
    title: 'Modular PLC & HMI Build',
    desc: 'Develop structured Function Blocks/AOIs alongside clear operator HMI screens and standardized alarm tables.',
  },
  {
    step: '04',
    title: 'Simulation & Bench Test',
    desc: 'Verify state transitions, fault recovery, and OPC UA / LabVIEW handshakes in digital simulation before floor power-up.',
  },
  {
    step: '05',
    title: 'FAT & Safety Verification',
    desc: 'Execute full I/O point-to-point checks, E-Stop response testing, and cycle endurance runs with engineering sign-off.',
  },
  {
    step: '06',
    title: 'SAT & Full Source Handover',
    desc: 'Commission on-site at your plant floor and deliver 100% unlocked PLC/HMI project archives plus as-built drawings.',
  },
];

const FAQS = [
  {
    q: 'Which PLC brands do your engineers program?',
    a: 'We engineer projects across Siemens (TIA Portal S7-1200/1500), Allen-Bradley / Rockwell (Studio 5000 ControlLogix/CompactLogix), Schneider Electric (Modicon M340/M580), Omron (Sysmac NJ/NX), and Mitsubishi Electric (MELSEC iQ-R/iQ-F).',
  },
  {
    q: 'Can you connect our factory PLC directly with LabVIEW or NI TestStand?',
    a: 'Yes. This is one of our core specialties—linking PLC machine control (fixture clamping, conveyors, pneumatics, safety interlocks) with LabVIEW/TestStand automated measurements over OPC UA, Modbus TCP, PROFINET, or EtherNet/IP.',
  },
  {
    q: 'Do you upgrade old legacy PLCs without rewriting everything from scratch?',
    a: 'Yes. We audit legacy Siemens S7-300/400, Allen-Bradley SLC-500/PLC-5, or older FX rigs, map every existing rung and wire tag, and migrate cleanly onto modern hardware during planned maintenance windows.',
  },
  {
    q: 'Will we own the unlocked PLC project source files after commissioning?',
    a: 'Yes. You receive complete commented PLC source archives, HMI screens, updated I/O lists, wiring schematics, and commissioning reports with zero vendor lock-in.',
  },
];

export default function PlcAutomationPage() {
  useLenis();
  const [activePlatform, setActivePlatform] = useState<string>('01');
  const [activePillar, setActivePillar] = useState<string>('logic');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedPlatform =
    PLATFORMS.find((p) => p.code === activePlatform) ?? PLATFORMS[0];
  const selectedPillar =
    PLC_PILLARS.find((p) => p.id === activePillar) ?? PLC_PILLARS[0];

  return (
    <div className="min-h-screen bg-white text-[#0B2340] font-sans selection:bg-[#E7651A]/15 selection:text-[#0B2340]">
      <Navbar />

      <main className="flex flex-col relative z-10 overflow-x-clip">
        {/* ═════════════════════════════════════════════════════════════════
            1. HERO SECTION
        ═════════════════════════════════════════════════════════════════ */}
        <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-24 bg-white">

          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-6"
              >
                <nav
                  aria-label="Breadcrumb"
                  className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-6"
                >
                  <Link href="/" className="hover:text-[#E7651A] transition-colors">
                    Home
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  <Link
                    href="/services/systems"
                    className="hover:text-[#E7651A] transition-colors"
                  >
                    Systems
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-[#0B2340]">PLC Automation</span>
                </nav>

                <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#E7651A] mb-3">
                  INDUSTRIAL CONTROL · HMI · SCADA
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-black text-[#0B2340] leading-[1.04] tracking-[-0.03em] mb-5">
                  PLC Programming &amp;{' '}
                  <span className="text-[#E7651A]">Industrial Control.</span>
                </h1>

                <p className="text-[#536578] text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                  Deterministic IEC 61131-3 machine control, intuitive operator HMIs, UL/CE control cabinets, and seamless PLC-to-LabVIEW integration engineered for 24/7 plant reliability.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/book?service=plc-automation"
                    className="btn-box-accent !rounded-none group"
                  >
                    <span>Discuss Your PLC Project</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/contact?topic=PLC%20Automation"
                    className="btn-box !rounded-none group"
                  >
                    <span>Talk to an Engineer</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>

                {/* Spec Strip */}
                <div className="mt-10 pt-6 border-t border-slate-200 grid grid-cols-3 gap-4 max-w-lg">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                      Standards
                    </p>
                    <p className="text-sm font-bold text-[#0B2340]">IEC 61131-3</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                      Fieldbus
                    </p>
                    <p className="text-sm font-bold text-[#0B2340]">OPC UA · PROFINET</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                      Deliverable
                    </p>
                    <p className="text-sm font-bold text-[#0B2340]">100% Unlocked Source</p>
                  </div>
                </div>
              </motion.div>

              {/* Right Hardware Visual (Borderless & Shadowless) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="lg:col-span-6 flex items-center justify-center"
              >
                <img
                  src="/Industrial SCADA Control System Collage.png"
                  alt="Siemens S7-1500, Allen-Bradley CompactLogix, Schneider Modicon M580 PLC and SCADA system"
                  className="w-full h-auto object-contain mix-blend-multiply"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            2. SUPPORTED PLC PLATFORMS SHOWCASE (CLEAN WHITE + HAIRLINE ROWS)
        ═════════════════════════════════════════════════════════════════ */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-[#0B2340]">
                <span className="text-[#E7651A]">PLC &amp; SCADA</span> Platforms We{' '}
                <br className="hidden sm:inline" />
                Engineer
              </h2>
              <p className="text-xs sm:text-sm text-[#536578] max-w-sm leading-relaxed">
                Platform names indicate ecosystems our engineers program and integrate in production environments.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Crisp Hairline Vendor Selector List */}
              <div className="lg:col-span-5 border-t border-slate-200">
                {PLATFORMS.map((p) => {
                  const isActive = p.code === activePlatform;
                  return (
                    <button
                      key={p.code}
                      type="button"
                      onClick={() => setActivePlatform(p.code)}
                      className={`w-full py-5 px-4 text-left border-b border-slate-200 border-l-2 transition-all duration-200 flex items-center justify-between gap-4 ${
                        isActive
                          ? 'border-l-[#E7651A] bg-orange-50/35'
                          : 'border-l-transparent bg-white hover:bg-slate-50/70'
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span
                          className={`text-xs font-mono font-bold shrink-0 ${
                            isActive ? 'text-[#E7651A]' : 'text-slate-400'
                          }`}
                        >
                          {p.code}
                        </span>
                        <div className="min-w-0">
                          <span
                            className={`block text-base sm:text-lg font-bold tracking-tight truncate transition-colors ${
                              isActive ? 'text-[#E7651A]' : 'text-[#0B2340]'
                            }`}
                          >
                            {p.vendor}
                          </span>
                          <span className="block text-xs font-mono text-[#536578] truncate mt-0.5">
                            {p.series}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isActive
                            ? 'text-[#E7651A] translate-x-0.5'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Bright White Architectural Hardware Showcase */}
              <div className="lg:col-span-7">
                <div className="relative rounded-2xl bg-white border border-slate-200/90 shadow-[0_14px_40px_-14px_rgba(11,35,64,0.08)] p-7 sm:p-9 flex flex-col justify-between overflow-hidden">
                  {/* Top Header */}
                  <div className="pb-5 border-b border-slate-100 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-black text-[#0B2340] tracking-tight">
                        {selectedPlatform.vendor}
                      </h3>
                      <p className="text-xs font-mono text-[#536578] mt-1">
                        {selectedPlatform.series}
                      </p>
                    </div>
                    <span className="font-display text-4xl font-black leading-none text-slate-200 select-none">
                      {selectedPlatform.code}
                    </span>
                  </div>

                  {/* Framed Widescreen Hardware Studio Viewport */}
                  <div className="my-5 rounded-xl overflow-hidden bg-[#04142B] aspect-[16/9]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedPlatform.code}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="w-full h-full"
                      >
                        <img
                          src={selectedPlatform.image}
                          alt={selectedPlatform.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Bottom Hairline Spec Row */}
                  <div className="pt-5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400 mb-1">
                        SOFTWARE
                      </p>
                      <p className="text-sm font-mono font-bold text-[#E7651A]">
                        {selectedPlatform.toolchain}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400 mb-1">
                        PROTOCOLS
                      </p>
                      <p className="text-sm font-mono font-semibold text-[#0B2340]">
                        {selectedPlatform.bus}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            3. INTERACTIVE ARCHITECTURE PILLARS
        ═════════════════════════════════════════════════════════════════ */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl mb-10">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] leading-[1.08] text-[#0B2340] mb-3">
                Explore Every Layer of{' '}
                <span className="text-[#E7651A]">Our PLC Systems</span>
              </h2>
              <p className="text-[#536578] text-sm sm:text-base">
                Select an automation subsystem to inspect our architecture deliverables, protocols, and hardware integration model.
              </p>
            </div>

            {/* Interactive Selector Tabs + Content Panel */}
            <div className="rounded-2xl overflow-hidden border border-[#0B2340]/10 shadow-[0_12px_36px_-12px_rgba(11,35,64,0.08)] bg-white">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-slate-200">
                {PLC_PILLARS.map((pillar) => {
                  const isActive = pillar.id === activePillar;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillar(pillar.id)}
                      className={`p-4 sm:p-5 text-left transition-colors border-b sm:border-b-0 lg:border-r last:border-r-0 border-slate-200 flex items-start gap-3 ${
                        isActive
                          ? 'bg-[#0B2340] text-white'
                          : 'bg-white text-[#0B2340] hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`text-xs font-mono font-bold mt-0.5 ${
                          isActive ? 'text-[#E7651A]' : 'text-slate-400'
                        }`}
                      >
                        {pillar.code}
                      </span>
                      <div>
                        <p className="text-sm font-bold leading-snug">
                          {pillar.title}
                        </p>
                        <p
                          className={`text-[10px] font-mono uppercase tracking-wider mt-1 ${
                            isActive ? 'text-slate-300' : 'text-slate-400'
                          }`}
                        >
                          {pillar.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Pillar Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-8 lg:p-10 bg-slate-50/40">
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#E7651A]">
                      {selectedPillar.subtitle}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-[#0B2340] mt-1 mb-3">
                      {selectedPillar.title}
                    </h3>
                    <p className="text-[#536578] text-sm sm:text-base leading-relaxed">
                      {selectedPillar.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {selectedPillar.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-3.5 rounded-xl bg-white border border-[#0B2340]/10"
                      >
                        <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                          {m.label}
                        </p>
                        <p className="text-sm font-bold text-[#0B2340]">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <ul className="space-y-2.5 pt-2">
                    {selectedPillar.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#0B2340]">
                        <CheckCircle2 className="w-4 h-4 text-[#E7651A] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6 flex items-center justify-center min-h-[300px] sm:min-h-[360px]">
                  <img
                    src={selectedPillar.image}
                    alt={selectedPillar.imageAlt}
                    className="w-full max-h-[390px] object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            4. CORE CAPABILITIES MATRIX
        ═════════════════════════════════════════════════════════════════ */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] leading-[1.08] text-[#0B2340]">
                End-to-End <span className="text-[#E7651A]">Automation</span> Capabilities
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CAPABILITY_GROUPS.map((group) => {
                const Icon = group.icon;
                return (
                  <div
                    key={group.title}
                    className="group relative overflow-hidden rounded-2xl p-6 sm:p-7 border border-[#0B2340]/10 bg-white shadow-[0_4px_20px_-4px_rgba(11,35,64,0.05)] hover:-translate-y-1 hover:border-[#E7651A]/50 hover:shadow-[0_14px_32px_-8px_rgba(231,101,26,0.12)] transition-all duration-300 flex flex-col justify-between"
                  >
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.25}
                      className="pointer-events-none absolute -bottom-4 -right-4 w-36 h-36 text-[#0B2340]/[0.045] group-hover:text-[#E7651A]/[0.08] transition-colors duration-300"
                    />
                    <div className="relative z-10">
                      <h3 className="text-lg font-bold text-[#0B2340] group-hover:text-[#E7651A] transition-colors mb-4">
                        {group.title}
                      </h3>
                      <ul className="space-y-2.5">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="text-xs sm:text-sm text-[#536578] flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E7651A] mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            5. 6-STAGE ENGINEERING PROCESS
        ═════════════════════════════════════════════════════════════════ */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] leading-[1.08] text-[#0B2340]">
                From Electrical Schematics to{' '}
                <span className="text-[#E7651A]">Plant Floor SAT</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DELIVERY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="group rounded-2xl p-7 border border-[#0B2340]/10 bg-white shadow-[0_4px_20px_-4px_rgba(11,35,64,0.05)] hover:-translate-y-1 hover:border-[#E7651A]/50 hover:shadow-[0_14px_32px_-8px_rgba(231,101,26,0.12)] transition-all duration-300"
                >
                  <span className="text-xs font-mono font-bold text-[#E7651A]">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-[#0B2340] group-hover:text-[#E7651A] transition-colors mt-2 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#536578] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            6. FAQ
        ═════════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-32 bg-white relative overflow-hidden">
          <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="mb-12 md:mb-16"
            >
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2340] tracking-[-0.03em] leading-[1.08] mb-4">
                Frequently Asked <span className="text-[#E7651A]">Questions</span>
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
                Answers to common questions about supported PLC hardware, LabVIEW &amp; TestStand handshakes, legacy upgrades, and full unlocked source ownership.
              </p>
            </motion.div>

            <div className="border-t border-neutral-300">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="border-b border-neutral-300 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-6 sm:py-7 flex items-center justify-between text-left group select-none transition-colors"
                    >
                      <span className="text-base sm:text-lg md:text-xl font-normal text-neutral-900 group-hover:text-[#E7651A] transition-colors leading-snug pr-6">
                        {faq.q}
                      </span>

                      <span
                        className={`shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-90' : ''
                        }`}
                      >
                        <svg
                          className="w-2.5 h-2.5 fill-black group-hover:fill-[#E7651A] transition-colors"
                          viewBox="0 0 10 10"
                          aria-hidden="true"
                        >
                          <path d="M 0 10 L 10 0 L 10 10 Z" />
                        </svg>
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-7 pr-8 sm:pr-12 text-slate-600 text-[15px] sm:text-base leading-relaxed font-normal max-w-4xl">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
