'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plane,
  Car,
  Cpu,
  HeartPulse,
  Factory,
  Zap,
  Radio,
  FlaskConical,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Sliders,
  Layers,
  Settings2,
  Activity,
  FileCheck2,
  Server,
  Sparkles,
  PhoneCall,
  Calendar,
} from 'lucide-react';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';

interface IndustrySector {
  id: string;
  name: string;
  category: string;
  tagline: string;
  icon: React.ElementType;
  accentColor: string;
  bgLight: string;
  statBadge: string;
  applications: string[];
  standards: string[];
  hardwarePlatforms: string[];
  description: string;
  problem: string;
  solution: string;
  result: string;
}

const CATEGORIES = [
  'All Sectors',
  'Aerospace & Defense',
  'Automotive & EV',
  'Semiconductor & Electronics',
  'Medical & Life Sciences',
  'Energy & Power',
  'Industrial & Manufacturing',
];

const SECTORS: IndustrySector[] = [
  {
    id: 'aerospace-defense',
    name: 'Aerospace & Defense',
    category: 'Aerospace & Defense',
    tagline: 'Deterministic Avionics, Telemetry & Mission-Critical HIL Testbeds',
    icon: Plane,
    accentColor: '#0284c7', // Sky 600
    bgLight: 'bg-sky-50',
    statBadge: 'DO-178C & MIL-STD-810H Compliant',
    description:
      'We engineer ruggedized, high-throughput verification rigs for avionics bus protocols, flight actuator simulation, radar signal processing, and satellite propulsion telemetries with deterministic FPGA microsecond guarantees.',
    problem:
      'Complex avionics buses (MIL-STD-1553B, ARINC 429) and safety-critical actuators require deterministic microsecond fault injection that standard Windows PCs cannot guarantee.',
    solution:
      'Deterministic PXIe and FlexRIO FPGA hardware-in-the-loop (HIL) benches programmed in LabVIEW Real-Time with modular Virginia Panel mass-interconnect fixturing.',
    result:
      'Repeatable flight-condition regression sweeps, synchronized bus telemetry capture, and full trace logs mapped to certification test procedures.',
    applications: [
      'Avionics full-authority digital engine control (FADEC) validation',
      'Hardware-in-the-Loop (HIL) flight dynamics & telemetry emulation',
      'High-channel count environmental stress screening (ESS)',
      'Structural strain gage, vibration & shock transient logging',
    ],
    standards: ['DO-178C / DO-254', 'MIL-STD-1553B', 'ARINC 429 / 664', 'MIL-STD-810H'],
    hardwarePlatforms: ['NI PXIe Chassis & Controllers', 'FlexRIO FPGA DSP', 'Keysight High-Speed Arbitrary Waveforms', 'Virginia Panel VPC Fixturing'],
  },
  {
    id: 'automotive-ev',
    name: 'Automotive & Electric Vehicles',
    category: 'Automotive & EV',
    tagline: 'BMS Validation, Powertrain Inverters & High-Speed CAN-FD Networks',
    icon: Car,
    accentColor: '#E7651A', // Brand Orange
    bgLight: 'bg-orange-50',
    statBadge: 'ISO 26262 ASIL-D Ready',
    description:
      'Turnkey test automation for modern electric mobility—from multi-cell battery management system (BMS) cycling and high-voltage inverter dynamometers to automated CAN-FD / LIN ECU functional testers.',
    problem:
      'EV powertrains and high-voltage BMS packs generate high-frequency CAN-FD traffic alongside thermal and cell-balance faults under dynamic load.',
    solution:
      'Modular cRIO Real-Time controllers paired with regenerative DC loads and automated LabVIEW HIL sequencing.',
    result:
      'Full BMS fault-injection coverage, synchronized thermal-electrical logging, and repeatable EOL ECU pass/fail traceability.',
    applications: [
      'Battery Pack & Cell Cycler HIL testing with multi-channel cell simulation',
      'Traction motor inverter dynamometer telemetry & torque response',
      'Automated Body Control & Gateway ECU validation over CAN-FD & Automotive Ethernet',
      'End-of-Line (EOL) functional flashing & flash verification stations',
    ],
    standards: ['ISO 26262 (ASIL A-D)', 'CAN-FD / CAN 2.0B', 'LIN 2.2 / Automotive Ethernet', 'UN ECE R100'],
    hardwarePlatforms: ['NI cRIO Real-Time Field Controllers', 'Chroma High-Power Regenerative Loads', 'Keysight Battery Emulators', 'Vector CANoe Interfaces'],
  },
  {
    id: 'semiconductor-microelectronics',
    name: 'Semiconductor & Microelectronics',
    category: 'Semiconductor & Electronics',
    tagline: 'High-Speed Boundary Scan, Wafer Parametrics & Multi-Site ATE',
    icon: Cpu,
    accentColor: '#7c3aed', // Purple 600
    bgLight: 'bg-purple-50',
    statBadge: 'Sub-Picosecond Timing Jitter',
    description:
      'Accelerate production test time and engineering wafer characterization with parallel multi-site test architectures built on NI STS and PXI modular instrumentation with deep SCPI instrument automation.',
    problem:
      'Mixed-signal IC characterization and multi-site wafer screening bottleneck throughput when instruments operate sequentially over slow bus polling.',
    solution:
      'Parallel NI PXIe instrumentation with synchronized SMUs, Pickering switching matrices, and multi-threaded LabVIEW DQMH test orchestration.',
    result:
      'Reduced per-device test cycle times, deterministic digital timing, and clean parametric yield binning reports.',
    applications: [
      'Wafer-level parametric test and automated prober control',
      'Mixed-signal IC characterization (ADC/DAC linearity, ENOB, THD)',
      'High-speed digital boundary scan and JTAG test automation',
      'Multi-site parallel component screening with LabVIEW DQMH multi-threading',
    ],
    standards: ['IEEE 1149.1 / 1149.6 JTAG', 'AEC-Q100 Qualification', 'I2C, SPI, SPMI, MIPI RFFE', 'SECS/GEM Automation'],
    hardwarePlatforms: ['NI PXIe-6570 Digital Waveform Instruments', 'Source Measure Units (SMUs)', 'Tektronix Real-Time Oscilloscopes', 'Pickering PXI Switching Matrices'],
  },
  {
    id: 'medical-life-sciences',
    name: 'Medical Devices & Life Sciences',
    category: 'Medical & Life Sciences',
    tagline: 'FDA 21 CFR Part 11 Compliant Verification & Automated Test Rigs',
    icon: HeartPulse,
    accentColor: '#059669', // Emerald 600
    bgLight: 'bg-emerald-50',
    statBadge: 'ISO 13485 & 21 CFR Part 11',
    description:
      'Strictly validated software architectures with cryptographic audit trails, electronic signatures, and automated qualification protocols (IQ/OQ/PQ) for cardiovascular implants, drug delivery pumps, and diagnostic equipment.',
    problem:
      'Regulated medical devices demand tamper-evident audit logs, electronic sign-offs, and repeatable calibration verification under strict audit scrutiny.',
    solution:
      'Validated LabVIEW TestStand frameworks with role-based access control, automated IQ/OQ/PQ test scripts, and encrypted TDMS/database records.',
    result:
      'Audit-ready batch traceability and consistent transducer/fluidic calibration verification across R&D and production.',
    applications: [
      'Automated life-cycle & fatigue testing for medical implants',
      'Precision fluidic dosing, pressure transducer calibration & leakage testing',
      'Infusion pump electronic controller functional verification',
      'Optical bio-sensor characterization & spectral assay analysis',
    ],
    standards: ['FDA 21 CFR Part 11', 'ISO 13485:2016', 'IEC 62304 Software Life Cycle', 'IQ / OQ / PQ Validation'],
    hardwarePlatforms: ['NI CompactDAQ Modular Systems', 'Yokogawa High-Precision Power Analyzers', 'Sensirion Flow Instrumentation', 'Secure Cryptographic Audit Databases'],
  },
  {
    id: 'energy-power-systems',
    name: 'Clean Energy & Power Systems',
    category: 'Energy & Power',
    tagline: 'Smart Grid Telemetry, High-Power Inverters & Renewable Storage',
    icon: Zap,
    accentColor: '#eab308', // Amber 500
    bgLight: 'bg-amber-50',
    statBadge: 'Microsecond Waveform Fault Capture',
    description:
      'Continuous condition monitoring, synchronous phasor measurement (PMU), and high-voltage grid simulation for wind turbine converters, solar inverters, and utility-scale energy storage racks.',
    problem:
      'Grid-tied inverters and renewable BESS installations experience transient harmonics and structural fatigue events that slow PLC scans miss.',
    solution:
      'Ruggedized CompactRIO 905x FPGA nodes performing microsecond waveform capture, IEEE 519 harmonic analysis, and IEC 61850/Modbus telemetry.',
    result:
      'Continuous unattended condition monitoring with high-resolution pre/post-fault waveform archival in TDMS.',
    applications: [
      'High-voltage solar inverter grid-tie & anti-islanding compliance',
      'Wind turbine structural health & vibration monitoring via cRIO FPGA',
      'Substation harmonic distortion analysis (IEEE 519) and transient recording',
      'Megawatt battery energy storage system (BESS) container testing',
    ],
    standards: ['IEEE 1547 / IEEE 519', 'IEC 61850 Substation Protocol', 'Modbus TCP / DNP3', 'UL 1741 Grid Interconnect'],
    hardwarePlatforms: ['NI CompactRIO 905x FPGA Controllers', 'Chroma AC/DC Regenerative Grid Simulators', 'Rogowski High-Current Probes', 'TDMS High-Speed Data Streaming'],
  },
  {
    id: 'industrial-manufacturing-robotics',
    name: 'Industrial Manufacturing & Robotics',
    category: 'Industrial & Manufacturing',
    tagline: 'Turnkey End-of-Line (EOL) ATE Cells, Machine Vision & SCADA',
    icon: Factory,
    accentColor: '#2563eb', // Blue 600
    bgLight: 'bg-blue-50',
    statBadge: '100% Factory Floor Traceability',
    description:
      'Zero-defect assembly lines require synchronized electrical validation, automated vision inspection, pneumatic actuators, and deterministic PLC interlocks connected directly into factory MES systems.',
    problem:
      'Disconnected assembly stations, manual visual checks, and non-networked PLCs lead to escaped defects and missing serial traceability.',
    solution:
      'Turnkey EOL test cells combining PLC safety interlocks (Siemens/Allen-Bradley), GigE AI machine vision, and LabVIEW-to-MES REST/OPC UA bridges.',
    result:
      'Automated pass/fail gate actuation, serialized defect images, and live shop-floor production observability.',
    applications: [
      'Turnkey automated End-of-Line (EOL) functional test cells',
      'Machine vision defect classification, dimension gauging & barcode tracking',
      'PLC-to-LabVIEW deterministic handshaking (Siemens, Allen-Bradley, Omron)',
      'MES database ingestion, serialized unit traceability & pass/fail stamping',
    ],
    standards: ['OPC UA / PackML', 'EtherNet/IP / PROFINET', 'SECS/GEM & RESTful MES APIs', 'CE / UL 508A Industrial Panel Specs'],
    hardwarePlatforms: ['National Instruments Industrial Controllers', 'Industrial GigE Vision Cameras & Telecentric Lenses', 'Allen-Bradley GuardLogix PLCs', 'Mac Panel Mass Interconnect Fixtures'],
  },
  {
    id: 'rf-telecommunications',
    name: 'RF & Telecommunications',
    category: 'Aerospace & Defense',
    tagline: 'Automated RF Characterization, Spectral Analysis & 5G Frontend',
    icon: Radio,
    accentColor: '#4f46e5', // Indigo 600
    bgLight: 'bg-indigo-50',
    statBadge: 'Up to 26.5 GHz Multi-Port RF',
    description:
      'Automated RF testing suites for power amplifiers, phased array antennas, frequency synthesizers, and wireless transceiver modules requiring calibrated S-parameters and spectral purity.',
    problem:
      'Multi-port RF switches, thermal chambers, and VNA/VST calibration sweeps are error-prone and slow when configured manually.',
    solution:
      'NI PXIe Vector Signal Transceivers unified with automated path de-embedding, SCPI analyzer control, and scripted S-parameter/EVM sweeps.',
    result:
      'Consistent multi-band RF characterization and automated compliance reporting across engineering verification labs.',
    applications: [
      'Multi-port Vector Network Analyzer (VNA) automated calibration & measurement',
      'Power amplifier compression, intermodulation (IMD3), and EVM characterization',
      'Automated RF switch matrix routing and cable loss de-embedding',
      'Over-the-Air (OTA) anechoic chamber test automation',
    ],
    standards: ['3GPP 5G NR Specs', 'IEEE 802.11ax/be Standards', 'MIL-STD-461 EMI/EMC', 'Bluetooth LE 5.x RF PHY'],
    hardwarePlatforms: ['NI PXIe Vector Signal Transceivers (VST)', 'Keysight / Rohde & Schwarz Spectrum Analyzers', 'Mini-Circuits RF Switch Matrices', 'Calibrated Power Sensors'],
  },
  {
    id: 'research-scientific-labs',
    name: 'Scientific Research & Physics Labs',
    category: 'Industrial & Manufacturing',
    tagline: 'Multi-Physics Data Acquisition & Nanosecond Laser/Optics Sync',
    icon: FlaskConical,
    accentColor: '#0d9488', // Teal 600
    bgLight: 'bg-teal-50',
    statBadge: 'Multi-Gigabit Streaming to Disk',
    description:
      'Custom DAQ platforms for research institutes and universities needing flexible, modular measurement setups capable of streaming petabytes of multichannel physical data with nanosecond time stamps.',
    problem:
      'High-energy physics, acoustics, and materials labs require synchronized nanosecond triggering and multi-gigabit disk streaming without frame drops.',
    solution:
      'High-speed PXIe digitizers and FlexRIO FPGA DSP pipelines writing continuous multi-channel streams to NVMe RAID arrays in open HDF5/TDMS.',
    result:
      'Phase-coherent multi-physics datasets ready for immediate downstream Python, MATLAB, or LabVIEW analysis.',
    applications: [
      'Ultra-high-speed transient shock physics and acoustic emission DAQ',
      'Cryogenic temperature control & superconducting magnet telemetry',
      'Custom FPGA digital signal processing (FIR filters, FFT, PID loops)',
      'Optoelectronics and pulsed laser timing synchronization',
    ],
    standards: ['IEEE 1588 PTP Time Sync', 'EPICS / TANGO Lab Integration', 'Open Source TDMS / HDF5 Formats', 'NIST-Traceable Calibrations'],
    hardwarePlatforms: ['NI FlexRIO with Custom Adapter Modules', 'PXIe High-Speed Digitizers (Up to 5 GS/s)', 'Keithley Precision Nanovoltmeters', 'Direct-to-NVMe RAID Storage Arrays'],
  },
];

const ARCHITECTURE_PILLARS = [
  {
    icon: Layers,
    title: 'Hardware Abstraction (HAL/MAL)',
    description: 'We isolate hardware drivers behind standardized interfaces. Swap out an obsolete multimeter or power supply in 10 minutes without touching test scripts or business logic.',
  },
  {
    icon: Activity,
    title: 'Deterministic Real-Time & FPGA',
    description: 'Microsecond control loops running independently on NI Linux Real-Time and Xilinx FPGAs guarantee complete safety shutdowns even if the host Windows PC crashes.',
  },
  {
    icon: Server,
    title: 'Enterprise MES & Data Ingestion',
    description: 'Seamless integration with your plant database via OPC UA, MQTT, REST, and SQL. Automatically store raw waveforms in TDMS and serialized pass/fail records in cloud databases.',
  },
  {
    icon: ShieldCheck,
    title: '100% Source Code & IP Ownership',
    description: 'Zero runtime fees, zero black-box encryption. You receive full uncompiled LabVIEW source code, wiring diagrams, and bill of materials upon project handover.',
  },
];

export default function IndustriesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Sectors');

  const filteredSectors = useMemo(() => {
    if (selectedCategory === 'All Sectors') return SECTORS;
    return SECTORS.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-[#E7651A] selection:text-white">
      {/* 1. Global Navigation */}
      <Navbar />

      {/* 2. Hero Section */}
      <section className="relative pt-28 sm:pt-36 pb-14 sm:pb-20 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100 overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-6">
            <Link href="/" className="hover:text-[#E7651A] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#0B2340]">Industries</span>
          </nav>

          <div className="max-w-4xl">



            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-[#0B2340] tracking-tight leading-[1.08] mb-6"
            >
              Engineered for the World’s <br />
              <span className="text-[#E7651A]">Most Demanding Industries.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal max-w-3xl"
            >
              From DO-178C avionics validation and high-voltage EV battery pack cyclers to FDA-compliant medical instrumentation and multi-gigahertz semiconductor characterization, we build turnkey LabVIEW and NI systems tailored to your sector’s most stringent technical standards.
            </motion.p>
          </div>

          {/* Quick Metrics Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 border-t border-slate-200/80 pt-8"
          >
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#0B2340] font-display">12+</div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Specialized Industrial Sectors</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#E7651A] font-display">500+</div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Automated Test Stations Deployed</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#0B2340] font-display">99.98%</div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Production Floor Uptime</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#0B2340] font-display">100%</div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Source Code & IP Ownership</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Category Filter Tabs */}
      <section className="py-8 bg-slate-50/70 border-b border-slate-200/60 sticky top-16 z-20 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar select-none">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap transition-all duration-200 shrink-0 ${active
                      ? 'bg-[#0B2340] text-white shadow-md shadow-slate-900/10'
                      : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80'
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Industries Sector Cards Grid */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredSectors.map((sector, index) => {
                const IconComponent = sector.icon;
                return (
                  <motion.div
                    key={sector.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    className="group relative rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Card Header: Icon & Stat Badge */}
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div
                          className={`w-12 h-12 rounded-xl ${sector.bgLight} flex items-center justify-center shrink-0 border border-slate-100 transition-transform group-hover:scale-105`}
                        >
                          <IconComponent className="w-6 h-6" style={{ color: sector.accentColor }} />
                        </div>
                        <span className="inline-flex items-center text-[11px] sm:text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-slate-200/70">
                          {sector.statBadge}
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <h3 className="text-xl sm:text-2xl font-black text-[#0B2340] tracking-tight mb-2">
                        {sector.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-[#E7651A] mb-3">
                        {sector.tagline}
                      </p>
                      <p className="text-slate-600 text-sm leading-relaxed mb-5 font-normal">
                        {sector.description}
                      </p>

                      {/* Structured Problem -> Solution -> Result */}
                      <div className="mb-6 rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2 text-xs">
                        <div>
                          <span className="font-bold uppercase tracking-wider text-slate-500">Problem: </span>
                          <span className="text-slate-700">{sector.problem}</span>
                        </div>
                        <div>
                          <span className="font-bold uppercase tracking-wider text-[#0B2340]">Solution: </span>
                          <span className="text-slate-700">{sector.solution}</span>
                        </div>
                        <div>
                          <span className="font-bold uppercase tracking-wider text-[#E7651A]">Result: </span>
                          <span className="text-slate-700">{sector.result}</span>
                        </div>
                      </div>

                      {/* Key Applications List */}
                      <div className="mb-6">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                          <Sliders className="w-3.5 h-3.5 text-slate-500" />
                          <span>Core Applications & Test Workflows</span>
                        </h4>
                        <ul className="space-y-2">
                          {sector.applications.map((app, appIdx) => (
                            <li key={appIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                              <CheckCircle2 className="w-4 h-4 text-[#E7651A] shrink-0 mt-0.5" />
                              <span>{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Standards & Hardware Badges */}
                      <div className="pt-4 border-t border-slate-100 space-y-3">
                        <div>
                          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                            Compliance & Protocols:
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {sector.standards.map((std, sIdx) => (
                              <span
                                key={sIdx}
                                className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
                              >
                                {std}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                            Instrument & Platform Targets:
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {sector.hardwarePlatforms.map((hw, hIdx) => (
                              <span
                                key={hIdx}
                                className="text-[11px] font-medium bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200/50"
                              >
                                {hw}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Button */}
                    <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href={`/book?sector=${encodeURIComponent(sector.name)}`}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0B2340] group-hover:text-[#E7651A] transition-colors"
                      >
                        <span>Consult on {sector.name}</span>
                        <ArrowUpRight className="w-4 h-4 text-[#E7651A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </Link>

                      <Link
                        href="/contact"
                        className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                      >
                        Request Spec Sheet
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Cross-Industry Standard Architecture Pillars */}
      <section className="py-16 sm:py-24 bg-slate-50 border-t border-b border-slate-200/70">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 sm:mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E7651A] block mb-2">
              Enterprise Foundation
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#0B2340] tracking-tight">
              Standard Architecture Across Every Sector.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Regardless of the physical DUT or measurement speed, every system we design is built upon proven, non-proprietary engineering architectures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {ARCHITECTURE_PILLARS.map((pillar, idx) => {
              const PillarIcon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#E7651A] flex items-center justify-center mb-5">
                      <PillarIcon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0B2340] mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. High-Impact CTA Banner */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#0B2340] via-[#081b32] to-[#040e1b] text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
            {/* Ambient background glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#E7651A]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-orange-400 text-xs font-bold uppercase tracking-widest mb-4">
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Sector-Specific Requirement Review</span>
              </span>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.1] mb-4 text-white !text-white">
                Need a Custom Test Station Built to Your Industry Spec?
              </h2>

              <p className="text-slate-200 !text-slate-200 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl font-normal">
                Schedule a direct technical consultation with our Certified LabVIEW Architects. We will review your instrument BOM, sensor requirements, test speed targets, and safety compliance protocols.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#E7651A] hover:bg-[#ff7b31] text-white font-bold text-sm sm:text-base px-7 py-4 rounded-xl shadow-lg shadow-orange-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Engineering Discovery Call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-bold text-sm sm:text-base px-6 py-4 rounded-xl border border-white/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <PhoneCall className="w-4 h-4 text-slate-300" />
                  <span>Talk with an Engineer</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Global Footer */}
      <Footer />
    </div>
  );
}
