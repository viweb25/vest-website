"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackContactFormSubmit } from "@/lib/analytics";

interface LoopPoints {
  // Outgoing trace from V logo right-bottom pin down to last orange point
  startLogoX: number;
  startLogoY: number;
  s1y: number;
  s2x: number;
  s2y: number;
  s3x: number;
  s4y: number;
  lastX: number;
  // Incoming trace from first orange point back up to V logo left-bottom pin
  firstX: number;
  p1y: number;
  p2x: number;
  p2y: number;
  p3x: number;
  p3y: number;
  p4x: number;
  p4y: number;
  logoX: number;
  logoY: number;
}

const SUBJECTS = [
  "Repair Quote Request",
  "General Enquiry",
  "Technical Support",
  "Partnership / AMC",
  "Other"
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    company: "",
    phone: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focused, setFocused] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const [boxSize, setBoxSize] = useState({
    w: 0,
    h: 0,
    lowerGap: 170,
    loopPoints: null as LoopPoints | null,
  });
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const mapEl = document.getElementById("contact-map-card");
      const pcbSvgEl = document.getElementById("contact-pcb-svg");
      let lowerGap = 170;
      let loopPoints: LoopPoints | null = null;

      if (window.innerWidth >= 1024 && mapEl) {
        const mapRect = mapEl.getBoundingClientRect();
        const candidateGap = Math.round(mapRect.top - rect.bottom);
        if (candidateGap > 110 && candidateGap < 480) {
          lowerGap = candidateGap;
        }
      }

      if (window.innerWidth >= 1024 && pcbSvgEl && rect.width > 120) {
        const svgRect = pcbSvgEl.getBoundingClientRect();
        if (svgRect.width > 0 && svgRect.height > 0) {
          const px = (sx: number) =>
            Number((svgRect.left - rect.left + (sx / 640) * svgRect.width).toFixed(1));
          const py = (sy: number) =>
            Number((svgRect.top - rect.top + (sy / 360) * svgRect.height).toFixed(1));

          const firstX = px(180);
          const lastX = px(590);
          const startLogoY = py(240);
          const logoY = py(220);
          const maxTopX = Math.max(firstX + 24, rect.width - 34);

          if (firstX > 34 && lastX <= rect.width - 12 && logoY < 0) {
            loopPoints = {
              startLogoX: px(508),
              startLogoY,
              s1y: py(264),
              s2x: px(552),
              s2y: py(308),
              s3x: px(578),
              s4y: py(320),
              lastX: Math.min(lastX, maxTopX),
              firstX,
              p1y: py(316),
              p2x: px(212),
              p2y: py(284),
              p3x: px(324),
              p3y: py(284),
              p4x: px(388),
              p4y: logoY,
              logoX: px(428),
              logoY,
            };
          }
        }
      }

      setBoxSize({
        w: Math.round(rect.width),
        h: Math.round(rect.height),
        lowerGap,
        loopPoints,
      });
    };

    updateSize();
    const rafId = window.requestAnimationFrame(updateSize);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateSize) : null;
    if (ro) {
      ro.observe(el);
      const mapEl = document.getElementById("contact-map-card");
      if (mapEl) ro.observe(mapEl);
      const pcbSvgEl = document.getElementById("contact-pcb-svg");
      if (pcbSvgEl) ro.observe(pcbSvgEl);
      ro.observe(document.body);
    }
    window.addEventListener("resize", updateSize);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * 0.2;
    const y = (e.clientY - top - height / 2) * 0.2;
    setButtonPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setButtonPosition({ x: 0, y: 0 });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.company.trim()) newErrors.company = "Please enter your company name.";
    if (!formData.phone.trim()) newErrors.phone = "Please enter your phone number.";
    else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) newErrors.phone = "Please enter a valid phone number.";
    
    if (!formData.email.trim()) newErrors.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Please enter a valid email address.";
    
    if (!formData.subject) newErrors.subject = "Please select a subject.";
    if (!formData.message.trim()) newErrors.message = "Please enter your message.";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setStatus("submitting");
    
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      trackContactFormSubmit({ subjectCategory: formData.subject });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: "" }));
    }
  };

  const chipCenterX = Number((boxSize.w * 0.85).toFixed(1));
  const chipOffsetY = Math.min(82, Math.max(58, Math.round(boxSize.lowerGap * 0.44)));
  const chipCenterY = Math.max(0, boxSize.h - 1) + chipOffsetY;

  const filterTop = boxSize.loopPoints
    ? Math.min(-24, boxSize.loopPoints.logoY - 24, boxSize.loopPoints.startLogoY - 24)
    : -24;
  const filterBottom = Math.max(boxSize.h + 24, chipCenterY + 84);

  const boxLoopPath = boxSize.loopPoints
    ? [
        // 1. From V logo down to last orange point -> top-right -> down right border -> bottom-right
        `M ${boxSize.loopPoints.startLogoX} ${boxSize.loopPoints.startLogoY}`,
        `V ${boxSize.loopPoints.s1y}`,
        `L ${boxSize.loopPoints.s2x} ${boxSize.loopPoints.s2y}`,
        `H ${boxSize.loopPoints.s3x}`,
        `L ${boxSize.loopPoints.lastX} ${boxSize.loopPoints.s4y}`,
        `V 1`,
        `H ${Math.max(32, boxSize.w - 32)}`,
        `A 31 31 0 0 1 ${Math.max(1, boxSize.w - 1)} 32`,
        `V ${Math.max(32, boxSize.h - 32)}`,
        `A 31 31 0 0 1 ${Math.max(32, boxSize.w - 32)} ${Math.max(1, boxSize.h - 1)}`,
        // 2. Into mini SMD chip -> left -> back up onto box bottom border
        `H ${chipCenterX - 10}`,
        `V ${chipCenterY - 52}`,
        `L ${chipCenterX} ${chipCenterY - 42}`,
        `V ${chipCenterY - 14}`,
        `V ${chipCenterY}`,
        `H ${chipCenterX - 14}`,
        `V ${chipCenterY - 8}`,
        `H ${chipCenterX - 122}`,
        `L ${chipCenterX - 134} ${chipCenterY - 20}`,
        `V ${Math.max(1, boxSize.h - 1)}`,
        // 3. Left along bottom border -> bottom-left -> up left border
        `H 32`,
        `A 31 31 0 0 1 1 ${Math.max(32, boxSize.h - 32)}`,
        `V 32`,
        // 4. Top-left -> first orange point -> up to V logo
        `A 31 31 0 0 1 32 1`,
        `H ${boxSize.loopPoints.firstX}`,
        `V ${boxSize.loopPoints.p1y}`,
        `L ${boxSize.loopPoints.p2x} ${boxSize.loopPoints.p2y}`,
        `H ${boxSize.loopPoints.p3x}`,
        `L ${boxSize.loopPoints.p4x} ${boxSize.loopPoints.p4y}`,
        `H ${boxSize.loopPoints.logoX}`,
      ].join(" ")
    : null;

  return (
    <div
      ref={cardRef}
      id="start-conversation-card"
      className="bg-white rounded-[2rem] border-2 border-white shadow-[0_14px_38px_-14px_rgba(15,23,42,0.12)] p-8 sm:p-12 relative z-20 overflow-visible"
    >
      <style>{`
        @keyframes vestBoxLoopOuter {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes vestMiniChipOut {
          from { stroke-dashoffset: 136; }
          to { stroke-dashoffset: 16; }
        }
        @keyframes vestMiniChipIn {
          from { stroke-dashoffset: 16; }
          to { stroke-dashoffset: 136; }
        }
      `}</style>
      {/* Animated Orange Circuit Beam: Comes from V Logo -> Last Orange Point -> Whole Box Border -> First Orange Point -> Back to V Logo */}
      {boxSize.w > 0 && boxSize.h > 0 && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${boxSize.w} ${boxSize.h}`}
          style={{ top: -2, left: -2, width: boxSize.w, height: boxSize.h }}
          className="hidden lg:block absolute pointer-events-none overflow-visible z-20"
        >
          <defs>
            <filter
              id={`${uid}-boxGlow`}
              filterUnits="userSpaceOnUse"
              x={-24}
              y={filterTop}
              width={boxSize.w + 48}
              height={filterBottom - filterTop}
            >
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id={`${uid}-miniChipGrad`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>

          {/* White perimeter box border (only the moving signal pulse renders in orange) */}
          <rect
            x={1}
            y={1}
            width={Math.max(0, boxSize.w - 2)}
            height={Math.max(0, boxSize.h - 2)}
            rx={31}
            ry={31}
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="1"
            strokeWidth={1.6}
          />

          {!shouldReduceMotion && boxLoopPath && (
            <path
              d={boxLoopPath}
              fill="none"
              pathLength={100}
              stroke="#FB923C"
              strokeWidth={2.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="2.5 22.5"
              filter={`url(#${uid}-boxGlow)`}
              style={{ animation: "vestBoxLoopOuter 9s linear infinite" }}
            />
          )}

          {/* Mini SMD Chip Below "START A CONVERSATION" Box with Animated Orange PCB Traces */}
          {(() => {
            const y0 = boxSize.h - 1;
            const cx = chipCenterX;
            const cy = chipCenterY;

            const miniChipTraces: {
              d: string;
              flow: "in" | "out";
              delay: number;
              duration: number;
              hidePulse?: boolean;
              dot: { x: number; y: number; fill?: boolean };
            }[] = [
              // Top traces linking mini chip with "START A CONVERSATION" bottom border (1->2->3->4 loop handles cx-134 and cx-10)
              { d: `M ${cx - 14} ${cy - 8} H ${cx - 122} L ${cx - 134} ${cy - 20} V ${y0}`, flow: "out", delay: 0, duration: 2.6, hidePulse: true, dot: { x: cx - 134, y: y0, fill: true } },
              { d: `M ${cx - 8} ${cy - 14} V ${cy - 34} L ${cx - 24} ${cy - 50} V ${y0}`, flow: "out", delay: 0.35, duration: 2.2, dot: { x: cx - 24, y: y0, fill: true } },
              { d: `M ${cx} ${cy - 14} V ${cy - 42} L ${cx - 10} ${cy - 52} V ${y0}`, flow: "in", delay: 0.7, duration: 2.1, hidePulse: true, dot: { x: cx - 10, y: y0 } },
              { d: `M ${cx + 8} ${cy - 14} V ${cy - 34} L ${cx + 24} ${cy - 50} V ${y0}`, flow: "out", delay: 1.05, duration: 2.2, dot: { x: cx + 24, y: y0, fill: true } },
              // Leftward fanout traces going IN to the chip
              { d: `M ${cx - 14} ${cy - 3} H ${cx - 96} L ${cx - 108} ${cy - 15} H ${cx - 138}`, flow: "in", delay: 0.25, duration: 2.4, dot: { x: cx - 142, y: cy - 15 } },
              { d: `M ${cx - 14} ${cy + 2} H ${cx - 82} L ${cx - 96} ${cy + 16} H ${cx - 160}`, flow: "in", delay: 0.6, duration: 2.6, dot: { x: cx - 164, y: cy + 16 } },
              { d: `M ${cx - 14} ${cy + 7} H ${cx - 64} L ${cx - 82} ${cy + 25} H ${cx - 146}`, flow: "in", delay: 0.95, duration: 2.5, dot: { x: cx - 150, y: cy + 25, fill: true } },
              { d: `M ${cx - 10} ${cy + 14} V ${cy + 24} L ${cx - 24} ${cy + 38} H ${cx - 110} L ${cx - 126} ${cy + 54}`, flow: "in", delay: 1.3, duration: 2.7, dot: { x: cx - 130, y: cy + 54, fill: true } },
              // Rightward short traces going IN to the chip
              { d: `M ${cx + 14} ${cy - 5} H ${cx + 34} L ${cx + 42} ${cy - 13} H ${cx + 52}`, flow: "in", delay: 0.4, duration: 2.0, dot: { x: cx + 56, y: cy - 13 } },
              { d: `M ${cx + 14} ${cy + 1} H ${cx + 50}`, flow: "in", delay: 0.85, duration: 1.9, dot: { x: cx + 54, y: cy + 1 } },
              { d: `M ${cx + 14} ${cy + 7} H ${cx + 34} L ${cx + 44} ${cy + 17} H ${cx + 54}`, flow: "in", delay: 1.25, duration: 2.1, dot: { x: cx + 58, y: cy + 17, fill: true } },
              // Bottom traces going IN to the chip
              { d: `M ${cx - 4} ${cy + 14} V ${cy + 34} L ${cx - 16} ${cy + 46} V ${cy + 56}`, flow: "in", delay: 0.45, duration: 2.2, dot: { x: cx - 16, y: cy + 60 } },
              { d: `M ${cx + 2} ${cy + 14} V ${cy + 38} L ${cx + 10} ${cy + 46} V ${cy + 58}`, flow: "in", delay: 0.9, duration: 2.1, dot: { x: cx + 10, y: cy + 62 } },
              { d: `M ${cx + 8} ${cy + 14} V ${cy + 32} L ${cx + 26} ${cy + 50} V ${cy + 58}`, flow: "in", delay: 1.4, duration: 2.3, dot: { x: cx + 26, y: cy + 62, fill: true } },
              { d: `M ${cx + 12} ${cy + 12} L ${cx + 26} ${cy + 26} H ${cx + 38} L ${cx + 48} ${cy + 36} V ${cy + 54}`, flow: "in", delay: 1.7, duration: 2.3, dot: { x: cx + 48, y: cy + 58 } },
            ];

            return (
              <g>
                {/* Soft ambient glow around lower chip */}
                <circle cx={cx} cy={cy} r="36" fill="#F97316" opacity="0.06" />

                {/* PCB traces + animated 2.8px orange pulses */}
                <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                  {miniChipTraces.map((trace, idx) => (
                    <g key={idx}>
                      <path
                        d={trace.d}
                        fill="none"
                        stroke="#EA580C"
                        strokeOpacity="0.62"
                        strokeWidth="1.45"
                        style={{ fill: "none" }}
                      />
                      {!shouldReduceMotion && !trace.hidePulse && (
                        <path
                          d={trace.d}
                          fill="none"
                          pathLength={100}
                          stroke="#FB923C"
                          strokeWidth={2.8}
                          strokeDasharray="16 104"
                          filter={`url(#${uid}-boxGlow)`}
                          style={{
                            fill: "none",
                            animation: `${trace.flow === "out" ? "vestMiniChipOut" : "vestMiniChipIn"} ${trace.duration}s linear ${trace.delay}s infinite`,
                          }}
                        />
                      )}
                      <circle
                        cx={trace.dot.x}
                        cy={trace.dot.y}
                        r="3"
                        fill={trace.dot.fill ? "#EA580C" : "#FFFFFF"}
                        stroke="#EA580C"
                        strokeWidth="1.5"
                      />
                    </g>
                  ))}
                </g>

                {/* SMD resistor accents & via */}
                <rect x={cx - 120} y={cy + 14} width="12" height="4" rx="1" fill="#EA580C" />
                <rect x={cx - 72} y={cy + 36} width="10" height="4" rx="1" fill="#EA580C" />
                <circle cx={cx - 102} cy={cy - 3} r="2.3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.3" />

                {/* Solid Orange SMD Microchip IC (QFP pins + orange square core) */}
                <g stroke="#EA580C" strokeWidth="1.3">
                  {[-10, -5, 0, 5, 10].map((offset) => (
                    <g key={offset}>
                      <line x1={cx + offset} y1={cy - 18} x2={cx + offset} y2={cy - 14} />
                      <line x1={cx + offset} y1={cy + 14} x2={cx + offset} y2={cy + 18} />
                      <line x1={cx - 18} y1={cy + offset} x2={cx - 14} y2={cy + offset} />
                      <line x1={cx + 14} y1={cy + offset} x2={cx + 18} y2={cy + offset} />
                    </g>
                  ))}
                </g>
                <rect
                  x={cx - 14}
                  y={cy - 14}
                  width={28}
                  height={28}
                  rx={4}
                  fill="#FFFFFF"
                  stroke="#EA580C"
                  strokeWidth="1.4"
                />
                <rect
                  x={cx - 11.5}
                  y={cy - 11.5}
                  width={23}
                  height={23}
                  rx={3}
                  fill={`url(#${uid}-miniChipGrad)`}
                />
              </g>
            );
          })()}
        </svg>
      )}

      {/* Soft clipped background ambient layer */}
      <div className="absolute inset-0 rounded-[2rem] overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50/60 rounded-full blur-3xl -mr-20 -mt-20" />
      </div>
      
      <div className="relative z-10">
        <h3 className="text-2xl sm:text-3xl font-black text-[#0B2540] mb-3">START A CONVERSATION</h3>
        <p className="text-slate-500 font-medium text-sm sm:text-base mb-10">
          Tell us a little about your project and our team will get back to you.
        </p>

        {status === "success" ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-3xl font-black text-[#0B2540] mb-4">Message Sent!</h4>
            <p className="text-slate-500 max-w-sm mb-8">
              Thank you for reaching out. Our engineering team will review your message and contact you shortly.
            </p>
            <button 
              onClick={() => { setStatus("idle"); setFormData({ company: "", phone: "", email: "", subject: "", message: "" }); }}
              className="px-8 py-4 rounded-none border-1.5 border-[#0B2340] hover:border-[#E7651A] bg-transparent hover:bg-transparent text-[#0B2340] hover:text-[#E7651A] font-extrabold uppercase tracking-[0.12em] text-xs sm:text-sm transition-all shadow-none"
            >
              Send Another Message
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <InputField 
                label="Company *" 
                name="company" 
                value={formData.company} 
                onChange={handleChange} 
                error={errors.company} 
                focused={focused === "company"}
                onFocus={() => setFocused("company")}
                onBlur={() => setFocused(null)}
              />
              <InputField 
                label="Phone *" 
                name="phone" 
                type="tel"
                value={formData.phone} 
                onChange={handleChange} 
                error={errors.phone} 
                focused={focused === "phone"}
                onFocus={() => setFocused("phone")}
                onBlur={() => setFocused(null)}
              />
            </div>

            <InputField 
              label="Email *" 
              name="email" 
              type="email"
              value={formData.email} 
              onChange={handleChange} 
              error={errors.email} 
              focused={focused === "email"}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
            />

            {/* Custom Dropdown */}
            <div className="relative">
              <label className={cn("block text-xs font-bold mb-2 transition-colors", focused === "subject" ? "text-[#1D79C5]" : "text-zinc-500")}>
                Subject *
              </label>
              <div 
                className={cn(
                  "w-full px-5 py-4 rounded-xl border bg-zinc-50/50 cursor-pointer transition-all duration-300 flex justify-between items-center",
                  focused === "subject" || dropdownOpen ? "border-[#1D79C5] bg-white ring-4 ring-[#1D79C5]/10 shadow-sm" : "border-zinc-200 hover:border-zinc-300",
                  errors.subject && !dropdownOpen ? "border-red-400 bg-red-50/30" : ""
                )}
                onClick={() => { setDropdownOpen(!dropdownOpen); setFocused("subject"); }}
              >
                <span className={formData.subject ? "text-[#0B2540] font-medium" : "text-zinc-400"}>
                  {formData.subject || "Select a subject"}
                </span>
                <svg className={cn("w-4 h-4 transition-transform duration-300", dropdownOpen ? "rotate-180" : "")} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
              
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 w-full mt-2 bg-white border border-zinc-200 rounded-xl shadow-xl z-20 overflow-hidden"
                  >
                    {SUBJECTS.map(s => (
                      <div 
                        key={s} 
                        className="px-5 py-3 hover:bg-zinc-50 cursor-pointer font-medium text-slate-700 transition-colors"
                        onClick={() => { setFormData(prev => ({ ...prev, subject: s })); setDropdownOpen(false); setErrors(prev => ({ ...prev, subject: "" })); }}
                      >
                        {s}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              
              <AnimatePresence>
                {errors.subject && !dropdownOpen && (
                  <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="text-red-500 text-xs font-bold mt-2">
                    {errors.subject}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Message Area */}
            <div>
              <label className={cn("block text-xs font-bold mb-2 transition-colors", focused === "message" ? "text-[#1D79C5]" : "text-zinc-500")}>
                Message *
              </label>
              <textarea 
                name="message"
                rows={5}
                className={cn(
                  "w-full px-5 py-4 rounded-xl border bg-zinc-50/50 outline-none transition-all duration-300 resize-none font-medium text-[#0B2540]",
                  focused === "message" ? "border-[#1D79C5] bg-white ring-4 ring-[#1D79C5]/10 shadow-sm" : "border-zinc-200 hover:border-zinc-300",
                  errors.message && focused !== "message" ? "border-red-400 bg-red-50/30" : ""
                )}
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
              />
              <AnimatePresence>
                {errors.message && (
                  <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="text-red-500 text-xs font-bold mt-2">
                    {errors.message}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <motion.button
                ref={buttonRef}
                type="submit"
                disabled={status === "submitting"}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                animate={{ x: buttonPosition.x, y: buttonPosition.y }}
                transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
                className={cn(
                  "group inline-flex items-center justify-center gap-2 rounded-none px-8 py-4 border-1.5 border-[#0B2340] hover:border-[#E7651A] bg-transparent hover:bg-transparent text-[#0B2340] hover:text-[#E7651A] font-extrabold uppercase tracking-[0.12em] text-xs sm:text-sm transition-all shadow-none w-full sm:w-auto",
                  status === "submitting" ? "opacity-60 cursor-wait" : ""
                )}
              >
                {status === "submitting" ? (
                  <>
                    <div className="w-4 h-4 border-2 border-zinc-300 border-t-[#E7651A] rounded-full animate-spin" />
                    SENDING...
                  </>
                ) : (
                  <>
                    SEND MESSAGE <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </>
                )}
              </motion.button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function InputField({ label, name, type = "text", value, onChange, error, focused, onFocus, onBlur }: any) {
  return (
    <div>
      <label className={cn(
        "block text-xs font-bold mb-2 transition-colors",
        focused ? "text-[#1D79C5]" : "text-zinc-500"
      )}>
        {label}
      </label>
      <input 
        type={type}
        name={name}
        className={cn(
          "w-full px-5 py-4 rounded-xl border bg-zinc-50/50 outline-none transition-all duration-300 font-medium text-[#0B2540]",
          focused ? "border-[#1D79C5] bg-white ring-4 ring-[#1D79C5]/10 shadow-sm" : "border-zinc-200 hover:border-zinc-300",
          error && !focused ? "border-red-400 bg-red-50/30" : ""
        )}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
      />
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -5 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -5 }} 
            className="text-red-500 text-xs font-bold mt-2"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
