'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

interface GridImage {
  src: string;
  alt: string;
}

interface ArchitectureStage {
  id: string;
  index: string;
  eyebrow: string;
  stageLabel: string;
  body: string;
  details: string;
  points: string[];
  specs: { label: string; value: string }[];
  gridImages: [GridImage, GridImage, GridImage, GridImage, GridImage, GridImage];
}

const ARCHITECTURE_STAGES: ArchitectureStage[] = [
  {
    id: 'stage-01',
    index: '01',
    eyebrow: 'SENSOR & PLC DATA CAPTURE',
    stageLabel: 'Synchronized High-Speed Acquisition',
    body: 'Hardware-timed analog, triaxial vibration, thermal, and GigE Vision capture across NI CompactRIO, PXI, and PROFINET PLCs with microsecond determinism.',
    details:
      'Every sensor channel locks to a unified chassis sample clock and synchronized industrial fieldbus polling cycle—eliminating timing jitter between fast DAQ waveforms and shop-floor PLC triggers.',
    points: [
      '24-bit simultaneous analog, IEPE & thermocouple sampling',
      'Deterministic OPC UA, PROFINET & EtherNet/IP tag polling',
      'Encoder-locked GigE Vision & CoaXPress frame triggers',
      'Cross-chassis hardware timestamp alignment for EOL benches',
    ],
    specs: [
      { label: 'Sampling Rate', value: 'Up to 1 MS/s Synced' },
      { label: 'PLC Polling', value: '< 1 ms PROFINET / OPC UA' },
    ],
    gridImages: [
      {
        src: '/images/labview-ai/stage1-1.jpg',
        alt: 'Proximity sensors and pneumatic actuator instrumented on production conveyor',
      },
      {
        src: '/images/labview-ai/stage1-2.jpg',
        alt: 'Embedded edge processor hardware capturing high-speed I/O lines',
      },
      {
        src: '/images/labview-ai/stage1-3.jpg',
        alt: 'Custom embedded DAQ interface board with USB-C and header pins',
      },
      {
        src: '/images/labview-ai/stage1-4.jpg',
        alt: 'Automated chip inspection and pick-and-place SMT production station',
      },
      {
        src: '/images/labview-ai/stage1-5.jpg',
        alt: 'Industrial DIN-rail Ethernet PLC and terminal acquisition enclosure',
      },
      {
        src: '/images/labview-ai/stage1-6.jpg',
        alt: 'Shop-floor inductive sensor array wired into automation station',
      },
    ],
  },
  {
    id: 'stage-02',
    index: '02',
    eyebrow: 'EDGE SIGNAL CONDITIONING',
    stageLabel: 'FPGA Filtering & Feature Prep',
    body: 'LabVIEW FPGA filters, FFT spectral extraction, ROI normalization, and zero-drop TDMS circular buffers prepare crisp feature streams directly at the chassis.',
    details:
      'Raw electrical noise and plant EMI are stripped on-chassis in real time before inference runs—guaranteeing clean order tracks, phase-locked bursts, and lossless ring capture around every event.',
    points: [
      'On-FPGA FIR/IIR filtering, RMS, kurtosis & order tracking',
      'Lossless pre-trigger & post-fault TDMS circular buffering',
      'Automated strobe gain & region-of-interest normalization',
      'Deterministic DMA FIFO streaming directly to host memory',
    ],
    specs: [
      { label: 'DSP Engine', value: 'NI LabVIEW FPGA' },
      { label: 'Waveform Log', value: 'Zero-Drop TDMS Ring' },
    ],
    gridImages: [
      {
        src: '/images/labview-ai/stage2-1.jpg',
        alt: 'Industrial switchgear cabinets with precision analog and digital meters',
      },
      {
        src: '/images/labview-ai/stage2-2.jpg',
        alt: 'Isolated BNC accelerometer signal conditioning DAQ hardware',
      },
      {
        src: '/images/labview-ai/stage2-3.png',
        alt: 'Allen-Bradley DIN-rail signal conditioning isolation modules',
      },
      {
        src: '/images/labview-ai/stage2-4.jpg',
        alt: 'Precision optical wafer probing and micro-signal acquisition stage',
      },
      {
        src: '/images/labview-ai/stage2-5.jpg',
        alt: 'High-frequency oscilloscope waveform filtering over embedded hardware',
      },
      {
        src: '/images/labview-ai/stage2-6.jpg',
        alt: 'Dual-output isolating DIN-rail signal converter in control panel',
      },
    ],
  },
  {
    id: 'stage-03',
    index: '03',
    eyebrow: 'ONNX & VISION EDGE INFERENCE',
    stageLabel: 'Sub-12 ms Deterministic Scoring',
    body: 'Quantized vision segmentation and autoencoder anomaly scoring run locally inside LabVIEW on industrial PCs with zero internet dependency.',
    details:
      'Trained PyTorch and vision models run offline on edge CPU or NVIDIA GPU targets—evaluating each unit against dynamic golden envelopes while archiving annotated defect crops per serial ID.',
    points: [
      'Local ONNX Runtime & TensorRT acceleration in LabVIEW',
      'Dynamic confidence bounds & golden-unit envelope checks',
      'Serialized defect image overlays logged per unit ID',
      'Zero cloud dependency for 24/7 uninterrupted plant shifts',
    ],
    specs: [
      { label: 'Inference Speed', value: '< 12 ms Local ONNX' },
      { label: 'Runtime Mode', value: '100% Offline Edge' },
    ],
    gridImages: [
      {
        src: '/images/labview-ai/stage3-1.jpg',
        alt: 'Robotic arm optical vision camera scanning inline PCB assemblies',
      },
      {
        src: '/images/labview-ai/stage3-2.jpg',
        alt: 'Overhead industrial smart camera and edge inference computer inspecting parts on conveyor',
      },
      {
        src: '/images/labview-ai/stage3-3.jpg',
        alt: 'Embedded vision compute board with camera ribbon interface and I/O triggers',
      },
      {
        src: '/images/labview-ai/stage3-4.jpg',
        alt: 'Compact industrial edge AI inference computer and GPU accelerator module',
      },
      {
        src: '/images/labview-ai/stage3-5.jpg',
        alt: 'Real-time ONNX vision quality inspection HUD displaying PASS verdict',
      },
      {
        src: '/images/labview-ai/arch-onnx-vision.jpg',
        alt: 'Industrial control panel HMI and schematic tablet verifying edge AI vision logic',
      },
    ],
  },
  {
    id: 'stage-04',
    index: '04',
    eyebrow: 'PLC REJECTS & SAFETY INTERLOCKS',
    stageLabel: 'Fail-Safe Actuation & SCADA OEE',
    body: 'Immediate PASS/FAIL diverter actuation paired with dual-channel safety watchdogs, operator HMI fault overlays, and automated SQL batch traceability.',
    details:
      'Hardwired E-Stop relays and factory PLCs retain deterministic safety authority over motion and breakers while LabVIEW AI continuously updates adaptive tolerances and SCADA OEE dashboards.',
    points: [
      'Dual-channel watchdog & hardware E-Stop relay isolation',
      'Sub-cycle pneumatic diverter & servo torque reject commands',
      'WinCC & Ignition HMI live fault overlays with alarm push',
      'Automated MS SQL / PostgreSQL OEE & shift PDF reporting',
    ],
    specs: [
      { label: 'Safety Integrity', value: 'Hardwired Relay + PLC' },
      { label: 'Traceability', value: 'SQL / Ignition SCADA' },
    ],
    gridImages: [
      {
        src: '/images/labview-ai/stage4-1.jpg',
        alt: 'Shop-floor safety E-Stop interlock box guarding automated robot cell',
      },
      {
        src: '/images/labview-ai/stage4-2.jpg',
        alt: 'Modular industrial PLC rack with high-density DIN-rail I/O terminal banks',
      },
      {
        src: '/images/labview-ai/stage4-3.jpg',
        alt: 'Yellow safety PLC and fail-safe relay control cabinet with emergency stop',
      },
      {
        src: '/images/labview-ai/stage4-4.jpg',
        alt: 'Dual mechanically interlocked industrial contactors and circuit breakers',
      },
      {
        src: '/images/labview-ai/stage4-5.jpg',
        alt: 'PLC engineering bench with modular I/O rack, HMI status lights, and ladder logic view',
      },
      {
        src: '/images/labview-ai/arch-plc-rejects.jpg',
        alt: 'Industrial PLC control cabinet with diagnostic HMI and safety protection',
      },
    ],
  },
];

function mapScrollToStage(progress: number): number {
  if (progress < 0.25) return 0;
  if (progress < 0.52) return 1;
  if (progress < 0.78) return 2;
  return 3;
}

export default function LabviewAiArchitecture() {
  const trackRef = useRef<HTMLElement | null>(null);
  const [activeStage, setActiveStage] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Smooth counter-moving parallax across the 3 rectangular Bento columns
  const col1Y = useTransform(scrollYProgress, [0, 1], [22, -26]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [-26, 22]);
  const col3Y = useTransform(scrollYProgress, [0, 1], [18, -22]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextStage = mapScrollToStage(Math.max(0, Math.min(1, latest)));
    setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
  });

  const scrollToStage = (stage: number) => {
    const clamped = Math.max(0, Math.min(ARCHITECTURE_STAGES.length - 1, stage));
    setActiveStage(clamped);
    if (typeof window !== 'undefined' && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progressTargets = [0.1, 0.38, 0.65, 0.92];
      window.scrollTo({
        top: trackTop + scrollable * progressTargets[clamped],
        behavior: 'smooth',
      });
    }
  };

  const handleNext = () => {
    scrollToStage((activeStage + 1) % ARCHITECTURE_STAGES.length);
  };

  const currentStage = ARCHITECTURE_STAGES[activeStage];
  const [img0, img1, img2, img3, img4, img5] = currentStage.gridImages;

  return (
    <section
      id="labview-ai-architecture"
      ref={trackRef}
      className="relative bg-white text-[#0B2340] border-t border-slate-200/80 overflow-x-clip h-[320vh] lg:h-[340vh]"
    >
      {/* Subtle Light Architectural Blueprint Lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.06]"
        preserveAspectRatio="none"
      >
        <line x1="0%" y1="92%" x2="26%" y2="72%" stroke="#0B2340" strokeWidth="1" />
        <line x1="6%" y1="100%" x2="22%" y2="76%" stroke="#0B2340" strokeWidth="1" />
        <line x1="70%" y1="0%" x2="100%" y2="28%" stroke="#0B2340" strokeWidth="1" />
        <line x1="62%" y1="100%" x2="100%" y2="70%" stroke="#0B2340" strokeWidth="1" />
      </svg>

      {/* Sticky Viewport Stage on Both Mobile and Desktop */}
      <div className="sticky top-0 h-[100svh] lg:h-auto lg:min-h-screen overflow-y-auto lg:overflow-visible flex flex-col justify-start lg:justify-center pt-[76px] pb-4 sm:pt-20 sm:pb-8 lg:py-14 lg:pt-20">
        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6 lg:gap-10">
            {/* ═════════════════════════════════════════════════════════════════
                LEFT COLUMN: DYNAMIC RICH STAGE CONTENT + VEST BRAND PALETTE
            ═════════════════════════════════════════════════════════════════ */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              {/* Main Section Headline Placed at the Top in Vest Navy + Vest Orange */}
              <h2 className="font-display text-xl min-[390px]:text-2xl sm:text-4xl lg:text-[47px] font-black tracking-[-0.03em] leading-[1.03] text-[#0B2340]">
                From Raw Sensor Waves to{' '}
                <span className="text-[#E7651A]">Closed-Loop Action.</span>
              </h2>

              {/* Rich Stage Content Block (Animates on Scroll: 01 -> 02 -> 03 -> 04) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.id}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 16 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? undefined : { opacity: 0, y: -12 }
                  }
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-2 sm:mt-3.5 space-y-1.5 sm:space-y-3"
                >
                  {/* Enlarged Stage Heading Directly Below Main Title */}
                  <div className="font-display text-sm sm:text-xl lg:text-[21px] font-black uppercase tracking-tight text-[#E7651A] leading-tight">
                    {currentStage.eyebrow}
                  </div>

                  <h3 className="font-display text-xs sm:text-[17px] font-extrabold text-[#0B2340] tracking-tight">
                    {currentStage.stageLabel}
                  </h3>

                  <p className="text-[#233952] text-xs sm:text-[15px] leading-snug sm:leading-relaxed font-medium max-w-xl">
                    {currentStage.body}
                  </p>

                  <p className="hidden sm:block text-[#536578] text-[13px] sm:text-[14px] leading-relaxed max-w-xl">
                    {currentStage.details}
                  </p>

                  {/* 4 Key Deliverables with Vest Orange / Vest Navy Tick Icons */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 sm:gap-y-2 pt-1.5 sm:pt-2.5 border-t border-slate-200/90 max-w-xl">
                    {currentStage.points.map((pt, pIdx) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-[11px] sm:text-[13px] font-medium text-[#0B2340] leading-snug"
                      >
                        <Check
                          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 shrink-0 ${
                            pIdx % 2 === 0 ? 'text-[#E7651A]' : 'text-[#0B2340]'
                          }`}
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Compact Engineering Spec Cards */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-1 sm:pt-1.5 max-w-md">
                    {currentStage.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-xl bg-[#F8FAFC] border border-slate-200/90 px-2.5 sm:px-3 py-1.5 sm:py-2"
                      >
                        <span className="block text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-[#536578]">
                          {spec.label}
                        </span>
                        <span className="block text-[11px] sm:text-[13px] font-extrabold text-[#0B2340] mt-0.5">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ═════════════════════════════════════════════════════════════════
                RIGHT COLUMN: MONDRIAN BENTO MOSAIC WITH SCROLL MOTION (01 -> 04)
            ═════════════════════════════════════════════════════════════════ */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[420px] sm:max-w-[545px] grid grid-cols-3 gap-2 sm:gap-3 items-start py-1 sm:py-3">
                {/* COLUMN 1 (LEFT): Glides Upward on Scroll */}
                <motion.div
                  style={shouldReduceMotion ? undefined : { y: col1Y }}
                  className="relative flex flex-col gap-2 sm:gap-3 pt-3 sm:pt-10"
                >
                  {/* Top-Right Vest Orange Accent Square */}
                  <div className="w-8 h-8 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-[#E7651A] self-end" />

                  {/* Tile 1A: Middle-Left Box (Image 02) */}
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={img1.alt}
                    className="relative w-full h-[68px] sm:h-[128px] lg:h-[145px] overflow-hidden cursor-pointer group focus:outline-none bg-slate-100"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`c1a-${currentStage.id}`}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0.4, scale: 1.07 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0.4 }}
                        transition={{ duration: 0.45 }}
                        className="relative w-full h-full"
                      >
                        <Image
                          src={img1.src}
                          alt={img1.alt}
                          fill
                          sizes="(max-width: 1024px) 30vw, 180px"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </button>

                  {/* Tile 1B: Lower-Left Compact Box (Image 03) + Corner Vest Orange Square */}
                  <div className="relative pt-0 pb-2 sm:pb-3.5">
                    <div
                      aria-hidden="true"
                      className="absolute left-1 sm:left-3 bottom-0 w-7 h-7 sm:w-12 sm:h-12 bg-[#E7651A]"
                    />
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={img2.alt}
                      className="relative z-10 w-[82%] ml-auto block h-[60px] sm:h-[112px] lg:h-[125px] overflow-hidden cursor-pointer group focus:outline-none bg-slate-100"
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`c1b-${currentStage.id}`}
                          initial={
                            shouldReduceMotion ? false : { opacity: 0.4, y: 12 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? undefined : { opacity: 0.4 }}
                          transition={{ duration: 0.45 }}
                          className="relative w-full h-full"
                        >
                          <Image
                            src={img2.src}
                            alt={img2.alt}
                            fill
                            sizes="(max-width: 1024px) 25vw, 150px"
                            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                        </motion.div>
                      </AnimatePresence>
                    </button>
                  </div>
                </motion.div>

                {/* COLUMN 2 (CENTER): Counter-Glides Downward on Scroll & Spotlights Active Stage */}
                <motion.div
                  style={shouldReduceMotion ? undefined : { y: col2Y }}
                  className="relative flex flex-col gap-2 sm:gap-3"
                >
                  {/* Tile 2A: PRIMARY HERO SPOTLIGHT PHOTO (Image 01) */}
                  <div className="relative w-full h-[126px] sm:h-[275px] lg:h-[315px] overflow-hidden bg-slate-100 ring-1 ring-[#E7651A]/40 shadow-[0_20px_45px_rgba(11,35,64,0.14)]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`c2a-${currentStage.id}`}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 24, scale: 1.07 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : { opacity: 0, y: -20, scale: 0.98 }
                        }
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-full h-full"
                      >
                        <Image
                          src={img0.src}
                          alt={img0.alt}
                          fill
                          quality={95}
                          priority
                          sizes="(max-width: 1024px) 34vw, 200px"
                          className="object-cover object-center"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Tile 2B: Bottom-Center Tall Vertical Panel (Image 04) */}
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={img3.alt}
                    className="relative w-full h-[94px] sm:h-[190px] lg:h-[215px] overflow-hidden cursor-pointer group focus:outline-none bg-slate-100"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`c2b-${currentStage.id}`}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0.4, y: -12 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0.4 }}
                        transition={{ duration: 0.45 }}
                        className="relative w-full h-full"
                      >
                        <Image
                          src={img3.src}
                          alt={img3.alt}
                          fill
                          sizes="(max-width: 1024px) 32vw, 185px"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </button>
                </motion.div>

                {/* COLUMN 3 (RIGHT): Glides Upward on Scroll */}
                <motion.div
                  style={shouldReduceMotion ? undefined : { y: col3Y }}
                  className="relative flex flex-col gap-2 sm:gap-3 pt-6 sm:pt-24"
                >
                  {/* Tile 3A: Upper-Right Portrait Panel (Image 05) */}
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={img4.alt}
                    className="relative w-full h-[84px] sm:h-[172px] lg:h-[198px] overflow-hidden cursor-pointer group focus:outline-none bg-slate-100"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`c3a-${currentStage.id}`}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0.4, scale: 1.07 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0.4 }}
                        transition={{ duration: 0.45 }}
                        className="relative w-full h-full"
                      >
                        <Image
                          src={img4.src}
                          alt={img4.alt}
                          fill
                          sizes="(max-width: 1024px) 30vw, 180px"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </button>

                  {/* Tile 3B: Bottom-Right Tall Panel (Image 06) with Right-Edge Vest Orange Accent */}
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={img5.alt}
                    className="relative w-full h-[100px] sm:h-[205px] lg:h-[230px] flex overflow-hidden cursor-pointer group focus:outline-none bg-slate-100"
                  >
                    <div className="relative flex-1 h-full overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`c3b-${currentStage.id}`}
                          initial={
                            shouldReduceMotion ? false : { opacity: 0.4, y: 12 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? undefined : { opacity: 0.4 }}
                          transition={{ duration: 0.45 }}
                          className="relative w-full h-full"
                        >
                          <Image
                            src={img5.src}
                            alt={img5.alt}
                            fill
                            sizes="(max-width: 1024px) 30vw, 190px"
                            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <span
                      aria-hidden="true"
                      className="w-3 sm:w-4 h-full bg-[#E7651A] shrink-0"
                    />
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
