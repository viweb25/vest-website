'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface DeliveryPhase {
  step: string;
  phase: string;
  title: string;
  description: string;
  highlights: string[];
  deliverable: string;
  image: string;
  imageAlt: string;
  imageFit: 'contain' | 'cover';
  cleanWhite?: boolean;
  darkBackdrop?: boolean;
}

const DELIVERY_PHASES: DeliveryPhase[] = [
  {
    step: '01',
    phase: 'DISCOVERY',
    title: 'Telemetry & Sensor Audit',
    description:
      'Audit all analog, IEPE vibration, thermal, and camera channels alongside cycle takt targets and hardware safety interlocks.',
    highlights: [
      'Sample-rate & anti-aliasing budget mapping',
      'Camera optics, strobe & lens FOV sizing',
      'PLC I/O handshake & fail-safe boundary review',
    ],
    deliverable: 'Frozen I/O & DAQ Spec',
    image: '/images/labview-ai/workflow-daq.jpg',
    imageAlt: 'NI CompactRIO 8-slot measurement and acquisition chassis hardware',
    imageFit: 'contain',
    cleanWhite: true,
  },
  {
    step: '02',
    phase: 'ACQUISITION',
    title: 'LabVIEW DAQ & FPGA Build',
    description:
      'Engineer deterministic CompactRIO, PXI, and CompactDAQ loops with FPGA filtering, order tracking, and lossless TDMS storage.',
    highlights: [
      'FPGA FIR/IIR filtering & DMA FIFO streams',
      'Encoder-locked GigE Vision frame acquisition',
      'Pre/post-fault TDMS ring buffer indexing',
    ],
    deliverable: 'Modular Actor Codebase',
    image: '/images/labview-ai/workflow-edge-pc.jpg',
    imageAlt: 'Industrial edge acquisition hardware unit with dual Ethernet ports',
    imageFit: 'cover',
    cleanWhite: true,
  },
  {
    step: '03',
    phase: 'MODELING',
    title: 'Dataset Curation & Training',
    description:
      'Curate verified pass/defect waveforms and production images across tooling shifts to train quantized local ONNX models.',
    highlights: [
      'Golden-unit acoustic & vibration envelopes',
      'Defect crop labeling & synthetic edge augmentation',
      'INT8 / FP16 quantization benchmarked for latency',
    ],
    deliverable: 'Validated ONNX Model',
    image: '/images/labview-ai/workflow-data-ai.jpg',
    imageAlt: 'Structured industrial dataset storage and AI model training pipeline',
    imageFit: 'cover',
    darkBackdrop: true,
  },
  {
    step: '04',
    phase: 'INTEGRATION',
    title: 'Edge Inference & PLC Bridge',
    description:
      'Deploy ONNX Runtime natively inside LabVIEW with dual-channel OPC UA, PROFINET, or EtherNet/IP watchdog heartbeats.',
    highlights: [
      'Sub-12 ms offline ONNX & TensorRT scoring',
      'Deterministic diverter & reject gate actuation',
      'Hardwired E-Stop fallback to legacy limits',
    ],
    deliverable: 'Sub-12 ms Closed Loop',
    image: '/images/labview-ai/workflow-plc-rack.jpg',
    imageAlt: 'Modular industrial PLC controller rack synchronized over Ethernet',
    imageFit: 'contain',
    cleanWhite: true,
  },
  {
    step: '05',
    phase: 'VALIDATION',
    title: 'Shadow-Mode FAT Testing',
    description:
      'Run edge AI inference silently alongside existing tolerances on live batches to verify catch rates and zero false rejects.',
    highlights: [
      'Live ROC, precision & false-reject correlation',
      'Simulated sensor fault & EMI stress testing',
      'Full SCADA alarm & SQL batch audit verification',
    ],
    deliverable: 'FAT Sign-Off Report',
    image: '/images/labview-ai/workflow-safety-rail.jpg',
    imageAlt: 'Labeled industrial DIN-rail terminal blocks and safety interlock wiring',
    imageFit: 'cover',
    darkBackdrop: true,
  },
  {
    step: '06',
    phase: 'COMMISSIONING',
    title: 'Plant SAT & Source Handover',
    description:
      'Commission directly on the factory line, train operators and controls engineers, and hand over 100% unlocked source IP.',
    highlights: [
      'On-floor panel integration & shift run-off',
      'Operator HMI fault & dashboard walkthroughs',
      'Unlocked LabVIEW, Python & PLC source files',
    ],
    deliverable: 'Full Source + Retraining SOP',
    image: '/images/labview-ai/workflow-plant-sat.jpg',
    imageAlt: 'Automated manufacturing plant bays commissioned for production operation',
    imageFit: 'cover',
    darkBackdrop: true,
  },
];

export default function LabviewAiWorkflow() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="labview-ai-workflow"
      className="py-20 sm:py-28 bg-[#F8FAFC] border-t border-slate-200/80 relative overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Clean Section Heading */}
        <div className="mb-12 sm:mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-black text-[#0B2340] tracking-[-0.03em] leading-[1.08] max-w-3xl">
            From Raw Telemetry to{' '}
            <span className="text-[#E7651A]">Validated Plant-Floor AI.</span>
          </h2>
        </div>

        {/* 2x3 Expanded Horizontal Split Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
          {DELIVERY_PHASES.map((item, idx) => (
            <motion.article
              key={item.step}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#E7651A]/45 shadow-[0_8px_28px_-12px_rgba(11,35,64,0.08)] hover:shadow-[0_18px_40px_-14px_rgba(11,35,64,0.14)] p-7 sm:p-8 lg:p-9 transition-all duration-300 flex flex-col sm:flex-row items-stretch justify-between gap-6"
            >
              {/* Left: Rich Phase Title, Summary, Bullet Points & Deliverable Pill */}
              <div className="sm:w-[52%] flex flex-col justify-between items-start text-left">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B2340] leading-snug mb-2.5 group-hover:text-[#E7651A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#536578] leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <ul className="space-y-1.5 mb-5 border-t border-slate-100 pt-3.5">
                    {item.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-[#2B4159] leading-snug"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E7651A] mt-1.5 shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 shadow-2xs text-xs font-bold text-[#0B2340] group-hover:border-[#E7651A]/60 transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E7651A] shrink-0" />
                  <span>{item.deliverable}</span>
                </div>
              </div>

              {/* Right: Larger Animated Hardware / Architecture Preview Panel */}
              <div
                className={`relative sm:w-[48%] min-h-[215px] sm:min-h-[250px] lg:min-h-[275px] rounded-xl overflow-hidden border border-slate-200/70 flex items-center justify-center ${
                  item.darkBackdrop
                    ? 'bg-[#090D16]'
                    : item.cleanWhite
                      ? 'bg-white'
                      : 'bg-[#F5F7FA]'
                }`}
              >
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: [-3, 3, -3],
                        }
                  }
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.35,
                  }}
                  className="relative w-full h-full min-h-[215px] sm:min-h-[250px] lg:min-h-[275px]"
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                    className={`transition-transform duration-500 group-hover:scale-105 ${
                      item.imageFit === 'contain'
                        ? 'object-contain object-center p-1 scale-105'
                        : 'object-cover object-center'
                    }`}
                  />
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
