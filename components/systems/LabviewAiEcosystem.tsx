'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Scan,
  Settings,
} from 'lucide-react';

interface StackColumn {
  category: string;
  title: string;
  summary: string;
  items: string[];
  image: string;
  imageAlt: string;
  imageFit: 'cover' | 'contain';
  imageBg: string;
  customDiagram?: 'vision';
  imageOrderClass: string;
  textOrderClass: string;
}

const STACK_COLUMNS: StackColumn[] = [
  {
    category: 'HARDWARE',
    title: 'NI DAQ & Edge Targets',
    summary:
      'Deterministic multi-chassis acquisition and vision hardware engineered for 24/7 factory test rigs.',
    items: [
      'NI CompactRIO (cRIO-904x / 905x FPGA)',
      'NI PXI / PXIe Express High-Speed Chassis',
      'NI CompactDAQ Modular Measurement',
      'GigE Vision & CoaXPress Strobe Cameras',
    ],
    image: '/images/labview-ai/stack-01-daq.jpg',
    imageAlt: 'National Instruments cDAQ-9173 modular measurement chassis hardware',
    imageFit: 'contain',
    imageBg: 'bg-[#F5F7FA]',
    imageOrderClass: 'order-1 lg:order-1',
    textOrderClass: 'order-2 lg:order-2',
  },
  {
    category: 'AI RUNTIME',
    title: 'Inference & Vision Frameworks',
    summary:
      'Offline quantized deep learning and machine vision deployed directly inside deterministic LabVIEW loops.',
    items: [
      'ONNX Runtime (Quantized Edge CPU / GPU)',
      'LabVIEW Python Node (PyTorch & OpenCV)',
      'NVIDIA TensorRT & CUDA Acceleration',
      'NI Vision Development & Golden-Envelope AI',
    ],
    image: '/images/labview-ai/stack-02-vision.png',
    imageAlt: 'Vision inference request handler pipeline diagram',
    imageFit: 'contain',
    imageBg: 'bg-white',
    customDiagram: 'vision',
    imageOrderClass: 'order-3 lg:order-3',
    textOrderClass: 'order-4 lg:order-4',
  },
  {
    category: 'FIELDBUS',
    title: 'PLC & Plant Integration',
    summary:
      'Bidirectional safety-isolated bridges uniting edge AI models with plant-floor PLCs and cell diverters.',
    items: [
      'Siemens S7-1200 / S7-1500 (PROFINET)',
      'Allen-Bradley ControlLogix (EtherNet/IP)',
      'Omron NX/NJ & Mitsubishi iQ-R PLCs',
      'OPC UA Server/Client & Modbus TCP Bridges',
    ],
    image: '/images/labview-ai/stack-03-plc.jpg',
    imageAlt: 'Controls engineer programming industrial PLC panel across dual monitors',
    imageFit: 'cover',
    imageBg: 'bg-slate-900',
    imageOrderClass: 'order-5 lg:order-6',
    textOrderClass: 'order-6 lg:order-5',
  },
  {
    category: 'TELEMETRY',
    title: 'Historians & Dashboards',
    summary:
      'End-to-end serialized waveform storage, SQL traceability, and live OEE analytics across shifts.',
    items: [
      'Lossless NI TDMS Waveform Streaming',
      'PostgreSQL, MS SQL & TimescaleDB Sync',
      'WinCC, Ignition & FactoryTalk SCADA',
      'Automated PDF Test Certs & Drift Alerts',
    ],
    image: '/images/labview-ai/stack-04-telemetry.jpg',
    imageAlt: 'Engineering team reviewing production OEE and yield charts on laptop',
    imageFit: 'cover',
    imageBg: 'bg-slate-100',
    imageOrderClass: 'order-7 lg:order-8',
    textOrderClass: 'order-8 lg:order-7',
  },
];

interface UseCaseCard {
  title: string;
  description: string;
  details: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

const USE_CASES: UseCaseCard[] = [
  {
    title: 'EV Drivetrain & NVH Acoustic Inspection',
    description:
      'Real-time vibration and acoustic classification during TestStand EOL spin tests to isolate gear whine and bearing faults automatically.',
    details:
      'Synchronized IEPE accelerometers, near-field microphones, and traction inverter torque channels sample through 24-bit NI DAQ modules and score harmonic order tracks in real time at full line takt rates.',
    highlights: [
      '204.8 kS/s simultaneous IEPE & acoustic capture',
      'Order-spectrum gear mesh & bearing fault isolation',
      'FPGA-synchronized RPM, torque ripple & current sync',
      'Automated TestStand PASS/FAIL & serialized TDMS logs',
    ],
    image: '/images/labview-ai/case-01-ev-drivetrain.jpg',
    imageAlt:
      'Electric vehicle drivetrain assembly with high-voltage orange harnesses on a production test rig',
  },
  {
    title: 'PCB & Precision Assembly Vision Sorting',
    description:
      'Multi-camera LabVIEW Vision inspection verifying solder joints, laser codes, and micro-defects with sub-10 ms PLC diverters.',
    details:
      'Encoder-locked strobe lighting and quantized local ONNX models inspect high-density PCBs and precision castings on the fly—isolating solder bridges, lifted leads, and burr tolerances before units exit the cell.',
    highlights: [
      'Encoder-locked multi-angle GigE Vision inspection',
      'Sub-10 ms quantized defect & OCR verification',
      'Direct PROFINET & EtherNet/IP reject gate trigger',
      'Auto-archived defect frame overlays per serial ID',
    ],
    image: '/images/labview-ai/case-02-pcb-vision.jpg',
    imageAlt:
      'Automated robotic placement arm and inline optical PCB inspection station',
  },
  {
    title: 'Continuous Pump & Spindle Health AI',
    description:
      'CompactRIO edge nodes scoring live FFT spectra and envelope trends to catch imbalance, wear, and cavitation early.',
    details:
      'Embedded FPGA filtering tracks RMS velocity, crest factor, and thermal delta continuously across multi-shift CNC spindles and hydraulic manifolds—triggering predictive maintenance before catastrophic failure.',
    highlights: [
      '24/7 on-chassis CompactRIO FPGA FFT extraction',
      'Local unsupervised anomaly scoring with zero cloud lag',
      'Pre-alarm PLC feed-hold & torque interlocks',
      'Live WinCC / Ignition SCADA bearing drift alerts',
    ],
    image: '/images/labview-ai/case-03-spindle-health.jpg',
    imageAlt:
      'Precision CNC machining spindle and hydraulic pump manifold monitored for vibration anomalies',
  },
  {
    title: 'Multi-Line Yield & Root-Cause Dashboards',
    description:
      'Unified TestStand batch data, PLC counters, and AI yield trends inside live SQL engineering dashboards across plants.',
    details:
      'Centralized historian pipelines correlate first-pass yield, Pareto failure modes, calibration drift, and bottleneck cycle times into role-based dashboards with automated shift PDF summaries.',
    highlights: [
      'Unified MS SQL, PostgreSQL & TimescaleDB sync',
      'Live FPY, Pareto defect & OEE shift scorecards',
      'Automated Cpk / Ppk trend & drift detection',
      'One-click serialized batch audit & shift PDF reports',
    ],
    image: '/images/labview-ai/case-04-yield-dashboards.jpg',
    imageAlt:
      'Production engineer reviewing real-time plant yield and root-cause telemetry charts on a wide monitor',
  },
];

function mapRibbonStage(progress: number): number {
  if (progress < 0.28) return 0;
  if (progress < 0.54) return 1;
  if (progress < 0.78) return 2;
  return 3;
}

function AnimatedVisionFramework({
  shouldReduceMotion,
}: {
  shouldReduceMotion: boolean | null;
}) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 1250);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  const nodes = [
    { key: 'input', line1: 'Input Image', line2: '' },
    { key: 'handler', line1: 'VNImage', line2: 'RequestHandler' },
    { key: 'request', line1: 'VNRequest', line2: '' },
    { key: 'obs', line1: 'VNObservation', line2: '' },
  ];

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center px-3 py-6 bg-white select-none">
      <h4 className="font-display text-lg sm:text-xl font-black text-[#0B2340] tracking-tight mb-6">
        Vision Framework
      </h4>

      <div className="flex items-start justify-center w-full max-w-[320px]">
        {nodes.map((node, idx) => {
          const isActive = idx === activeStep;
          const arrowActive = !shouldReduceMotion && idx === activeStep;

          return (
            <React.Fragment key={node.key}>
              {/* Pipeline Stage Node */}
              <button
                type="button"
                onClick={() => setActiveStep(idx)}
                className="flex flex-col items-center text-center group focus:outline-none cursor-pointer w-[56px] sm:w-[62px] shrink-0"
              >
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: isActive ? -4 : 0,
                          scale: isActive ? 1.08 : 1,
                        }
                  }
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-xl border-2 flex items-center justify-center transition-colors duration-300 ${
                    isActive
                      ? 'border-[#E7651A] bg-[#FFF5EE] shadow-[0_10px_22px_-6px_rgba(231,101,26,0.35)]'
                      : 'border-[#5B9BD5]/70 bg-white group-hover:border-[#0B2340]'
                  }`}
                >
                  {node.key === 'input' && (
                    <ImageIcon
                      className={`w-5 h-5 transition-colors ${
                        isActive ? 'text-[#E7651A]' : 'text-slate-400'
                      }`}
                      strokeWidth={1.75}
                    />
                  )}

                  {node.key === 'handler' && (
                    <motion.div
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { rotate: isActive ? 180 : 0 }
                      }
                      transition={{ duration: 0.85, ease: 'easeInOut' }}
                    >
                      <Settings
                        className={`w-5 h-5 transition-colors ${
                          isActive ? 'text-[#E7651A]' : 'text-slate-400'
                        }`}
                        strokeWidth={1.75}
                      />
                    </motion.div>
                  )}

                  {node.key === 'request' && (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      className={`w-6 h-6 transition-colors ${
                        isActive ? 'text-[#E7651A]' : 'text-slate-400'
                      }`}
                    >
                      <line x1="5" y1="6" x2="12" y2="12" />
                      <line x1="5" y1="18" x2="12" y2="12" />
                      <line x1="5" y1="6" x2="19" y2="8" />
                      <line x1="5" y1="18" x2="19" y2="16" />
                      <line x1="12" y1="12" x2="19" y2="8" />
                      <line x1="12" y1="12" x2="19" y2="16" />
                      <circle cx="5" cy="6" r="1.8" fill="currentColor" />
                      <circle cx="5" cy="18" r="1.8" fill="currentColor" />
                      <circle cx="12" cy="12" r="2" fill="currentColor" />
                      <circle cx="19" cy="8" r="1.8" fill="currentColor" />
                      <circle cx="19" cy="16" r="1.8" fill="currentColor" />
                    </svg>
                  )}

                  {node.key === 'obs' && (
                    <motion.div
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { scale: isActive ? [1, 1.14, 1] : 1 }
                      }
                      transition={{ duration: 0.7 }}
                    >
                      <Scan
                        className={`w-5 h-5 transition-colors ${
                          isActive ? 'text-[#E7651A]' : 'text-slate-400'
                        }`}
                        strokeWidth={1.75}
                      />
                    </motion.div>
                  )}
                </motion.div>

                <span
                  className={`mt-2 text-[9.5px] sm:text-[10px] leading-tight font-semibold transition-colors ${
                    isActive ? 'text-[#0B2340] font-bold' : 'text-slate-600'
                  }`}
                >
                  {node.line1}
                  {node.line2 && (
                    <>
                      <br />
                      {node.line2}
                    </>
                  )}
                </span>
              </button>

              {/* Connecting Animated Arrow between Nodes */}
              {idx < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="relative flex items-center justify-center w-5 sm:w-6 h-12 sm:h-[52px] shrink-0"
                >
                  <div className="relative w-full h-[2px] bg-[#5B9BD5]/55">
                    {arrowActive && (
                      <motion.span
                        initial={{ left: '0%', opacity: 0.4 }}
                        animate={{ left: '85%', opacity: 1 }}
                        transition={{ duration: 0.55, ease: 'easeOut' }}
                        className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#E7651A]"
                      />
                    )}
                    <span className="absolute -right-0.5 top-1/2 -translate-y-1/2 border-y-[3.5px] border-y-transparent border-l-[5px] border-l-[#5B9BD5]" />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

export default function LabviewAiEcosystem() {
  const ribbonTrackRef = useRef<HTMLDivElement | null>(null);
  const [activeCase, setActiveCase] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ribbonTrackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const nextIdx = mapRibbonStage(Math.max(0, Math.min(1, latest)));
    setActiveCase((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const scrollToCase = (idx: number) => {
    const clamped = Math.max(0, Math.min(USE_CASES.length - 1, idx));
    setActiveCase(clamped);
    if (
      typeof window !== 'undefined' &&
      window.innerWidth >= 1024 &&
      ribbonTrackRef.current
    ) {
      const rect = ribbonTrackRef.current.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const targets = [0.12, 0.4, 0.66, 0.9];
      window.scrollTo({
        top: trackTop + scrollable * targets[clamped],
        behavior: 'smooth',
      });
    }
  };

  const currentCase = USE_CASES[activeCase];
  const isCardLeft = activeCase % 2 === 0;

  return (
    <section
      id="labview-ai-ecosystem"
      className="pt-20 sm:pt-28 pb-10 bg-[#F8FAFC] border-t border-slate-200/80 relative overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Part A: Integrated Hardware & AI Stack — 2x4 Architectural Checkerboard */}
        <div className="mb-10">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-black text-[#0B2340] tracking-[-0.03em] leading-[1.08] max-w-3xl">
            Engineered Across NI Hardware,{' '}
            <span className="text-[#E7651A]">Edge AI &amp; Factory PLCs.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200/90 bg-white shadow-xs mb-20">
          {STACK_COLUMNS.map((col, idx) => (
            <React.Fragment key={col.category}>
              {/* Photo or Interactive Diagram Tile */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`relative min-h-[270px] sm:min-h-[295px] lg:min-h-[330px] overflow-hidden border border-slate-200/70 ${col.imageBg} ${col.imageOrderClass}`}
              >
                {col.customDiagram === 'vision' ? (
                  <AnimatedVisionFramework shouldReduceMotion={shouldReduceMotion} />
                ) : (
                  <Image
                    src={col.image}
                    alt={col.imageAlt}
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={
                      col.imageFit === 'contain'
                        ? 'object-contain object-center p-4'
                        : 'object-cover object-center'
                    }
                  />
                )}
              </motion.div>

              {/* Centered Editorial Spec Tile */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 + 0.05 }}
                className={`flex flex-col items-center justify-center text-center p-6 sm:p-7 lg:p-8 bg-white border border-slate-200/70 min-h-[270px] sm:min-h-[295px] lg:min-h-[330px] ${col.textOrderClass}`}
              >
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#E7651A] mb-2">
                  {col.category}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0B2340] mb-2.5 leading-snug">
                  {col.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#536578] leading-relaxed mb-4 max-w-[260px]">
                  {col.summary}
                </p>
                <ul className="space-y-1.5 border-t border-slate-100 pt-3 w-full">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="text-[12.5px] sm:text-[13px] font-medium text-[#2B4159] leading-snug"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Part B: Industry Use Cases — Scroll-Animated Horizontal Ribbon One by One */}
      <div ref={ribbonTrackRef} className="relative lg:h-[310vh]">
        <div className="lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center py-12 sm:py-16">
          <div className="max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
            {/* Heading + Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B2340] tracking-tight">
                  Built for Real Factory Conditions.
                </h3>
              </div>

              <div className="flex items-center gap-4 self-start md:self-auto">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      scrollToCase(
                        activeCase === 0 ? USE_CASES.length - 1 : activeCase - 1
                      )
                    }
                    aria-label="Previous application"
                    className="w-9 h-9 rounded-full border border-slate-200 bg-white text-[#0B2340] hover:border-[#E7651A] hover:text-[#E7651A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      scrollToCase((activeCase + 1) % USE_CASES.length)
                    }
                    aria-label="Next application"
                    className="w-9 h-9 rounded-full border border-slate-200 bg-white text-[#0B2340] hover:border-[#E7651A] hover:text-[#E7651A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0B2340] hover:text-[#E7651A] transition-colors"
                >
                  <span>Explore Case Studies</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Scroll-Driven Alternating Split Showcase: Image & Content Flip & Animate In */}
            <div className="relative py-2 sm:py-4 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCase.title}
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 lg:grid-cols-12 items-center"
                >
                  {/* Floating White Content Card (Left on 01/03, Right on 02/04) */}
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, x: isCardLeft ? -36 : 36, y: 12 }
                    }
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, x: isCardLeft ? -24 : 24 }
                    }
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className={`order-2 lg:order-none lg:row-start-1 self-center relative z-20 -mt-10 mx-3 sm:mx-6 lg:mt-0 lg:mx-0 rounded-2xl bg-white border border-slate-100 shadow-[0_24px_60px_-16px_rgba(11,35,64,0.18)] p-6 sm:p-8 lg:p-10 space-y-4 ${
                      isCardLeft
                        ? 'lg:col-start-1 lg:col-span-5'
                        : 'lg:col-start-8 lg:col-span-5'
                    }`}
                  >
                    <h4 className="font-display text-2xl sm:text-[1.75rem] lg:text-[1.95rem] font-extrabold text-[#E7651A] leading-tight">
                      {currentCase.title}
                    </h4>

                    <p className="text-sm sm:text-base text-[#233952] leading-relaxed font-medium">
                      {currentCase.description}
                    </p>

                    <p className="text-xs sm:text-[14px] text-[#536578] leading-relaxed">
                      {currentCase.details}
                    </p>

                    <ul className="space-y-2 pt-3 border-t border-slate-100">
                      {currentCase.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2.5 text-xs sm:text-[13.5px] font-medium text-[#2B4159] leading-snug"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E7651A] mt-1.5 shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Large Feature Image (Right on 01/03, Left on 02/04) */}
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : {
                            opacity: 0,
                            x: isCardLeft ? 40 : -40,
                            scale: 0.97,
                          }
                    }
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, x: isCardLeft ? 28 : -28 }
                    }
                    transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
                    className={`order-1 lg:order-none lg:row-start-1 relative z-10 w-full h-[320px] sm:h-[440px] lg:h-[580px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-[0_22px_50px_-16px_rgba(11,35,64,0.22)] ${
                      isCardLeft
                        ? 'lg:col-start-5 lg:col-span-8'
                        : 'lg:col-start-1 lg:col-span-8'
                    }`}
                  >
                    <Image
                      src={currentCase.image}
                      alt={currentCase.imageAlt}
                      fill
                      quality={95}
                      sizes="(max-width: 1024px) 100vw, 67vw"
                      className="object-cover object-center"
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
