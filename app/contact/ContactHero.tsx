"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { SplitScrollLines } from "@/components/animations/SplitScrollHeadline";

interface ChipTrace {
  d: string;
  delay: number;
  flow: "in" | "out";
  duration?: number;
  endDot?: { x: number; y: number; fill?: boolean };
  endRect?: { x: number; y: number; w: number; h: number };
  /** When connected to the "START A CONVERSATION" box border on lg+ screens */
  connectRoute?: (y: number) => { d: string; x: number; fill?: boolean };
  hideConnectedPulse?: boolean;
}

// Center V-chip sits at (476, 192); all top traces stay safely below navbar (y >= 24)
// Left-side traces flow OUT-GOING toward edge points; right-side traces flow IN-GOING into the V logo
const CONTACT_TRACES: ChipTrace[] = [
  // Long leftward bus lines (OUT-GOING toward outer edge points)
  { d: "M 428 164 H 344 L 314 134 H 170", delay: 0, flow: "out", duration: 2.6, endDot: { x: 165, y: 134 } },
  { d: "M 428 172 H 316 L 284 146 H 126 L 94 114", delay: 0.25, flow: "out", duration: 2.8, endDot: { x: 90, y: 110 } },
  { d: "M 428 180 H 250 L 222 198 H 64", delay: 0.5, flow: "out", duration: 2.5, endDot: { x: 59, y: 198 } },
  { d: "M 428 188 H 286 L 254 214 H 96", delay: 0.75, flow: "out", duration: 2.7, endDot: { x: 91, y: 214 } },
  { d: "M 428 196 H 332 L 302 224 H 168 L 138 250", delay: 1.0, flow: "out", duration: 2.6, endDot: { x: 134, y: 254, fill: true } },
  { d: "M 428 204 H 352 L 310 246 H 184", delay: 1.25, flow: "out", duration: 2.4, endDot: { x: 179, y: 246 } },
  { d: "M 428 212 H 374 L 318 268 L 234 268", delay: 1.5, flow: "out", duration: 2.5, endRect: { x: 224, y: 264, w: 10, h: 7 } },
  {
    d: "M 428 220 H 388 L 324 284 L 220 284 L 184 316",
    delay: 1.75,
    flow: "out",
    duration: 2.9,
    endDot: { x: 180, y: 320, fill: true },
    hideConnectedPulse: true,
    connectRoute: (y) => ({
      d: `M 428 220 H 388 L 324 284 H 212 L 180 316 V ${y}`,
      x: 180,
      fill: true,
    }),
  },
  // Upper-left diagonal traces (OUT-GOING, bounded well below navbar)
  { d: "M 440 144 V 104 L 382 46 H 316", delay: 0.4, flow: "out", duration: 2.4, endRect: { x: 308, y: 42, w: 8, h: 8 } },
  { d: "M 450 144 V 96 L 404 50 V 32", delay: 0.9, flow: "out", duration: 2.3, endRect: { x: 399, y: 24, w: 10, h: 8 } },
  // Top fanout traces (left side OUT-GOING, right side IN-GOING; strictly bounded inside hero top margin)
  { d: "M 460 144 V 84 L 444 68 V 40", delay: 0.2, flow: "out", duration: 2.1, endDot: { x: 444, y: 35 } },
  { d: "M 470 144 V 66 L 484 52 V 32", delay: 0.65, flow: "in", duration: 2.2, endDot: { x: 484, y: 27, fill: true } },
  { d: "M 480 144 V 82 L 502 60 V 42", delay: 1.1, flow: "in", duration: 2.1, endDot: { x: 502, y: 37 } },
  { d: "M 492 144 V 96 L 528 60 L 542 46", delay: 1.45, flow: "in", duration: 2.3, endDot: { x: 546, y: 42 } },
  { d: "M 504 144 V 112 L 556 60 H 584", delay: 1.85, flow: "in", duration: 2.5, endDot: { x: 589, y: 60 } },
  // Right fanout traces (IN-GOING into V logo)
  { d: "M 524 168 H 566 L 584 150 H 612", delay: 0.3, flow: "in", duration: 2.2, endDot: { x: 617, y: 150 } },
  { d: "M 524 182 H 584 L 598 168 H 622", delay: 0.8, flow: "in", duration: 2.1, endDot: { x: 627, y: 168 } },
  { d: "M 524 196 H 616", delay: 1.3, flow: "in", duration: 2.0, endDot: { x: 621, y: 196 } },
  { d: "M 524 210 H 574 L 598 234 H 616", delay: 1.7, flow: "in", duration: 2.3, endDot: { x: 621, y: 234, fill: true } },
  // Bottom fanout traces (left side OUT-GOING, right side IN-GOING; connect into "START A CONVERSATION" border on lg+)
  {
    d: "M 448 240 V 274 L 414 308 V 332",
    delay: 0.35,
    flow: "out",
    duration: 2.4,
    endDot: { x: 414, y: 337 },
    connectRoute: (y) => ({
      d: `M 448 240 V 274 L 414 308 V ${y}`,
      x: 414,
    }),
  },
  {
    d: "M 464 240 V 286 L 446 304 V 336",
    delay: 0.85,
    flow: "out",
    duration: 2.5,
    endDot: { x: 446, y: 341 },
    connectRoute: (y) => ({
      d: `M 464 240 V 286 L 446 304 V ${y}`,
      x: 446,
    }),
  },
  {
    d: "M 480 240 V 296 L 494 310 V 336",
    delay: 1.35,
    flow: "in",
    duration: 2.4,
    endDot: { x: 494, y: 341 },
    connectRoute: (y) => ({
      d: `M 480 240 V 296 L 494 310 V ${y}`,
      x: 494,
    }),
  },
  {
    d: "M 496 240 V 278 L 534 316 H 564",
    delay: 1.8,
    flow: "in",
    duration: 2.6,
    endDot: { x: 569, y: 316 },
    connectRoute: (y) => ({
      d: `M 496 240 V 278 L 534 316 H 554 L 566 328 V ${y}`,
      x: 566,
    }),
  },
  {
    d: "M 508 240 V 264 L 552 308 L 584 308",
    delay: 2.05,
    flow: "out",
    duration: 2.5,
    endDot: { x: 589, y: 308, fill: true },
    hideConnectedPulse: true,
    connectRoute: (y) => ({
      d: `M 508 240 V 264 L 552 308 H 578 L 590 320 V ${y}`,
      x: 590,
      fill: true,
    }),
  },
];

function ContactPcbGraphic() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const shouldReduceMotion = useReducedMotion();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [boxConnectY, setBoxConnectY] = useState<number | null>(null);

  useEffect(() => {
    const updateConnection = () => {
      const svgEl = svgRef.current;
      const cardEl = document.getElementById("start-conversation-card");
      if (!svgEl || !cardEl || window.innerWidth < 1024) {
        setBoxConnectY(null);
        return;
      }

      const svgRect = svgEl.getBoundingClientRect();
      const cardRect = cardEl.getBoundingClientRect();
      if (!svgRect.height) return;

      const targetSvgY = ((cardRect.top - svgRect.top) / svgRect.height) * 360;
      if (targetSvgY > 345 && targetSvgY < 560) {
        setBoxConnectY(Number(targetSvgY.toFixed(1)));
      } else {
        setBoxConnectY(null);
      }
    };

    updateConnection();
    const rafId = window.requestAnimationFrame(updateConnection);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateConnection)
        : null;

    if (resizeObserver) {
      if (svgRef.current) resizeObserver.observe(svgRef.current);
      const cardEl = document.getElementById("start-conversation-card");
      if (cardEl) resizeObserver.observe(cardEl);
      resizeObserver.observe(document.body);
    }

    window.addEventListener("resize", updateConnection);
    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateConnection);
    };
  }, []);

  return (
    <svg
      id="contact-pcb-svg"
      ref={svgRef}
      viewBox="0 0 640 360"
      className="w-full h-auto overflow-visible select-none"
      role="img"
      aria-label="Animated VEST Innovations V microchip processor with glowing orange PCB traces"
    >
      <defs>
        <filter
          id={`${uid}-pulseGlow`}
          filterUnits="userSpaceOnUse"
          x="-20"
          y="-20"
          width="680"
          height="600"
        >
          <feGaussianBlur stdDeviation="2.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={`${uid}-chipGrad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>

      {/* Soft ambient radial warmth around processor */}
      <circle cx="476" cy="192" r="95" fill="#F97316" opacity="0.06" />

      {/* Base PCB Traces + Animated Current Pulses */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {CONTACT_TRACES.map((trace, idx) => {
          const connected =
            boxConnectY !== null && trace.connectRoute
              ? trace.connectRoute(boxConnectY)
              : null;
          const activeD = connected ? connected.d : trace.d;
          const activeDot = connected
            ? { x: connected.x, y: boxConnectY as number, fill: connected.fill }
            : trace.endDot;

          return (
            <g key={idx}>
              <path
                d={activeD}
                stroke="#EA580C"
                strokeOpacity="0.62"
                strokeWidth="1.45"
                vectorEffect="non-scaling-stroke"
              />
              {!shouldReduceMotion && !(connected && trace.hideConnectedPulse) && (
                <motion.path
                  d={activeD}
                  pathLength={100}
                  stroke="#FB923C"
                  strokeWidth="2.8"
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray="16 104"
                  filter={`url(#${uid}-pulseGlow)`}
                  initial={{ strokeDashoffset: trace.flow === "in" ? 16 : 136 }}
                  animate={{ strokeDashoffset: trace.flow === "in" ? 136 : 16 }}
                  transition={{
                    duration: trace.duration ?? 2.4,
                    repeat: Infinity,
                    ease: "linear",
                    delay: trace.delay,
                  }}
                />
              )}
              {activeDot && (
                <circle
                  cx={activeDot.x}
                  cy={activeDot.y}
                  r={connected ? "3.6" : "3.2"}
                  fill={activeDot.fill ? "#EA580C" : "#FFFFFF"}
                  stroke="#EA580C"
                  strokeWidth="1.6"
                />
              )}
              {!connected && trace.endRect && (
                <rect
                  x={trace.endRect.x}
                  y={trace.endRect.y}
                  width={trace.endRect.w}
                  height={trace.endRect.h}
                  rx="1"
                  fill="#EA580C"
                />
              )}
            </g>
          );
        })}
      </g>

      {/* Decorative SMD Resistors, Vias & Mini ICs matching reference artwork */}
      <g>
        {/* Angled SMD mini IC */}
        <g transform="translate(364, 90) rotate(45)">
          <rect x="-11" y="-6" width="22" height="12" rx="1.5" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1" />
          <path d="M -7 -9 V -6 M -2 -9 V -6 M 3 -9 V -6 M 8 -9 V -6 M -7 6 V 9 M -2 6 V 9 M 3 6 V 9 M 8 6 V 9" stroke="#EA580C" strokeWidth="1.4" />
        </g>

        {/* Horizontal SMD IC on lower-left trace */}
        <g transform="translate(278, 250)">
          <rect x="-13" y="-6" width="26" height="12" rx="1.5" fill="#EA580C" />
          <path d="M -8 -9 V -6 M -3 -9 V -6 M 2 -9 V -6 M 7 -9 V -6 M -8 6 V 9 M -3 6 V 9 M 2 6 V 9 M 7 6 V 9" stroke="#EA580C" strokeWidth="1.4" />
        </g>

        {/* Vertical SMD IC on lower-right */}
        <g transform="translate(528, 282)">
          <rect x="-6" y="-12" width="12" height="24" rx="1.5" fill="#EA580C" />
          <path d="M -9 -7 H -6 M -9 -2 H -6 M -9 3 H -6 M -9 8 H -6 M 6 -7 H 9 M 6 -2 H 9 M 6 3 H 9 M 6 8 H 9" stroke="#EA580C" strokeWidth="1.4" />
        </g>

        {/* Small SMD pads & resistor bars */}
        <rect x="242" y="162" width="14" height="5" rx="1" fill="#EA580C" />
        <rect x="272" y="168" width="14" height="5" rx="1" fill="#EA580C" />
        <rect x="292" y="182" width="14" height="5" rx="1" fill="#EA580C" />
        <rect x="330" y="156" width="9" height="9" rx="1.5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.5" />
        <rect x="332" y="158" width="5" height="5" fill="#EA580C" />
        <rect x="540" y="114" width="11" height="11" rx="1.5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.5" />
        <rect x="542.5" y="116.5" width="6" height="6" fill="#EA580C" />
        <rect x="380" y="264" width="10" height="10" rx="1.5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.5" />
        <rect x="382.5" y="266.5" width="5" height="5" fill="#EA580C" />
        <circle cx="312" cy="112" r="3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.4" />
        <circle cx="566" cy="96" r="2.5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.4" />
      </g>

      {/* Center VEST 'V' Processor Package (x=428..524, y=144..240) */}
      <g>
        {/* Outer subtle pulse ring */}
        {!shouldReduceMotion && (
          <motion.rect
            x="424"
            y="140"
            width="104"
            height="104"
            rx="12"
            fill="none"
            stroke="#F97316"
            strokeWidth="1.5"
            animate={{ opacity: [0.45, 0.08, 0.45], scale: [1, 1.04, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "476px 192px" }}
          />
        )}

        {/* Outer IC package frame */}
        <rect
          x="428"
          y="144"
          width="96"
          height="96"
          rx="10"
          fill="#FFFFFF"
          stroke="#EA580C"
          strokeWidth="2"
        />

        {/* Rounded orange chip core */}
        <rect
          x="434"
          y="150"
          width="84"
          height="84"
          rx="12"
          fill={`url(#${uid}-chipGrad)`}
        />

        {/* Crisp Dark Navy VEST 'V' Emblem */}
        <polygon points="455,169 469,169 480,213 477,219 467,219" fill="#0B2340" />
        <polygon points="498,158 505,158 481,220 473,220" fill="#0B2340" />
      </g>
    </svg>
  );
}

export default function ContactHero() {
  const heroRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={heroRef}
      className="relative z-30 w-full max-w-[1400px] mx-auto px-5 sm:px-8 pt-10 md:pt-16 overflow-x-clip"
    >
      {/* Subtle Background */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, black 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-white to-transparent" />
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 right-20 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-10 left-20 w-80 h-80 bg-orange-100/30 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
        {/* Left Copy (drives hero height cleanly without inflating page length) */}
        <div className="lg:col-span-7 max-w-4xl">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-6">
            <Link href="/" className="hover:text-[#E7651A] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-[#0B2340]">Contact</span>
          </nav>

          <SectionHeader
            as="h1"
            className="!mb-2 lg:!mb-0"
            title={
              <SplitScrollLines
                targetRef={heroRef}
                lines={[
                  { text: "LET'S BUILD", direction: 1, delay: 0.08 },
                  { text: "SOMETHING GREAT.", direction: -1, delay: 0.28, className: "text-[#E7651A]" },
                ]}
              />
            }
            description="Have a project in mind, need technical support, or want to explore a partnership? Let's talk about your requirements and find the right solution for your business."
          />
        </div>

        {/* Right Animated Microchip Circuit Graphic (desktop only; hidden on mobile views) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex lg:col-span-5 relative items-center justify-center lg:h-[280px]"
        >
          <div className="w-full max-w-[440px] sm:max-w-[520px] lg:max-w-none lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:w-[540px] xl:w-[640px] 2xl:w-[700px] pointer-events-none">
            <ContactPcbGraphic />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
