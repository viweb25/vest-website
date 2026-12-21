'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ_DATA = [
  {
    q: "Do you integrate edge AI directly with existing LabVIEW & PLC hardware?",
    a: "Yes. We acquire synchronized DAQ, camera, and PLC telemetry on CompactRIO or PXI, run quantized ONNX models locally with zero cloud latency, and push PASS/FAIL commands back over PROFINET, EtherNet/IP, or OPC UA."
  },
  {
    q: "Can you upgrade or refactor legacy LabVIEW & PLC systems?",
    a: "Yes. We migrate obsolete NI/PLC hardware and refactor undocumented code into modular Actor Framework, DQMH, and structured PLC function blocks."
  },
  {
    q: "Do you provide on-site installation and SAT commissioning?",
    a: "Yes. Our engineers handle panel integration, shadow-mode FAT testing, shop-floor SAT commissioning, and operator training on-site."
  },
  {
    q: "How is engineering support and system integration scoped?",
    a: "We offer milestone-based turnkey quotes for full buildouts and Per-Day / Per-Sprint rates for targeted LabVIEW, FPGA, PLC, or Edge AI work."
  }
];

export default function SystemsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden border-t border-slate-200">
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-10 md:mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-[#0B2340] tracking-tight leading-[1.1]">
            Frequently Asked <span className="text-[#E7651A]">Questions</span>
          </h2>
        </motion.div>

        {/* Minimalist Divider-Based Accordion List */}
        <div className="border-t border-neutral-300">
          {FAQ_DATA.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="border-b border-neutral-300 transition-colors"
              >
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="w-full py-6 sm:py-7 flex items-center justify-between text-left group select-none transition-colors"
                >
                  <span className="text-base sm:text-lg md:text-xl font-normal text-neutral-900 group-hover:text-[#E7651A] transition-colors leading-snug pr-6">
                    {faq.q}
                  </span>

                  {/* Exact Right-Triangle Corner Icon */}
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
  );
}
