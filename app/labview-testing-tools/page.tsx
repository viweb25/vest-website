'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Database,
  Layers,
  MonitorCheck,
  Rocket,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Terminal,
  Workflow,
} from 'lucide-react';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { useLenis } from '@/hooks/use-lenis';

interface TestBenchDetail {
  num: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  overview: string;
  teststandIntegration: string;
  capabilities: string[];
  protocolsAndStack: string[];
}

const ARCHITECTURE_LAYERS = [
  {
    icon: Layers,
    name: 'NI TestStand Executive Engine',
    details:
      'Manages sequence flow, parallel UUT sockets, dynamic limit checks, and tamper-evident ATML/SQL logging—without mixing UI or management logic into measurement code.',
    points: [
      'Sequential, Parallel & Batch Process Models',
      'Built-in Pass/Fail & Multiple-Numeric Limits',
      'Automatic Pre-Condition & Cleanup Execution',
    ],
  },
  {
    icon: Cpu,
    name: 'Modular LabVIEW Code Modules',
    details:
      'Self-contained LabVIEW VIs and Packed Project Libraries (.lvlibp) built on DQMH and Actor Framework deliver deterministic acquisition and isolated background monitoring.',
    points: [
      'Version-Locked Packed Project Libraries (.lvlibp)',
      'Single-Responsibility Setup, Stimulus & Measure VIs',
      'Asynchronous CAN, Thermal & Power Watchdogs',
    ],
  },
  {
    icon: SlidersHorizontal,
    name: 'HAL & Instrument Driver Layer',
    details:
      'Separates logical test steps from specific hardware via LVOOP classes and NI-DAQmx, VISA, XNET, RFSA, and IVI drivers so instrument swaps never break sequences.',
    points: [
      'Vendor-Independent PXI, CompactDAQ & SCPI Abstraction',
      'LVOOP Class Inheritance for Drop-In Hardware Replacement',
      'Zero-Rewrite Bench Porting Across Sites',
    ],
  },
  {
    icon: MonitorCheck,
    name: 'Custom Operator UI & Traceability',
    details:
      'Touch-ready LabVIEW or .NET operator console handles 1D/2D barcode binding, PLC safety interlocks, role permissions, instant PASS/FAIL verdicts, and TDMS archiving.',
    points: [
      'Role-Based Access (Operator / Technician / Developer)',
      'MES Pass/Fail Interlocking & Serial Binding',
      'TDMS Waveform + SQL Server / PostgreSQL Export',
    ],
  },
  {
    icon: Database,
    name: 'Dynamic Limits & Variant Control',
    details:
      'TestStand Property Loaders pull exact SKU voltage, timing, CAN, and RF tolerances from CSV or SQL databases at runtime across multi-variant product families.',
    points: [
      'Centralized Per-Part-Number Tolerance Tables',
      'Zero Sequence Recompilation for New Variants',
      'Version-Controlled Audit Trail for Limit Changes',
    ],
  },
  {
    icon: ShieldCheck,
    name: 'Fleet Deployment & Parity Sync',
    details:
      'Pre-built TestStand Deployment Utility installers package sequences, LabVIEW PPLs, and NI runtime drivers so every global production station runs identically.',
    points: [
      'One-Click Standalone Station Installers',
      'Checksum-Verified Runtime & Sequence Parity',
      'Multi-Line Engineering & First-Pass-Yield Sync',
    ],
  },
];

const PROCESS_MODELS = [
  {
    title: 'Sequential Model',
    tag: 'Single UUT · High Complexity',
    summary:
      'Executes Pre-UUT checks, MainSequence steps, and Post-UUT logging for one unit at a time—ideal for complex automotive ECU racks, RF chambers, and multi-subsystem benches.',
    useCase: 'ECU Functional Testing, RF Chambers, R&D Verification',
  },
  {
    title: 'Parallel Model',
    tag: 'Asynchronous Multi-Socket',
    summary:
      'Runs independent execution threads across multiple fixtures simultaneously so operators can load/unload Socket A while Sockets B and C remain actively under test.',
    useCase: 'High-Throughput PCBA EOL, Battery Cell Screening, Sensor Calibration',
  },
  {
    title: 'Batch Model',
    tag: 'Synchronized Fixture / Chamber',
    summary:
      'Synchronizes multiple UUTs sharing a common instrument resource, pneumatic press, or environmental chamber—starting and releasing the entire carrier together.',
    useCase: 'Thermal/Burn-In Chambers, Shared Power Supply Fixtures, Multi-Cavity Jigs',
  },
];

const EXECUTION_WORKFLOW = [
  {
    step: '01',
    title: 'UUT Scan & Fixture Interlock',
    detail:
      'Operator scans serial barcode; TestStand verifies previous station MES status and confirms pneumatic clamp & safety curtain readiness via PLC/DAQ.',
  },
  {
    step: '02',
    title: 'Variant & Limit Loading',
    detail:
      'TestStand Property Loader pulls exact part-number voltage, current, timing, and RF limits from version-controlled CSV/Database tables.',
  },
  {
    step: '03',
    title: 'LabVIEW Instrument Execution',
    detail:
      'Modular LabVIEW VIs power up rails safely, inject CAN/LIN/analog stimuli, capture PXI/DAQ waveforms, and run AI Vision checks.',
  },
  {
    step: '04',
    title: 'Step Evaluation & Safe Teardown',
    detail:
      'Every measurement is checked against TestStand limits in real time; Cleanup steps always discharge loads and zero power supplies—even on failure.',
  },
  {
    step: '05',
    title: 'ATML, TDMS & SQL Traceability',
    detail:
      'Structured pass/fail metrics push automatically to SQL/MES alongside linked TDMS waveform plots and formatted PDF/HTML unit test certificates.',
  },
];

const TEST_BENCH_SYSTEMS: TestBenchDetail[] = [
  {
    num: '01',
    tag: 'OPTICAL & AI INSPECTION',
    title: 'AI Vision PCB Inspection Station',
    subtitle: 'Automated Optical Defect Screening Integrated into TestStand Sequences',
    image: '/ai-vision-pcb-inspection-station.jpg',
    alt: 'AI Vision PCB Inspection Station evaluating an assembled circuit board by VEST Innovations',
    overview:
      'Designed for inline SMT and final-assembly PCBA lines, this station pairs industrial area-scan cameras and programmable ring lighting with LabVIEW Vision Acquisition and edge AI inference. Instead of running vision checks in an isolated silo, inspection steps execute directly inside the NI TestStand MainSequence alongside electrical verification.',
    teststandIntegration:
      'TestStand triggers frame capture over GigE Vision or USB3 Vision, passes the image buffer to a LabVIEW/Python AI classification code module, compares confidence scores and component ROI checks against TestStand pass/fail limits, and links annotated defect images directly to the unit’s serial-number test record.',
    capabilities: [
      'Solder bridge, missing component, polarity, tombstoning, and connector seating inspection',
      '2D DataMatrix/QR barcode reading and OCR label matching before electrical power-up',
      'Programmable multi-angle LED dome/ring illumination controlled via LabVIEW I/O',
      'SMEMA conveyor handshaking and automatic failed-board image archiving to MES/NAS',
    ],
    protocolsAndStack: ['LabVIEW Vision (IMAQdx)', 'NI TestStand Limits', 'Edge AI ONNX / TensorRT', 'SMEMA & Digital IO'],
  },
  {
    num: '02',
    tag: 'AUTOMOTIVE & EV VALIDATION',
    title: 'ECU Functional Test Architecture',
    subtitle: 'Black-Box Electronic Control Unit Stimulus, Bus Diagnostics & Fault Injection',
    image: '/automotive-ecu-functional-tester-rack.jpg',
    alt: 'ECU Functional Tester rack connected to a sealed automotive control module by VEST Innovations',
    overview:
      'Validates automotive and EV electronic control units under realistic electrical and bus conditions prior to vehicle assembly. Programmable power rails, sensor simulation cards, electronic load banks, and fault-insertion switching matrices work together in a single enclosed rack controlled by LabVIEW HAL modules.',
    teststandIntegration:
      'An NI TestStand Sequential or Parallel model steps cleanly through cold-boot wake-up, standby/quiescent current profiling, CAN/CAN-FD/LIN communication handshakes, UDS bootloader/diagnostic routines, and short-to-battery or short-to-ground fault recovery—guaranteeing safe load discharge in the Cleanup step group.',
    capabilities: [
      'Automated power-rail sequencing with reverse-polarity, over-voltage, and drop-out sweeps',
      'NI-XNET CAN, CAN-FD, and LIN frame simulation, DBC signal decoding, and UDS diagnostics',
      'Relay fault-insertion unit (FIU) testing open circuits, harness shorts, and pin-to-pin faults',
      'Digital and analog I/O load simulation for actuators, PWM outputs, solenoids, and relays',
    ],
    protocolsAndStack: ['NI TestStand Sequence', 'NI-XNET CAN / LIN', 'LabVIEW HAL Drivers', 'UDS & FIU Matrix'],
  },
  {
    num: '03',
    tag: 'PRODUCTION LINE VERIFICATION',
    title: 'End-of-Line (EOL) PCBA Verification',
    subtitle: 'High-Throughput Spring-Pin Fixture Automation & Serialized Traceability',
    image: '/pcba-end-of-line-eol-test-station.jpg',
    alt: 'End-of-Line PCBA spring-pin test station by VEST Innovations',
    overview:
      'Engineered for fast, repeatable pass/fail screening at the end of electronics manufacturing lines. Combines a precision pneumatic bed-of-nails fixture, safety light curtains, PLC interlocking, and automated firmware flashing with modular LabVIEW measurement sweeps.',
    teststandIntegration:
      'NI TestStand orchestrates operator barcode validation, MES routing verification (confirming prior ICT/AOI pass), automated programmer/JTAG flashing steps, power-rail and functional I/O limit checks, and dual-socket Parallel execution to maximize line throughput while writing complete SQL/ATML logs.',
    capabilities: [
      'Pneumatic press & dual-stage spring-pin probe engagement interlocked with PLC safety relays',
      'Automated firmware flashing (SWD, JTAG, UART, CAN) prior to functional verification',
      'In-circuit rail voltage, ripple, standby current, ADC/DAC linearity, and LED/relay checks',
      'Cycle-time-optimized TestStand sockets with pass-label printing upon final verification',
    ],
    protocolsAndStack: ['NI TestStand Parallel', 'Bed-of-Nails Fixture', 'JTAG / SWD Flashing', 'SQL & MES Routing'],
  },
  {
    num: '04',
    tag: 'WIRELESS & TELEMATICS ATE',
    title: 'Shielded Radio Frequency (RF) Test Bench',
    subtitle: 'Isolated Wireless & Telematics RF Measurements Under Automated Control',
    image: '/shielded-rf-test-chamber-ate.jpg',
    alt: 'Shielded Radio Frequency RF test chamber and analyzer setup by VEST Innovations',
    overview:
      'Provides repeatable wireless and RF performance validation on production floors and R&D labs without external interference. Integrates a pneumatically or manually latched RF-shielded absorber cavity with PXI vector signal analyzers/generators or SCPI spectrum analyzers.',
    teststandIntegration:
      'NI TestStand manages fixture lid-closed sensor interlocks, loads frequency-dependent cable and fixture path-loss calibration tables before testing, triggers LabVIEW RF measurement VIs across target channels, and logs pass/fail spectral and modulation margins per UUT serial number.',
    capabilities: [
      'RF-isolated shielded enclosure eliminating shop-floor cellular, Wi-Fi, and ISM crosstalk',
      'Automated S-parameter path-loss compensation and fixture calibration tracking in TestStand',
      'TX output power, carrier frequency offset, EVM, occupied bandwidth, and RX sensitivity tests',
      'Supports BLE, Wi-Fi, sub-GHz telemetry, UWB, and GNSS receiver validation workflows',
    ],
    protocolsAndStack: ['NI PXI RFSA / RFSG', 'SCPI / VISA Instruments', 'Path-Loss Calibration', 'TestStand RF Limits'],
  },
  {
    num: '05',
    tag: 'SYSTEM-LEVEL HIL & HARNESS',
    title: 'Vehicle Subsystem & Harness Test Bench',
    subtitle: 'Multi-ECU Breakout, Load Emulation & Synchronized Bus Telemetry',
    image: '/automotive-vehicle-subsystem-test-bench.jpg',
    alt: 'Modular Automotive Vehicle Test Bench with ECU harness breakout panels by VEST Innovations',
    overview:
      'Brings full vehicle electrical harnesses, distributed ECUs, power distribution units, and real or emulated loads onto an accessible aluminum-extrusion validation bench. Engineers can probe live signals cleanly via labeled breakout panels while running automated regression suites.',
    teststandIntegration:
      'NI TestStand coordinates multi-hour regression sequences across interconnected ECUs, synchronizing NI CompactRIO / PXI real-time hardware-in-the-loop models with multi-bus CAN/LIN logging and streaming continuous synchronized waveforms to TDMS files for post-test engineering review.',
    capabilities: [
      'Full-harness breakout panels with banana-jack test points and per-circuit current shunts',
      'Synchronized multi-ECU wake/sleep state machine and bus-load stress testing',
      'Real-time CompactRIO / PXI FPGA sensor and actuator emulation under closed-loop control',
      'Long-duration thermal/endurance test sequences with automated anomaly capture in TDMS',
    ],
    protocolsAndStack: ['NI CompactRIO / PXI', 'CAN / LIN / Ethernet', 'LabVIEW Real-Time', 'TDMS Waveform Logs'],
  },
  {
    num: '06',
    tag: 'BATTERY & ENERGY VALIDATION',
    title: 'CellPulse EOL Battery Validation Bench',
    subtitle: 'Automated 4-Wire Kelvin Impedance, OCV & Thermal Cell Grading',
    image: '/CellPulse EOL Battery Validation Bench.jpg',
    alt: 'CellPulse EOL Automated Battery Cell Validation Bench by VEST Innovations',
    overview:
      'Built for EV battery assembly lines and cell incoming-quality-control labs to verify cylindrical, prismatic, and pouch cells prior to module welding. Integrates 4-wire Kelvin probe actuation, high-precision voltage/ACIR instrumentation, barcode scanning, and operator safety enclosures.',
    teststandIntegration:
      'NI TestStand runs each cell through barcode binding, probe contact-resistance verification, open-circuit voltage (OCV) and AC internal resistance (ACIR) measurements, temperature delta compensation via CompactDAQ thermocouples, and automated grading bin assignment stored to SQL traceability.',
    capabilities: [
      '4-wire Kelvin spring-probe fixture eliminating lead-resistance error on milliohm measurements',
      'Automated OCV, ACIR impedance, insulation resistance, and polarity checks per cell',
      'Light-curtain & polycarbonate enclosure safety interlocks supervised by PLC/DAQ hardware',
      'Cell serial barcode logging, tolerance binning, and module-matching trace export',
    ],
    protocolsAndStack: ['NI TestStand & DAQmx', '4-Wire Kelvin ACIR', 'Safety Interlock IO', 'SQL Grade Traceability'],
  },
];

const SOFTWARE_TOOLKITS = [
  {
    icon: Layers,
    name: 'DQMH & Actor Framework',
    detail: 'Event-driven, decoupled LabVIEW architectures supporting concurrent instruments, clean UIs, and modular reuse across product families.',
  },
  {
    icon: Settings2,
    name: 'Hardware Abstraction Layer (HAL)',
    detail: 'Vendor-agnostic driver wrappers allowing instruments from NI, Keysight, Rohde & Schwarz, and Keithley to be swapped without sequence rewrites.',
  },
  {
    icon: Workflow,
    name: 'NI TestStand Process Models',
    detail: 'Customized Sequential, Parallel, and Batch process models integrated with barcode scanners, PLC interlocks, and automated limit updates.',
  },
  {
    icon: Terminal,
    name: 'NI-DAQmx, VISA & NI-XNET Stacks',
    detail: 'Deterministic bus drivers for analog/digital DAQ, SCPI/GPIB/TCP bench instruments, and high-speed automotive CAN-FD, LIN, and FlexRay.',
  },
  {
    icon: ShieldCheck,
    name: 'LabVIEW Vision & Signal Processing',
    detail: 'Built-in FFT, order analysis, filter banks, OCR, pattern matching, and deep-learning vision pipelines invoked right from TestStand steps.',
  },
  {
    icon: Database,
    name: 'TDMS, ATML & SQL Traceability',
    detail: 'Structured waveform archiving and automatic pass/fail test report generation synced with SQL Server, PostgreSQL, or cloud MES.',
  },
];

const FAQS = [
  {
    q: 'Why should we use NI TestStand with LabVIEW instead of building everything in LabVIEW alone?',
    a: 'LabVIEW excels at instrument drivers, data acquisition, signal processing, and custom UIs, while NI TestStand specializes in test sequencing, limit management, parallel multi-UUT execution, user privileges, and standardized reporting. Separating sequencing (TestStand) from measurement modules (LabVIEW) avoids monolithic spaghetti code and dramatically reduces long-term maintenance.',
  },
  {
    q: 'Can VEST Innovations migrate our existing standalone LabVIEW tests into NI TestStand?',
    a: 'Yes. We audit existing LabVIEW VIs, refactor instrument calls into clean Hardware Abstraction Layer (HAL) and DQMH modules packaged as .lvlibp libraries, and wrap them into structured NI TestStand sequences with centralized limits and SQL/ATML reporting.',
  },
  {
    q: 'Can NI TestStand call Python or C# modules alongside LabVIEW VIs?',
    a: 'Yes. One of NI TestStand’s core strengths is multi-language execution—our sequences routinely mix LabVIEW VIs for DAQ/PXI instrumentation with Python scripts for AI vision inference or .NET assemblies for MES web API calls.',
  },
  {
    q: 'Do we receive editable source code and sequence files at project handover?',
    a: 'Yes. Upon milestone sign-off, you receive uncompiled LabVIEW project source files (.lvproj), NI TestStand sequence files (.seq), custom process models, operator interface source code, and full deployment documentation.',
  },
];

export default function LabviewTestingToolsPage() {
  useLenis();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeArchIdx, setActiveArchIdx] = useState<number>(0);
  const [showLayerSpecs, setShowLayerSpecs] = useState<boolean>(false);
  const [activeSystemIdx, setActiveSystemIdx] = useState(0);
  const [prevSystemIdx, setPrevSystemIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const activeSystem = TEST_BENCH_SYSTEMS[activeSystemIdx];
  const prevSystem = TEST_BENCH_SYSTEMS[prevSystemIdx];

  const selectSystem = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(TEST_BENCH_SYSTEMS.length - 1, nextIdx));
    if (clamped === activeIdxRef.current) return;
    setPrevSystemIdx(activeIdxRef.current);
    activeIdxRef.current = clamped;
    setActiveSystemIdx(clamped);
  };

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const nextIdx = Math.min(
      TEST_BENCH_SYSTEMS.length - 1,
      Math.max(0, Math.floor(latest * TEST_BENCH_SYSTEMS.length))
    );
    selectSystem(nextIdx);
  });

  return (
    <div className="min-h-screen bg-white text-[#0B2340] font-sans">
      <Navbar />

      <main className="pt-28 sm:pt-32 lg:pt-36 pb-20">
        {/* Hero Header */}
        <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-14 border-b border-slate-100">
          <Link
            href="/#labview-testing"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#536578] hover:text-[#E7651A] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E7651A] mb-3">
                LABVIEW &amp; NI TESTSTAND · ARCHITECTURE &amp; VALIDATION SYSTEMS
              </p>
              <h1 className="text-[clamp(2.2rem,4.8vw,3.9rem)] font-black tracking-[-0.035em] leading-[1.03] text-[#0B2340]">
                LabVIEW &amp; NI TestStand Architecture &amp; Test Systems<span className="text-[#E7651A]">.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#536578] leading-relaxed mt-5 max-w-3xl">
                A complete engineering guide to how VEST Innovations designs scalable NI TestStand test executives powered by modular LabVIEW code modules, Hardware Abstraction Layers (HAL), and automated test benches for optical PCB inspection, automotive ECU validation, EOL lines, shielded RF testing, vehicle harnesses, and battery cell grading.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-8">
                <a
                  href="#test-systems-breakdown"
                  className="inline-flex items-center gap-2.5 rounded-none border-1.5 border-[#0B2340] bg-[#0B2340] text-white hover:bg-[#E7651A] hover:border-[#E7651A] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>Explore Test System Architectures</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2.5 rounded-none border-1.5 border-[#0B2340] text-[#0B2340] hover:border-[#E7651A] hover:text-[#E7651A] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>Request Custom Architecture</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 shadow-[0_18px_40px_-14px_rgba(11,35,64,0.1)]">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-white border border-slate-200/80">
                  <Image
                    src="/NI TestStand Laptop Workstation.png"
                    alt="NI TestStand Automated Test Management & LabVIEW Execution"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain object-center p-3"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: 4-Layer LabVIEW & NI TestStand Architecture */}
        <section className="w-full bg-[#F8FAFC] border-b border-slate-100">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-22">
            {/* Clean Two-Line Toggle Headline + Pill CTA */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12 sm:mb-14">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.15] text-[#0B2340]">
                How NI TestStand &amp;
                <br />
                LabVIEW{' '}
                <button
                  type="button"
                  role="switch"
                  aria-checked={showLayerSpecs}
                  onClick={() => setShowLayerSpecs((prev) => !prev)}
                  aria-label="Toggle technical specification bullets"
                  title={showLayerSpecs ? 'Hide detailed layer specs' : 'Show detailed layer specs'}
                  className={`inline-flex items-center align-middle w-14 h-8 sm:w-16 sm:h-9 rounded-full p-1 transition-colors duration-300 cursor-pointer mx-1 ${
                    showLayerSpecs ? 'bg-[#E7651A]' : 'bg-[#0B2340]'
                  }`}
                >
                  <span
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                      showLayerSpecs ? 'translate-x-6 sm:translate-x-7' : 'translate-x-0'
                    }`}
                  />
                </button>{' '}
                work together.
              </h2>

              <Link
                href="/book"
                className="inline-flex items-center gap-2.5 self-start md:self-center rounded-full bg-[#1C232D] hover:bg-[#E7651A] text-white px-6 py-3.5 text-sm font-semibold shadow-sm transition-colors shrink-0"
              >
                <Rocket className="w-4 h-4" />
                <span>Let&apos;s build something</span>
              </Link>
            </div>

            {/* 3x2 Clean Feature Grid with Floating Active Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {ARCHITECTURE_LAYERS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = idx === activeArchIdx;
                return (
                  <div
                    key={item.name}
                    onMouseEnter={() => setActiveArchIdx(idx)}
                    onClick={() => setActiveArchIdx(idx)}
                    className={`rounded-2xl p-7 sm:p-8 transition-all duration-300 cursor-default ${
                      isActive
                        ? 'bg-white shadow-[0_20px_50px_-12px_rgba(11,35,64,0.1)]'
                        : 'bg-transparent hover:bg-white/60'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 mb-5 transition-colors duration-300 ${
                        isActive ? 'text-[#E7651A]' : 'text-[#1C232D]'
                      }`}
                    />
                    <h3 className="text-[17px] sm:text-lg font-bold text-[#0B2340] tracking-tight">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#536578] leading-relaxed mt-2.5">
                      {item.details}
                    </p>

                    {showLayerSpecs && (
                      <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5">
                        {item.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2 text-xs font-semibold text-[#0B2340]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#E7651A] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 2: TestStand Process Models + Step-by-Step Workflow */}
        <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-18 border-b border-slate-100">
          <div className="max-w-3xl mb-10">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E7651A] mb-2">
              EXECUTION STRATEGIES
            </p>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0B2340]">
              NI TestStand Process Models &amp; Test Flow
            </h2>
            <p className="text-sm sm:text-base text-[#536578] leading-relaxed mt-3">
              We configure the exact TestStand process model suited to your fixture geometry, cycle-time target, and UUT socket count.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-14">
            {PROCESS_MODELS.map((model) => (
              <div
                key={model.title}
                className="rounded-2xl bg-slate-50 border border-slate-200/80 p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-mono font-bold text-[#E7651A]">
                    {model.tag}
                  </span>
                  <h3 className="text-xl font-bold text-[#0B2340] mt-4">{model.title}</h3>
                  <p className="text-sm text-[#536578] leading-relaxed mt-2.5">{model.summary}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200/80">
                  <p className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    Typical Applications
                  </p>
                  <p className="text-xs font-bold text-[#0B2340] mt-1">{model.useCase}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 5-Stage Sequence Workflow */}
          <div className="rounded-3xl bg-[#0B2340] text-white p-7 sm:p-10">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E7651A] mb-2">
              END-TO-END SEQUENCE LIFECYCLE
            </p>
            <h3 className="text-xl sm:text-2xl font-bold mb-8">
              Five-Stage Automated Test Execution Flow
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {EXECUTION_WORKFLOW.map((stage) => (
                <div key={stage.step} className="border-t border-white/15 pt-4">
                  <span className="font-mono text-xs font-black text-[#E7651A]">{stage.step}</span>
                  <h4 className="text-sm font-bold text-white mt-2">{stage.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed mt-2">{stage.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: Scroll-Driven Showcase for the 6 Automated Test Bench Architectures */}
        <section id="test-systems-breakdown" className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-18">
          <div className="max-w-3xl mb-10 lg:mb-12">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E7651A] mb-2">
              AUTOMATED TEST BENCH ARCHITECTURES
            </p>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0B2340]">
              How LabVIEW &amp; NI TestStand Power Each Test System
            </h2>
            <p className="text-sm sm:text-base text-[#536578] leading-relaxed mt-3">
              Scroll smoothly to step through how NI TestStand and modular LabVIEW code run each industrial test bench.
            </p>
          </div>

          {/* Desktop Scroll-Locked Track (lg: 420vh sticky stage; mobile uses sticky top image + scroll triggers) */}
          <div ref={scrollTrackRef} className="relative lg:h-[420vh]">
            <div className="lg:sticky lg:top-24 lg:min-h-[calc(100vh-7rem)] lg:flex lg:items-center">
              <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Desktop Left Column: Scroll-Synced System Numbering & Full Technical Content */}
                <div className="hidden lg:flex lg:col-span-5 flex-col justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSystem.num}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="font-mono text-xs font-bold tracking-[0.2em] text-slate-400">
                          {activeSystem.num} — {String(TEST_BENCH_SYSTEMS.length).padStart(2, '0')}
                        </span>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E7651A]">
                          {activeSystem.tag}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-black tracking-tight leading-[1.1] text-[#0B2340]">
                        {activeSystem.title}
                      </h3>
                      <p className="text-xs font-mono font-semibold text-slate-500 mt-1.5">
                        {activeSystem.subtitle}
                      </p>

                      <p className="text-sm sm:text-[15px] text-[#536578] leading-relaxed mt-4">
                        {activeSystem.overview}
                      </p>

                      <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                        <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#0B2340] flex items-center gap-2">
                          <Workflow className="w-3.5 h-3.5 text-[#E7651A]" />
                          <span>NI TestStand &amp; LabVIEW Execution Flow</span>
                        </p>
                        <p className="text-xs sm:text-[13px] text-[#536578] leading-relaxed mt-1.5">
                          {activeSystem.teststandIntegration}
                        </p>
                      </div>

                      <ul className="mt-4 space-y-2">
                        {activeSystem.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] font-semibold text-[#0B2340] leading-snug"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#E7651A] shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {activeSystem.protocolsAndStack.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded-md bg-slate-100 text-[11px] font-bold text-[#0B2340]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Shared Right Column (Sticky top on mobile; sticky split stage on desktop) */}
                <div className="lg:col-span-7 sticky top-20 z-20 bg-white pb-3 lg:static lg:bg-transparent lg:pb-0">
                  <div
                    onClick={() =>
                      selectSystem((activeSystemIdx + 1) % TEST_BENCH_SYSTEMS.length)
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        selectSystem((activeSystemIdx + 1) % TEST_BENCH_SYSTEMS.length);
                      }
                    }}
                    aria-label={`Next system: ${TEST_BENCH_SYSTEMS[(activeSystemIdx + 1) % TEST_BENCH_SYSTEMS.length].title}`}
                    className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-[min(560px,calc(100vh-10rem))] rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-[0_20px_50px_-14px_rgba(11,35,64,0.12)] cursor-pointer select-none group"
                  >
                    {/* Steady previous image underneath so stepped wipe always reveals cleanly */}
                    <Image
                      src={prevSystem.image}
                      alt={prevSystem.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center"
                    />

                    {/* 8-Column Stepped Staircase Wipe Reveal matching reference video */}
                    <div key={activeSystem.num} className="absolute inset-0">
                      {Array.from({ length: 8 }, (_, col) => {
                        const leftPct = (col * 100) / 8;
                        const rightPct = Math.max(0, 100 - ((col + 1) * 100) / 8 - 0.2);
                        const isInitial = prevSystemIdx === activeSystemIdx;
                        return (
                          <motion.div
                            key={col}
                            initial={{
                              clipPath: isInitial
                                ? `inset(0% ${rightPct}% 0% ${leftPct}%)`
                                : `inset(100% ${rightPct}% 0% ${leftPct}%)`,
                            }}
                            animate={{
                              clipPath: `inset(0% ${rightPct}% 0% ${leftPct}%)`,
                            }}
                            transition={{
                              duration: isInitial ? 0 : 0.42,
                              delay: isInitial ? 0 : col * 0.045,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={activeSystem.image}
                              alt={activeSystem.alt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 58vw"
                              className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                            />
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Mobile Scroll-Triggered System List (< lg) synced with pinned top stepped-wipe image */}
                <div className="flex flex-col gap-6 lg:hidden mt-2">
                  {TEST_BENCH_SYSTEMS.map((sys, idx) => (
                    <motion.div
                      key={sys.num}
                      onViewportEnter={() => {
                        if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                          selectSystem(idx);
                        }
                      }}
                      viewport={{ amount: 0.55 }}
                      className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs font-bold tracking-[0.18em] text-slate-400">
                          {sys.num} — {String(TEST_BENCH_SYSTEMS.length).padStart(2, '0')}
                        </span>
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#E7651A]">
                          {sys.tag}
                        </span>
                      </div>
                      <h3 className="text-xl font-black text-[#0B2340]">{sys.title}</h3>
                      <p className="text-xs font-mono font-semibold text-slate-500 mt-1">{sys.subtitle}</p>
                      <p className="text-sm text-[#536578] leading-relaxed mt-3">{sys.overview}</p>
                      <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
                        <p className="text-[10.5px] font-mono font-bold uppercase tracking-[0.14em] text-[#0B2340] flex items-center gap-1.5">
                          <Workflow className="w-3.5 h-3.5 text-[#E7651A]" />
                          <span>NI TestStand &amp; LabVIEW Flow</span>
                        </p>
                        <p className="text-xs text-[#536578] leading-relaxed mt-1.5">
                          {sys.teststandIntegration}
                        </p>
                      </div>
                      <ul className="mt-3.5 space-y-1.5">
                        {sys.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-xs font-semibold text-[#0B2340]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#E7651A] shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Software Toolkits & Technical FAQs */}
        <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-4 pb-12">
          <div className="rounded-3xl bg-slate-50 border border-slate-200/80 p-7 sm:p-10 lg:p-12">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E7651A] mb-2">
                SOFTWARE &amp; DRIVER TOOLKITS
              </p>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0B2340]">
                Core LabVIEW &amp; NI TestStand Engineering Stack
              </h2>
              <p className="text-sm sm:text-base text-[#536578] mt-2.5">
                Every VEST test station combines modular LabVIEW libraries, deterministic NI drivers, and standardized TestStand reporting pipelines.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SOFTWARE_TOOLKITS.map((kit) => {
                const Icon = kit.icon;
                return (
                  <div
                    key={kit.name}
                    className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm"
                  >
                    <Icon className="w-5 h-5 text-[#E7651A] mb-3.5" />
                    <h3 className="text-base font-bold text-[#0B2340]">{kit.name}</h3>
                    <p className="text-sm text-[#536578] leading-relaxed mt-2">{kit.detail}</p>
                  </div>
                );
              })}
            </div>

            {/* FAQs */}
            <div className="mt-14 pt-10 border-t border-slate-200">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E7651A] mb-2">
                ENGINEERING FAQ
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-[#0B2340] mb-6">
                Common Questions on LabVIEW &amp; NI TestStand
              </h3>
              <div className="space-y-3">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold text-[#0B2340]">{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#E7651A] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm text-[#536578] leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Contact Banner */}
            <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <h3 className="text-lg font-bold text-[#0B2340]">
                  Need a custom LabVIEW &amp; NI TestStand system for your product line?
                </h3>
                <p className="text-sm text-[#536578] mt-1">
                  Share your UUT requirements, instrumentation, and reporting needs with our engineering team.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-none border-1.5 border-[#0B2340] bg-[#0B2340] text-white hover:bg-[#E7651A] hover:border-[#E7651A] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] transition-colors shrink-0"
              >
                <span>CONTACT ENGINEERING TEAM</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
