'use client';

import React, { useId, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/section-header';
import { SplitScrollLines } from '@/components/animations/SplitScrollHeadline';

interface HubNode {
  id: 'plc' | 'hmi' | 'scada' | 'data' | 'machine' | 'ai';
  title: string;
  description: string;
  labelClass: string;
  traces: string[];
  dots?: { x: number; y: number }[];
  delay: number;
}

const HUB_NODES: HubNode[] = [
  {
    id: 'plc',
    title: 'PLC Programming',
    description: 'Efficient and reliable control logic development.',
    labelClass: 'left-[2%] top-0 max-w-[44%] text-left sm:left-[17%] sm:-top-[2%] md:left-[18%] sm:max-w-[170px] md:max-w-[205px] xl:max-w-[225px] sm:text-center',
    traces: [
      'M 364 206 L 316 172 L 298 172',
      'M 378 196 L 336 164 L 312 164',
    ],
    delay: 0,
  },
  {
    id: 'hmi',
    title: 'HMI Development',
    description: 'Modern operator interfaces for clear control.',
    labelClass: 'right-[2%] top-0 max-w-[44%] text-right sm:right-[17%] sm:-top-[2%] md:right-[18%] sm:max-w-[170px] md:max-w-[205px] xl:max-w-[225px] sm:text-center',
    traces: [
      'M 476 206 L 524 172 L 542 172',
      'M 462 196 L 504 164 L 528 164',
    ],
    delay: 0.35,
  },
  {
    id: 'scada',
    title: 'SCADA Integration',
    description: 'Seamless plant-wide monitoring systems.',
    labelClass: 'left-0 top-[44%] -translate-y-1/2 sm:translate-y-0 sm:top-[41%] max-w-[26%] sm:max-w-[150px] md:max-w-[170px] text-left',
    traces: [
      'M 326 239 L 290 239 L 274 247 L 244 247',
      'M 334 251 L 294 251 L 278 259 L 244 259',
    ],
    delay: 0.7,
  },
  {
    id: 'data',
    title: 'Data Logging',
    description: 'Real-time data acquisition and storage.',
    labelClass: 'right-0 top-[44%] -translate-y-1/2 sm:translate-y-0 sm:top-[41%] max-w-[26%] sm:max-w-[150px] md:max-w-[170px] text-right',
    traces: [
      'M 514 239 L 550 239 L 566 247 L 596 247',
      'M 506 251 L 546 251 L 562 259 L 596 259',
    ],
    delay: 1.05,
  },
  {
    id: 'machine',
    title: 'Machine Automation',
    description: 'Custom automation for diverse applications.',
    labelClass: 'left-[2%] bottom-0 max-w-[44%] text-left sm:left-[16%] sm:-bottom-[3%] md:left-[18%] sm:max-w-[170px] md:max-w-[205px] xl:max-w-[225px] sm:text-center',
    traces: [
      'M 366 278 L 318 312 L 298 312',
      'M 382 288 L 338 320 L 314 320',
    ],
    delay: 1.4,
  },
  {
    id: 'ai',
    title: 'AI Inference',
    description: 'Apply models to detect anomalies and optimize.',
    labelClass: 'right-[2%] bottom-0 max-w-[44%] text-right sm:right-[16%] sm:-bottom-[3%] md:right-[18%] sm:max-w-[170px] md:max-w-[205px] xl:max-w-[225px] sm:text-center',
    traces: [
      'M 474 278 L 522 312 L 542 312',
      'M 458 288 L 502 320 L 526 320',
    ],
    delay: 1.75,
  },
];

interface CubeStationProps {
  cx: number;
  cy: number;
  id: 'plc' | 'hmi' | 'scada' | 'data' | 'machine' | 'ai';
  isActive: boolean;
  onEnter: () => void;
  onLeave: () => void;
}

function GlassCubeStation({
  cx,
  cy,
  id,
  isActive,
  onEnter,
  onLeave,
}: CubeStationProps) {
  return (
    <g
      className="cursor-pointer transition-transform duration-300"
      style={{
        transform: isActive
          ? `translate(${cx}px, ${cy - 4}px)`
          : `translate(${cx}px, ${cy}px)`,
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {/* Ambient base drop shadow */}
      <polygon
        points="0,-24 62,12 0,48 -62,12"
        fill="#0B2340"
        opacity={isActive ? 0.14 : 0.08}
        transform="translate(0, 11)"
      />
      {/* White isometric pad */}
      <polygon
        points="0,-26 60,9 0,44 -60,9"
        fill="#FFFFFF"
        stroke={isActive ? '#F97316' : '#CBD5E1'}
        strokeWidth="1.3"
      />
      <polygon
        points="-60,9 0,44 0,53 -60,18"
        fill="#E2E8F0"
        stroke="#CBD5E1"
        strokeWidth="0.9"
      />
      <polygon
        points="0,44 60,9 60,18 0,53"
        fill="#F1F5F9"
        stroke="#CBD5E1"
        strokeWidth="0.9"
      />

      {/* Glowing orange pedestal trim */}
      <polygon
        points="0,-11 33,8 0,27 -33,8"
        fill="none"
        stroke="#F97316"
        strokeWidth="3.2"
        opacity={isActive ? 1 : 0.85}
      />
      <polygon
        points="0,-13 28,3 0,19 -28,3"
        fill="#FFF7ED"
        stroke="#FB923C"
        strokeWidth="1"
      />

      {/* Translucent Isometric Glass Cube */}
      <g transform="translate(0, -33)">
        {/* Top face */}
        <polygon
          points="0,-26 30,-9 0,8 -30,-9"
          fill="#FFFFFF"
          fillOpacity="0.94"
          stroke={isActive ? '#F97316' : '#94A3B8'}
          strokeWidth="1.2"
        />
        {/* Left face */}
        <polygon
          points="-30,-9 0,8 0,42 -30,25"
          fill="#F8FAFC"
          fillOpacity="0.9"
          stroke={isActive ? '#FB923C' : '#94A3B8'}
          strokeWidth="1.1"
        />
        {/* Right face */}
        <polygon
          points="0,8 30,-9 30,25 0,42"
          fill="#EEF2F6"
          fillOpacity="0.92"
          stroke={isActive ? '#FB923C' : '#94A3B8'}
          strokeWidth="1.1"
        />

        {/* Mini telemetry wireframe bars on left/right glass cube faces */}
        <g opacity="0.72">
          <line x1="-22" y1="3" x2="-7" y2="12" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="-22" y1="10" x2="-11" y2="16" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="-22" y1="17" x2="-8" y2="25" stroke="#F97316" strokeWidth="1.4" strokeLinecap="round" />
          <polygon points="7,31 11,29 11,17 7,19" fill="#CBD5E1" />
          <polygon points="14,27 18,25 18,10 14,12" fill="#F97316" />
          <polygon points="21,23 25,21 25,13 21,15" fill="#94A3B8" />
        </g>

        {/* Station-specific emblem on the top isometric face */}
        {id === 'plc' && (
          <g transform="translate(0, -9) scale(1, 0.58) rotate(-45)">
            <rect x="-12" y="-12" width="24" height="24" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#0B2340"
              fontFamily="monospace"
            >
              {'</>'}
            </text>
          </g>
        )}

        {id === 'hmi' && (
          <g transform="translate(0, -9) scale(1, 0.58) rotate(-45)">
            <rect x="-12" y="-12" width="24" height="24" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
            <rect x="-8" y="-7" width="16" height="10" rx="1.5" fill="#FFF7ED" stroke="#F97316" strokeWidth="1.3" />
            <circle cx="-4" cy="7" r="1.5" fill="#0B2340" />
            <circle cx="0" cy="7" r="1.5" fill="#F97316" />
            <circle cx="4" cy="7" r="1.5" fill="#0B2340" />
          </g>
        )}

        {id === 'machine' && (
          <g transform="translate(0, -9) scale(1, 0.58) rotate(-45)">
            <circle cx="0" cy="0" r="10" fill="none" stroke="#475569" strokeWidth="2.4" strokeDasharray="3.2 2.4" />
            <circle cx="0" cy="0" r="5" fill="#FFFFFF" stroke="#0B2340" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="2" fill="#F97316" />
          </g>
        )}

        {id === 'ai' && (
          <g transform="translate(0, -9) scale(1, 0.58) rotate(-45)">
            <circle cx="0" cy="0" r="11" fill="#FFF7ED" stroke="#0B2340" strokeWidth="1.5" />
            <path
              d="M -5 -2 Q 0 -7 5 -2 M -6 3 Q 0 7 6 3 M 0 -6 L 0 6"
              fill="none"
              stroke="#F97316"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </g>
        )}

        {id === 'scada' && (
          <g transform="translate(0, -9) scale(1, 0.58) rotate(-45)">
            <rect x="-12" y="-11" width="24" height="17" rx="3" fill="#FFFFFF" stroke="#0B2340" strokeWidth="1.5" />
            <polyline
              points="-8,0 -3,-5 2,-1 8,-7"
              fill="none"
              stroke="#F97316"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="-5" y1="10" x2="5" y2="10" stroke="#0B2340" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}

        {id === 'data' && (
          <g transform="translate(0, -9) scale(1, 0.58) rotate(-45)">
            <ellipse cx="0" cy="-6" rx="9" ry="3.5" fill="#FFF7ED" stroke="#0B2340" strokeWidth="1.4" />
            <path d="M -9 -6 V 5 C -9 7.5 9 7.5 9 5 V -6" fill="#FFFFFF" stroke="#0B2340" strokeWidth="1.4" />
            <path d="M -9 -0.5 C -9 2 9 2 9 -0.5" fill="none" stroke="#F97316" strokeWidth="1.6" />
          </g>
        )}
      </g>
    </g>
  );
}

function Integration() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const shouldReduceMotion = useReducedMotion();
  const [hoveredNode, setHoveredNode] = useState<HubNode['id'] | null>(null);

  return (
    <div className="relative w-full py-2 sm:py-6">
      {/* Isometric Hub with Surrounding Labels on All Screen Sizes */}
      <div className="relative w-full py-12 sm:py-0 sm:aspect-[930/510] flex items-center justify-center sm:block">
        <svg
          viewBox="-45 -5 930 510"
          className="w-[78%] sm:w-full mx-auto h-auto sm:h-full overflow-visible select-none"
          role="img"
          aria-label="VEST Innovations isometric industrial automation and LabVIEW + AI integration diagram"
        >
          <defs>
            <linearGradient id={`${uid}-vtop`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <linearGradient id={`${uid}-vleft`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#C2410C" />
            </linearGradient>
            <linearGradient id={`${uid}-vright`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <filter
              id={`${uid}-glow`}
              filterUnits="userSpaceOnUse"
              x="-60"
              y="-20"
              width="960"
              height="540"
            >
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id={`${uid}-drop`} x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#0B2340" floodOpacity="0.14" />
            </filter>
          </defs>

          {/* Subtle ambient glow behind center hub */}
          <ellipse cx="420" cy="248" rx="185" ry="100" fill="#F97316" opacity="0.06" />

          {/* Glowing Isometric PCB Traces */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {HUB_NODES.map((node) => {
              const active = hoveredNode === node.id;
              return (
                <g key={node.id}>
                  {node.traces.map((d, tIdx) => (
                    <React.Fragment key={tIdx}>
                      <path
                        d={d}
                        stroke={active ? '#FDBA74' : '#CBD5E1'}
                        strokeWidth={active ? 2.4 : 1.5}
                      />
                      {!shouldReduceMotion && (
                        <motion.path
                          d={d}
                          pathLength={100}
                          stroke="#F97316"
                          strokeWidth={active ? 3.2 : 2.6}
                          strokeDasharray="24 76"
                          filter={`url(#${uid}-glow)`}
                          initial={{ strokeDashoffset: 100 }}
                          animate={{ strokeDashoffset: -100 }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: node.delay + tIdx * 0.25,
                          }}
                        />
                      )}
                    </React.Fragment>
                  ))}
                  {node.dots?.map((dot, dIdx) => (
                    <circle
                      key={dIdx}
                      cx={dot.x}
                      cy={dot.y}
                      r={active ? 4 : 3}
                      fill="#F97316"
                    />
                  ))}
                </g>
              );
            })}
          </g>

          {/* CENTER ISOMETRIC MICROCHIP PEDESTAL + 3D VEST CUBE (x=420, y=240) */}
          <g filter={`url(#${uid}-drop)`}>
            {/* Bottom Microchip Base Shadow & Plate */}
            <polygon points="420,180 522,239 420,298 318,239" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <polygon points="318,239 420,298 420,312 318,253" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1" />
            <polygon points="420,298 522,239 522,253 420,312" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />

            {/* Subtle orange circuit inlay ring inside microchip plate */}
            <polygon
              points="420,190 504,239 420,288 336,239"
              fill="none"
              stroke="#FDBA74"
              strokeWidth="1.4"
            />
            {/* Glowing orange inner square cradle */}
            <polygon
              points="420,206 478,239 420,272 362,239"
              fill="#FFF7ED"
              stroke="#F97316"
              strokeWidth="3.5"
              filter={`url(#${uid}-glow)`}
            />

            {/* Elevated 3D Orange Rounded VEST Cube */}
            <g transform="translate(420, 178) scale(1.16)">
              {/* Top face */}
              <polygon
                points="0,-54 58,-21 0,12 -58,-21"
                fill={`url(#${uid}-vtop)`}
                stroke="#EA580C"
                strokeWidth="1.2"
              />
              {/* Top raised cap pad */}
              <polygon
                points="0,-42 32,-23 0,-4 -32,-23"
                fill="#FB923C"
                stroke="#EA580C"
                strokeWidth="1.2"
              />
              {/* Left cube face */}
              <polygon
                points="-58,-21 0,12 0,76 -58,43"
                fill={`url(#${uid}-vleft)`}
                stroke="#C2410C"
                strokeWidth="1.2"
              />
              {/* Right cube face */}
              <polygon
                points="0,12 58,-21 58,43 0,76"
                fill={`url(#${uid}-vright)`}
                stroke="#EA580C"
                strokeWidth="1.2"
              />

              {/* Dark Navy 'V' Emblem on Left Face */}
              <path
                d="M -43 -4 L -33 2 L -27 29 L -20 9 L -11 14 L -23 49 L -33 43 Z"
                fill="#0B2340"
              />
              {/* Dark Navy 'V' Emblem on Right Face */}
              <path
                d="M 11 14 L 20 9 L 27 29 L 33 2 L 43 -4 L 33 43 L 23 49 Z"
                fill="#0B2340"
              />
            </g>
          </g>

          {/* 6 FLOATING ISOMETRIC GLASS-CUBE STATIONS */}
          <GlassCubeStation
            cx={264}
            cy={124}
            id="plc"
            isActive={hoveredNode === 'plc'}
            onEnter={() => setHoveredNode('plc')}
            onLeave={() => setHoveredNode(null)}
          />
          <GlassCubeStation
            cx={576}
            cy={124}
            id="hmi"
            isActive={hoveredNode === 'hmi'}
            onEnter={() => setHoveredNode('hmi')}
            onLeave={() => setHoveredNode(null)}
          />
          <GlassCubeStation
            cx={190}
            cy={246}
            id="scada"
            isActive={hoveredNode === 'scada'}
            onEnter={() => setHoveredNode('scada')}
            onLeave={() => setHoveredNode(null)}
          />
          <GlassCubeStation
            cx={650}
            cy={246}
            id="data"
            isActive={hoveredNode === 'data'}
            onEnter={() => setHoveredNode('data')}
            onLeave={() => setHoveredNode(null)}
          />
          <GlassCubeStation
            cx={264}
            cy={370}
            id="machine"
            isActive={hoveredNode === 'machine'}
            onEnter={() => setHoveredNode('machine')}
            onLeave={() => setHoveredNode(null)}
          />
          <GlassCubeStation
            cx={576}
            cy={370}
            id="ai"
            isActive={hoveredNode === 'ai'}
            onEnter={() => setHoveredNode('ai')}
            onLeave={() => setHoveredNode(null)}
          />
        </svg>

        {/* Crisp HTML Labels positioned accurately around the isometric diagram on both Mobile & Desktop */}
        {HUB_NODES.map((node) => {
          const active = hoveredNode === node.id;
          return (
            <div
              key={node.id}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              className={`block absolute z-20 cursor-default transition-transform duration-200 ${node.labelClass} ${
                active ? '-translate-y-0.5' : ''
              }`}
            >
              <h4
                className={`text-[10px] min-[375px]:text-[11px] sm:text-[15px] md:text-base xl:text-lg font-extrabold leading-tight transition-colors ${
                  active ? 'text-[#E7651A]' : 'text-[#0B2340]'
                }`}
              >
                {node.title}
              </h4>
              <p className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-xs md:text-[13px] xl:text-sm text-[#536578] mt-0.5 sm:mt-1 leading-tight sm:leading-snug">
                {node.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AiAutomation() {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="ai"
      ref={sectionRef}
      className="pt-2 lg:pt-4 pb-16 lg:pb-20 bg-white relative overflow-x-clip font-sans"
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 relative z-10 flex flex-col lg:flex-row items-center justify-between min-h-[520px] gap-10 lg:gap-6">
        {/* Left text content */}
        <div className="w-full lg:w-[40%] flex-shrink-0 z-20 pt-4 lg:pt-0">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4"
          >
            <Link
              href="/"
              className="text-slate-500 hover:text-[#E7651A] transition-colors"
            >
              Home
            </Link>
            <ChevronRight
              className="w-3.5 h-3.5 text-slate-400 shrink-0"
              aria-hidden="true"
            />
            <Link
              href="/services/systems"
              className="text-slate-500 hover:text-[#E7651A] transition-colors"
            >
              Systems
            </Link>
            <ChevronRight
              className="w-3.5 h-3.5 text-slate-400 shrink-0"
              aria-hidden="true"
            />
            <span className="text-[#0B2340]">LabVIEW + AI</span>
          </nav>

          <SectionHeader
            as="h1"
            className="text-left items-start flex flex-col mb-7"
            title={
              <SplitScrollLines
                targetRef={sectionRef}
                lines={[
                  { text: 'Intelligent', direction: 1, delay: 0.08 },
                  { text: 'automation with', direction: -1, delay: 0.28 },
                  { text: 'LabVIEW + AI', direction: 1, delay: 0.52, className: 'text-[#E7651A]' },
                ]}
              />
            }
            description="Deterministic industrial test systems paired with edge AI for real-time plant control."
          />

          <div className="flex flex-wrap items-center gap-4">
            <Link href="#labview-ai-capabilities" className="btn-box-accent !rounded-none group">
              <span>EXPLORE OUR SYSTEMS</span>
              <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link href="/contact?topic=LabVIEW%20%2B%20AI" className="btn-box !rounded-none group">
              <span>TALK TO AN EXPERT</span>
              <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Right side: 3D Isometric VEST Integration Hub */}
        <div className="w-full lg:w-[60%] flex justify-center lg:justify-end">
          <div className="flex w-full flex-col max-w-[1040px] gap-0 bg-transparent">
            <Integration />
          </div>
        </div>
      </div>
    </section>
  );
}
