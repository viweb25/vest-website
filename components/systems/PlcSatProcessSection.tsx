'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

type TwinNodeKey =
  | 'conveyor'
  | 'plc'
  | 'telemetry'
  | 'pallet'
  | 'sensor'
  | 'satstation';

const SVG_VIEWBOX = { x: 42, y: -36, w: 830, h: 494 };

interface WorkflowStep {
  stepNumber: number;
  code: string;
  pillLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  content: string;
  nodeKey: TwinNodeKey;
  satStageIndex: number;
  svgX: number;
  svgY: number;
  leftPct: number;
  topPct: number;
}

const makeStepPos = (svgX: number, svgY: number) => ({
  svgX,
  svgY,
  leftPct: Number((((svgX - SVG_VIEWBOX.x) / SVG_VIEWBOX.w) * 100).toFixed(2)),
  topPct: Number((((svgY - SVG_VIEWBOX.y) / SVG_VIEWBOX.h) * 100).toFixed(2)),
});

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: 1,
    code: 'STEP 01',
    pillLabel: '1 · Process & I/O',
    title: 'Step 1: Process & I/O Audit',
    shortTitle: 'Process & I/O Audit',
    subtitle: 'Frozen I/O & Fieldbus Baseline',
    content:
      'Map sensors, actuators, safety zones, cycle-time targets, and fieldbus topology into a frozen I/O schedule.',
    nodeKey: 'sensor',
    satStageIndex: 0,
    ...makeStepPos(128, 353),
  },
  {
    stepNumber: 2,
    code: 'STEP 02',
    pillLabel: '2 · Panel & CAD',
    title: 'Step 2: Panel & CAD Schematics',
    shortTitle: 'Panel & CAD Schematics',
    subtitle: 'Cabinet Layouts & Safety Wiring',
    content:
      'Produce cabinet layouts, power budgets, terminal block maps, and dual-channel safety relay wiring diagrams.',
    nodeKey: 'plc',
    satStageIndex: 1,
    ...makeStepPos(292, 252),
  },
  {
    stepNumber: 3,
    code: 'STEP 03',
    pillLabel: '3 · PLC & HMI Build',
    title: 'Step 3: Modular PLC & HMI Build',
    shortTitle: 'Modular PLC & HMI Build',
    subtitle: 'FBs, AOIs & Operator Screens',
    content:
      'Develop structured Function Blocks/AOIs alongside clear operator HMI screens and standardized alarm tables.',
    nodeKey: 'conveyor',
    satStageIndex: 2,
    ...makeStepPos(450, 355),
  },
  {
    stepNumber: 4,
    code: 'STEP 04',
    pillLabel: '4 · Simulation Test',
    title: 'Step 4: Simulation & Bench Test',
    shortTitle: 'Simulation & Bench Test',
    subtitle: 'OPC UA & LabVIEW Handshakes',
    content:
      'Verify state transitions, fault recovery, and OPC UA / LabVIEW handshakes in digital simulation before floor power-up.',
    nodeKey: 'telemetry',
    satStageIndex: 3,
    ...makeStepPos(233, 116),
  },
  {
    stepNumber: 5,
    code: 'STEP 05',
    pillLabel: '5 · FAT & Safety',
    title: 'Step 5: FAT & Safety Verification',
    shortTitle: 'FAT & Safety Verification',
    subtitle: 'Point-to-Point I/O & E-Stop Checks',
    content:
      'Execute full I/O point-to-point checks, E-Stop response testing, and cycle endurance runs with engineering sign-off.',
    nodeKey: 'satstation',
    satStageIndex: 4,
    ...makeStepPos(638, 238),
  },
  {
    stepNumber: 6,
    code: 'STEP 06',
    pillLabel: '6 · SAT Handover',
    title: 'Step 6: SAT & Full Source Handover',
    shortTitle: 'SAT & Full Source Handover',
    subtitle: 'Plant Floor Commissioning & Archives',
    content:
      'Commission on-site at your plant floor and deliver 100% unlocked PLC/HMI project archives plus as-built drawings.',
    nodeKey: 'pallet',
    satStageIndex: 5,
    ...makeStepPos(785, 348),
  },
];

const CONDUIT_EDGES: { nodes: [TwinNodeKey, TwinNodeKey]; d: string; fast?: boolean }[] = [
  { nodes: ['sensor', 'plc'], d: 'M 128 353 L 210 302.5 L 292 252' },
  { nodes: ['plc', 'conveyor'], d: 'M 292 252 L 371 303.5 L 450 355', fast: true },
  { nodes: ['conveyor', 'telemetry'], d: 'M 450 355 L 341.5 235.5 L 233 116' },
  { nodes: ['telemetry', 'satstation'], d: 'M 233 116 L 435.5 177 L 638 238' },
  { nodes: ['satstation', 'pallet'], d: 'M 638 238 L 711.5 293 L 785 348', fast: true },
];

function StepIsometricIcon({
  stepNumber,
  isActive,
}: {
  stepNumber: number;
  isActive: boolean;
}) {
  const fillTint = isActive ? '#FED7AA' : '#E2E8F0';
  const fillSoft = isActive ? '#FFEDD5' : '#F1F5F9';
  const strokeMain = isActive ? '#EA580C' : '#64748B';
  const strokeAccent = isActive ? '#F97316' : '#94A3B8';

  return (
    <svg
      viewBox="0 0 48 48"
      className="w-11 h-11 shrink-0"
      aria-hidden="true"
    >
      {stepNumber === 1 && (
        <g>
          <polygon points="24,33 41,23.5 24,14 7,23.5" fill={fillTint} />
          <polygon
            points="24,27 41,17.5 24,8 7,17.5"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.4"
            strokeDasharray="2.5 2"
          />
          <ellipse
            cx="24"
            cy="17.5"
            rx="7.5"
            ry="4.2"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.2"
            strokeDasharray="2 2"
          />
          <ellipse cx="24" cy="17.5" rx="2.6" ry="1.6" fill={strokeMain} />
        </g>
      )}
      {stepNumber === 2 && (
        <g>
          <polygon points="24,39 37,31.5 24,24 11,31.5" fill={fillTint} />
          <path
            d="M 22 31 L 17 18 L 28 13"
            fill="none"
            stroke={strokeMain}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="17"
            cy="18"
            r="2.2"
            fill="#FFFFFF"
            stroke={strokeMain}
            strokeWidth="1.4"
          />
          <circle cx="22" cy="31" r="2" fill={strokeMain} />
          <path
            d="M 16 14 L 29 9 L 33 17 L 23 22"
            fill="none"
            stroke={strokeAccent}
            strokeWidth="1.3"
            strokeDasharray="2.5 2"
            strokeLinecap="round"
          />
        </g>
      )}
      {stepNumber === 3 && (
        <g>
          <polygon points="7,27 29,14 41,21 19,34" fill={fillTint} />
          <polygon
            points="7,24 29,11 41,18 19,31"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.3"
            strokeDasharray="2.5 2"
          />
          <polygon
            points="22,19 29,15 34,18 27,22"
            fill={fillSoft}
            stroke={strokeMain}
            strokeWidth="1.2"
            strokeDasharray="2 1.5"
          />
        </g>
      )}
      {stepNumber === 4 && (
        <g>
          <polygon points="10,16 36,28 36,39 10,27" fill={fillTint} />
          <polygon
            points="12,10 38,22 38,34 12,22"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.3"
            strokeDasharray="2.5 2"
          />
          <polyline
            points="15,19 21,21 26,26 31,24 35,29"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
      {stepNumber === 5 && (
        <g>
          <polygon points="24,10 36,17 24,24 12,17" fill={fillSoft} />
          <polygon
            points="12,17 24,24 24,38 12,31"
            fill={fillTint}
            opacity="0.65"
          />
          <polygon points="24,24 36,17 36,31 24,38" fill={fillTint} />
          <polygon
            points="24,10 36,17 36,31 24,38 12,31 12,17"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.3"
            strokeDasharray="2.5 2"
          />
          <path
            d="M 12 17 L 24 24 L 36 17 M 24 24 L 24 38"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.3"
          />
        </g>
      )}
      {stepNumber === 6 && (
        <g>
          <polygon points="24,39 37,31.5 24,24 11,31.5" fill={fillTint} />
          <polygon
            points="17,22 24,18 31,22 31,30 24,34 17,30"
            fill={fillSoft}
            stroke={strokeAccent}
            strokeWidth="1"
          />
          <polygon
            points="24,18 31,14 24,10 17,14"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.3"
            strokeDasharray="2.2 2"
          />
          <path
            d="M 17 14 L 17 21 L 24 25 L 31 21 L 31 14"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1.2"
            strokeDasharray="2.2 2"
          />
        </g>
      )}
    </svg>
  );
}

export default function PlcSatProcessSection() {
  const [selectedNode, setSelectedNode] = useState<TwinNodeKey>('conveyor');
  const [activeStepNum, setActiveStepNum] = useState<number>(1);
  const [hoveredStepNum, setHoveredStepNum] = useState<number | null>(null);
  const [popoverPos, setPopoverPos] = useState<{
    left: number;
    top: number;
    width: number;
  } | null>(null);

  const stageWrapperRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const hmiLineRef = useRef<SVGPolylineElement>(null);
  const hmiDotRef = useRef<SVGCircleElement>(null);
  const hmiDonutRef = useRef<SVGEllipseElement>(null);
  const plcBuildWaveRef = useRef<SVGPathElement>(null);

  const simTimeRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);

  const isoGridLines = useMemo(() => {
    const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let i = -8; i <= 14; i++) {
      const x1 = 120 + i * 52;
      lines.push({ x1, y1: 140, x2: x1 + 320, y2: 325 });
      const ax1 = 760 - i * 52;
      lines.push({ x1: ax1, y1: 140, x2: ax1 - 320, y2: 325 });
    }
    return lines;
  }, []);

  const updateDynamicSvg = (t: number) => {
    if (plcBuildWaveRef.current) {
      const dy1 = Math.sin(t * 2.2) * 3.5;
      const dy2 = Math.cos(t * 1.9) * 3.5;
      plcBuildWaveRef.current.setAttribute(
        'd',
        `M 12 ${(26 + dy1).toFixed(1)} Q 22 ${(12 - dy2).toFixed(1)}, 32 ${(22 + dy2).toFixed(1)} T 52 ${(18 - dy1).toFixed(1)}`
      );
    }

    if (hmiLineRef.current && hmiDotRef.current) {
      const y1 = 88 + Math.sin(t * 1.8) * 5;
      const y2 = 66 + Math.cos(t * 2.2) * 6;
      const y3 = 77 + Math.sin(t * 1.5 + 1) * 5;
      const y4 = 44 + Math.cos(t * 2.0 + 0.5) * 6;
      const y5 = 54 + Math.sin(t * 2.4) * 5;
      const y6 = 14 + Math.cos(t * 1.7) * 4;
      hmiLineRef.current.setAttribute(
        'points',
        `62,${y1.toFixed(1)} 86,${y2.toFixed(1)} 110,${y3.toFixed(1)} 136,${y4.toFixed(1)} 158,${y5.toFixed(1)} 180,${y6.toFixed(1)}`
      );
      hmiDotRef.current.setAttribute('cy', y6.toFixed(1));
    }

    if (hmiDonutRef.current) {
      const dashA = 56 + Math.sin(t * 1.4) * 8;
      hmiDonutRef.current.setAttribute(
        'stroke-dasharray',
        `${dashA.toFixed(1)} 47`
      );
    }
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      updateDynamicSvg(0);
      return;
    }

    updateDynamicSvg(simTimeRef.current);

    let rafId = 0;
    const tick = (ts: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = ts;
      }
      const dt = Math.min(0.1, (ts - lastFrameRef.current) / 1000);
      lastFrameRef.current = ts;

      simTimeRef.current += dt;
      updateDynamicSvg(simTimeRef.current);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (hoveredStepNum === null || !stageWrapperRef.current) {
      setPopoverPos(null);
      return;
    }

    const updatePosition = () => {
      const wrapper = stageWrapperRef.current;
      const step = WORKFLOW_STEPS[hoveredStepNum - 1];
      if (!wrapper || !step) return;
      const rect = wrapper.getBoundingClientRect();
      const markerX = (step.leftPct / 100) * rect.width;
      const markerY = (step.topPct / 100) * rect.height;
      const popWidth = Math.min(288, Math.max(200, rect.width - 24));
      const popHeight = popoverRef.current?.offsetHeight || 132;

      let left = markerX + 24;
      if (left + popWidth > rect.width - 12) {
        left = markerX - popWidth - 24;
      }
      left = Math.max(12, Math.min(left, rect.width - popWidth - 12));

      let top = markerY - popHeight / 2;
      top = Math.max(12, Math.min(top, rect.height - popHeight - 12));

      setPopoverPos({
        left: Math.round(left),
        top: Math.round(top),
        width: Math.round(popWidth),
      });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [hoveredStepNum]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHoveredStepNum(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const focusStep = (stepNumber: number, showPopover = true) => {
    const step = WORKFLOW_STEPS[stepNumber - 1];
    if (!step) return;
    setActiveStepNum(stepNumber);
    setSelectedNode(step.nodeKey);
    if (showPopover) {
      setHoveredStepNum(stepNumber);
    }
  };

  const focusNode = (nodeKey: TwinNodeKey) => {
    setSelectedNode(nodeKey);
    const matched = WORKFLOW_STEPS.find((s) => s.nodeKey === nodeKey);
    if (matched) {
      setActiveStepNum(matched.stepNumber);
    }
  };

  const hoveredStep =
    hoveredStepNum !== null ? WORKFLOW_STEPS[hoveredStepNum - 1] : null;

  return (
    <section className="plc-sat-twin py-16 sm:py-20 lg:min-h-[100dvh] lg:flex lg:items-center bg-white">
      <style jsx>{`
        @keyframes conduitDash {
          to {
            stroke-dashoffset: -48;
          }
        }
        .conduit-pulse {
          stroke-dasharray: 7 11;
          animation: conduitDash 1.5s linear infinite;
        }
        .conduit-pulse-fast {
          stroke-dasharray: 5 13;
          animation: conduitDash 0.95s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .conduit-pulse,
          .conduit-pulse-fast {
            animation: none !important;
          }
        }
      `}</style>

      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] leading-[1.08] text-[#0B2340]">
            From Electrical Schematics to{' '}
            <span className="text-[#E7651A]">Plant Floor SAT</span>
          </h2>
        </div>

        {/* Main Split Layout: Larger Isometric Twin + Sequence Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 xl:grid-cols-[1.65fr_1fr] gap-6 lg:gap-8 items-center">
          {/* Left: Interactive Isometric SVG Twin */}
          <div className="lg:col-span-7 xl:col-span-1 rounded-3xl bg-white flex flex-col justify-center">
            <div
              ref={stageWrapperRef}
              className="relative w-full overflow-hidden rounded-2xl bg-white"
            >
              <svg
                viewBox={`${SVG_VIEWBOX.x} ${SVG_VIEWBOX.y} ${SVG_VIEWBOX.w} ${SVG_VIEWBOX.h}`}
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Interactive isometric industrial automation twin showing Process and I/O Audit, Panel and CAD Schematics, Modular PLC and HMI Build, Simulation Test, FAT and Safety, and SAT Handover"
              >
                <defs>
                  <marker
                    id="plcFlowArrow"
                    viewBox="0 0 10 10"
                    refX="6"
                    refY="5"
                    markerWidth="4.5"
                    markerHeight="4.5"
                    orient="auto"
                  >
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EA580C" />
                  </marker>
                  <filter
                    id="plcAmberGlow"
                    x="-30%"
                    y="-30%"
                    width="160%"
                    height="160%"
                  >
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter
                    id="plcSoftDrop"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="8"
                      stdDeviation="7"
                      floodColor="#0B2340"
                      floodOpacity="0.11"
                    />
                  </filter>
                  <linearGradient
                    id="plcAmberBusGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#FB923C" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </linearGradient>
                  <linearGradient
                    id="plcWhiteTopGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#F1EFEA" />
                  </linearGradient>
                  <linearGradient
                    id="plcSideLeftGrad"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#E6E2DA" />
                    <stop offset="100%" stopColor="#D5CFC4" />
                  </linearGradient>
                  <linearGradient
                    id="plcSideRightGrad"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F8F6F1" />
                    <stop offset="100%" stopColor="#E5E0D5" />
                  </linearGradient>
                </defs>

                {/* Subtle Isometric Floor Grid */}
                <g opacity="0.38" stroke="#CBD5E1" strokeWidth="1">
                  {isoGridLines.map((line, i) => (
                    <line
                      key={i}
                      x1={line.x1}
                      y1={line.y1}
                      x2={line.x2}
                      y2={line.y2}
                    />
                  ))}
                </g>

                {/* Glowing Amber Conduit Bus Lines */}
                <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                  {CONDUIT_EDGES.map((edge, idx) => {
                    const isConnected = edge.nodes.includes(selectedNode);
                    return (
                      <React.Fragment key={idx}>
                        <path
                          d={edge.d}
                          stroke="#FDBA74"
                          strokeWidth="8"
                          style={{ opacity: isConnected ? 0.85 : 0.2 }}
                        />
                        <path
                          d={edge.d}
                          stroke="url(#plcAmberBusGrad)"
                          strokeWidth={isConnected ? 4.6 : 3}
                          className={
                            edge.fast ? 'conduit-pulse-fast' : 'conduit-pulse'
                          }
                          markerMid="url(#plcFlowArrow)"
                          filter="url(#plcAmberGlow)"
                          style={{ opacity: isConnected ? 1 : 0.35 }}
                        />
                      </React.Fragment>
                    );
                  })}
                </g>

                {/* NODE 1 (STEP 4): SIMULATION & BENCH TEST MONITOR */}
                <g
                  onClick={() => focusNode('telemetry')}
                  onMouseEnter={() => focusNode('telemetry')}
                  className="cursor-pointer transition-opacity"
                  style={{ opacity: selectedNode === 'telemetry' ? 1 : 0.9 }}
                  filter="url(#plcSoftDrop)"
                >
                  <polygon
                    points="105,215 245,135 335,187 195,267"
                    fill="url(#plcWhiteTopGrad)"
                    stroke="#CBD5E1"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="105,215 195,267 195,279 105,227"
                    fill="url(#plcSideLeftGrad)"
                  />
                  <polygon
                    points="195,267 335,187 335,199 195,279"
                    fill="url(#plcSideRightGrad)"
                  />
                  <polygon
                    points="105,225 195,277 195,280 105,228"
                    fill="#F97316"
                    opacity="0.85"
                  />

                  <g transform="translate(115, 32)">
                    <polygon
                      points="0,42 185,-56 202,-46 17,52"
                      fill="#E2E8F0"
                    />
                    <polygon
                      points="0,42 17,52 17,212 0,202"
                      fill="#CBD5E1"
                    />
                    <polygon
                      points="17,52 202,-46 202,114 17,212"
                      fill="#FFFFFF"
                      stroke="#E2E8F0"
                      strokeWidth="1.5"
                    />
                    <polygon
                      points="24,58 194,-32 194,108 24,198"
                      fill="#F8FAFC"
                    />

                    {/* Sidebar Nav */}
                    <polygon
                      points="31,66 47,57 47,74 31,83"
                      fill="#E2E8F0"
                    />
                    <polygon
                      points="31,88 47,79 47,96 31,105"
                      fill="#E2E8F0"
                    />
                    <polygon
                      points="31,110 47,101 47,118 31,127"
                      fill="#F97316"
                      filter="url(#plcAmberGlow)"
                    />
                    <polygon
                      points="31,132 47,123 47,140 31,149"
                      fill="#E2E8F0"
                    />
                    <polygon
                      points="31,154 47,145 47,162 31,171"
                      fill="#E2E8F0"
                    />

                    {/* Line Chart Card */}
                    <polygon
                      points="54,53 186,-17 186,32 54,102"
                      fill="#FFFFFF"
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <polyline
                      ref={hmiLineRef}
                      points="62,88 86,66 110,77 136,44 158,54 180,14"
                      fill="none"
                      stroke="#F97316"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      ref={hmiDotRef}
                      cx="180"
                      cy="14"
                      r="3.5"
                      fill="#EA580C"
                    />

                    {/* Donut Gauge Card */}
                    <polygon
                      points="54,108 118,74 118,136 54,170"
                      fill="#FFFFFF"
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <ellipse
                      cx="86"
                      cy="122"
                      rx="14"
                      ry="17"
                      transform="rotate(-24 86 122)"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="5"
                    />
                    <ellipse
                      ref={hmiDonutRef}
                      cx="86"
                      cy="122"
                      rx="14"
                      ry="17"
                      transform="rotate(-24 86 122)"
                      fill="none"
                      stroke="#F97316"
                      strokeWidth="5"
                      strokeDasharray="58 45"
                      strokeLinecap="round"
                    />

                    {/* Bar Chart Card */}
                    <polygon
                      points="124,71 186,38 186,100 124,133"
                      fill="#FFFFFF"
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <polygon
                      points="132,118 139,114 139,98 132,102"
                      fill="#CBD5E1"
                    />
                    <polygon
                      points="143,112 150,108 150,82 143,86"
                      fill="#F97316"
                    />
                    <polygon
                      points="154,106 161,102 161,89 154,93"
                      fill="#94A3B8"
                    />
                    <polygon
                      points="165,100 172,96 172,72 165,76"
                      fill="#FB923C"
                    />
                    <polygon
                      points="176,94 183,90 183,64 176,68"
                      fill="#EA580C"
                    />
                  </g>
                </g>

                {/* NODE 2 (STEP 1): PROCESS & I/O AUDIT SENSOR PAD */}
                <g
                  onClick={() => focusNode('sensor')}
                  onMouseEnter={() => focusNode('sensor')}
                  className="cursor-pointer transition-opacity"
                  style={{ opacity: selectedNode === 'sensor' ? 1 : 0.9 }}
                  filter="url(#plcSoftDrop)"
                >
                  <polygon
                    points="62,355 128,317 194,355 128,393"
                    fill="url(#plcWhiteTopGrad)"
                    stroke="#CBD5E1"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="62,355 128,393 128,408 62,370"
                    fill="url(#plcSideLeftGrad)"
                  />
                  <polygon
                    points="128,393 194,355 194,370 128,408"
                    fill="url(#plcSideRightGrad)"
                  />
                  <polygon
                    points="62,369 128,407 194,369 194,372 128,410 62,372"
                    fill="#F97316"
                    opacity="0.88"
                  />
                  <g transform="translate(128, 353)">
                    <path
                      d="M-30 -6 C-34 -1, -34 5, -28 9 M30 -6 C34 -1, 34 5, 28 9"
                      fill="none"
                      stroke="#FB923C"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="22"
                      ry="13"
                      fill="#E2E8F0"
                      stroke="#94A3B8"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="0"
                      cy="-3"
                      rx="15"
                      ry="9"
                      fill="#FFFFFF"
                      stroke="#94A3B8"
                      strokeWidth="1.2"
                    />
                    <ellipse cx="0" cy="-3" rx="6" ry="3.5" fill="#F97316" />
                    <path
                      d="M-24 -3 L-18 -3 M18 -3 L24 -3 M0 -14 L0 -10 M0 4 L0 8"
                      stroke="#64748B"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                </g>

                {/* NODE 3 (STEP 2): PANEL & CAD SCHEMATICS */}
                <g
                  onClick={() => focusNode('plc')}
                  onMouseEnter={() => focusNode('plc')}
                  className="cursor-pointer transition-opacity"
                  style={{ opacity: selectedNode === 'plc' ? 1 : 0.9 }}
                  filter="url(#plcSoftDrop)"
                >
                  {/* Pedestal */}
                  <polygon
                    points="204,265 292,214 380,265 292,316"
                    fill="url(#plcWhiteTopGrad)"
                    stroke="#CBD5E1"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="204,265 292,316 292,330 204,279"
                    fill="url(#plcSideLeftGrad)"
                  />
                  <polygon
                    points="292,316 380,265 380,279 292,330"
                    fill="url(#plcSideRightGrad)"
                  />
                  <polygon
                    points="204,277 292,328 380,277 380,280 292,331 204,280"
                    fill="#F97316"
                    opacity="0.88"
                  />

                  {/* Upright Electrical Control Panel (Back-Left of Pedestal) */}
                  <g transform="translate(226, 174)">
                    <polygon
                      points="0,24 44,-2 78,18 34,44"
                      fill="#F1F5F9"
                      stroke="#94A3B8"
                      strokeWidth="1"
                    />
                    <polygon
                      points="0,24 34,44 34,104 0,84"
                      fill="#CBD5E1"
                      stroke="#94A3B8"
                      strokeWidth="1"
                    />
                    <polygon
                      points="34,44 78,18 78,78 34,104"
                      fill="#FFFFFF"
                      stroke="#94A3B8"
                      strokeWidth="1"
                    />
                    {/* Recessed Panel Interior */}
                    <polygon
                      points="38,46 74,25 74,73 38,94"
                      fill="#E2E8F0"
                    />
                    {/* Orange Wire Ducts */}
                    <polygon
                      points="40,51 72,32 72,36 40,55"
                      fill="#F97316"
                    />
                    <polygon
                      points="40,76 72,57 72,61 40,80"
                      fill="#F97316"
                    />
                    {/* DIN-Rail Breakers & Relays */}
                    <polygon
                      points="42,57 50,52 50,68 42,73"
                      fill="#334155"
                    />
                    <polygon
                      points="52,51 60,46 60,62 52,67"
                      fill="#0B2340"
                    />
                    <polygon
                      points="62,45 70,40 70,56 62,61"
                      fill="#475569"
                    />
                    <circle cx="56" cy="54" r="1.4" fill="#22C55E" />
                    <circle cx="66" cy="48" r="1.4" fill="#F97316" />
                  </g>

                  {/* Isometric CAD Schematic Sheet & Stylus (Front-Right of Pedestal) */}
                  <g transform="translate(264, 240)">
                    <polygon
                      points="0,28 46,2 86,25 40,51"
                      fill="#FFFFFF"
                      stroke="#64748B"
                      strokeWidth="1.2"
                    />
                    {/* Schematic Rung & Relay Lines */}
                    <path
                      d="M 18 28 L 44 13 M 24 32 L 52 16 M 32 36 L 60 20 M 40 22 L 52 29"
                      stroke="#475569"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <rect
                      x="38"
                      y="22"
                      width="8"
                      height="5"
                      transform="rotate(-30 38 22)"
                      fill="none"
                      stroke="#E7651A"
                      strokeWidth="1.2"
                    />
                    {/* Drafting Pen */}
                    <line
                      x1="60"
                      y1="26"
                      x2="74"
                      y2="3"
                      stroke="#334155"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <circle cx="60" cy="26" r="1.6" fill="#E7651A" />
                  </g>
                </g>

                {/* NODE 4 (STEP 3): MODULAR PLC & HMI BUILD */}
                <g
                  onClick={() => focusNode('conveyor')}
                  onMouseEnter={() => focusNode('conveyor')}
                  className="cursor-pointer transition-opacity"
                  style={{ opacity: selectedNode === 'conveyor' ? 1 : 0.9 }}
                  filter="url(#plcSoftDrop)"
                >
                  {/* Pedestal */}
                  <polygon
                    points="345,355 465,285 585,355 465,425"
                    fill="url(#plcWhiteTopGrad)"
                    stroke="#CBD5E1"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="345,355 465,425 465,442 345,372"
                    fill="url(#plcSideLeftGrad)"
                  />
                  <polygon
                    points="465,425 585,355 585,372 465,442"
                    fill="url(#plcSideRightGrad)"
                  />
                  <polygon
                    points="345,369 465,439 585,369 585,372 465,442 345,372"
                    fill="#F97316"
                    opacity="0.88"
                  />

                  {/* Modular PLC Rack (Back-Left) */}
                  <g transform="translate(384, 286)">
                    <polygon
                      points="0,34 64,-3 88,11 24,48"
                      fill="#475569"
                      stroke="#1E293B"
                      strokeWidth="1.1"
                    />
                    <polygon
                      points="0,34 24,48 24,84 0,70"
                      fill="#1E293B"
                    />
                    <polygon
                      points="24,48 88,11 88,47 24,84"
                      fill="#334155"
                      stroke="#1E293B"
                      strokeWidth="1"
                    />
                    {/* I/O Slice Dividers */}
                    <line x1="36" y1="41" x2="36" y2="77" stroke="#1E293B" strokeWidth="1.2" />
                    <line x1="48" y1="34" x2="48" y2="70" stroke="#1E293B" strokeWidth="1.2" />
                    <line x1="60" y1="27" x2="60" y2="63" stroke="#1E293B" strokeWidth="1.2" />
                    <line x1="72" y1="20" x2="72" y2="56" stroke="#1E293B" strokeWidth="1.2" />
                    {/* Status LEDs */}
                    <circle cx="30" cy="52" r="1.8" fill="#22C55E" />
                    <circle cx="42" cy="45" r="1.8" fill="#22C55E" />
                    <circle cx="54" cy="38" r="1.8" fill="#F97316" />
                    <circle cx="66" cy="31" r="1.8" fill="#22C55E" />
                    <circle cx="78" cy="24" r="1.8" fill="#38BDF8" />
                  </g>

                  {/* Curved Interconnect Wiring PLC -> HMI */}
                  <path
                    d="M 418 358 C 425 385, 442 385, 456 372 M 434 366 C 440 392, 458 392, 472 380"
                    fill="none"
                    stroke="#64748B"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />

                  {/* Angled Operator HMI Screen (Front-Right) */}
                  <g transform="translate(466, 304)">
                    <polygon
                      points="0,34 62,-2 68,2 6,38"
                      fill="#334155"
                    />
                    <polygon
                      points="6,38 68,2 68,52 6,88"
                      fill="#1E293B"
                      stroke="#0F172A"
                      strokeWidth="1.2"
                    />
                    <polygon
                      points="0,34 6,38 6,88 0,84"
                      fill="#475569"
                    />
                    {/* HMI Inner Screen */}
                    <polygon
                      points="11,41 63,11 63,48 11,78"
                      fill="#F8FAFC"
                    />
                    {/* Live Trend Wave on HMI */}
                    <g transform="translate(8, 22) skewY(-30)">
                      <path
                        ref={plcBuildWaveRef}
                        d="M 12 26 Q 22 12, 32 22 T 52 18"
                        fill="none"
                        stroke="#F97316"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                </g>

                {/* NODE 5 (STEP 5): FAT & SAFETY VERIFICATION BENCH */}
                <g
                  onClick={() => focusNode('satstation')}
                  onMouseEnter={() => focusNode('satstation')}
                  className="cursor-pointer transition-opacity"
                  style={{ opacity: selectedNode === 'satstation' ? 1 : 0.9 }}
                  filter="url(#plcSoftDrop)"
                >
                  <polygon
                    points="555,242 638,194 721,242 638,290"
                    fill="url(#plcWhiteTopGrad)"
                    stroke="#CBD5E1"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="555,242 638,290 638,305 555,257"
                    fill="url(#plcSideLeftGrad)"
                  />
                  <polygon
                    points="638,290 721,242 721,257 638,305"
                    fill="url(#plcSideRightGrad)"
                  />
                  <polygon
                    points="555,255 638,303 721,255 721,258 638,306 555,258"
                    fill="#F97316"
                    opacity="0.88"
                  />

                  {/* FAT Test Bench & Safety Enclosure */}
                  <g transform="translate(578, 146)">
                    {/* Top 3-Tier Safety Stack Light */}
                    <g transform="translate(56, -24)">
                      <rect x="4" y="20" width="4" height="12" fill="#475569" />
                      <rect x="2" y="13" width="8" height="7" rx="1" fill="#22C55E" />
                      <rect x="2" y="7" width="8" height="6" fill="#F59E0B" />
                      <rect x="2" y="0" width="8" height="7" rx="1.5" fill="#EF4444" />
                    </g>

                    {/* Bench Housing */}
                    <polygon
                      points="0,34 56,2 114,35 58,67"
                      fill="#FFFFFF"
                      stroke="#CBD5E1"
                      strokeWidth="1.2"
                    />
                    <polygon
                      points="0,34 58,67 58,124 0,91"
                      fill="#E2E8F0"
                      stroke="#94A3B8"
                      strokeWidth="1.1"
                    />
                    <polygon
                      points="58,67 114,35 114,92 58,124"
                      fill="#F8FAFC"
                      stroke="#94A3B8"
                      strokeWidth="1.1"
                    />

                    {/* Side E-Stop Box (Left Face) */}
                    <polygon
                      points="8,50 22,58 22,74 8,66"
                      fill="#FACC15"
                      stroke="#CA8A04"
                      strokeWidth="0.9"
                    />
                    <circle cx="15" cy="62" r="4" fill="#DC2626" />
                    {/* Gear Icon on Lower Left */}
                    <circle
                      cx="18"
                      cy="86"
                      r="6"
                      fill="none"
                      stroke="#64748B"
                      strokeWidth="2"
                      strokeDasharray="3 2"
                    />

                    {/* Safety Light-Curtain Bay & Console (Right Face) */}
                    <polygon
                      points="66,68 106,45 106,76 66,99"
                      fill="#1E293B"
                    />
                    <polygon
                      points="70,71 102,52 102,73 70,92"
                      fill="#F97316"
                      opacity="0.75"
                      filter="url(#plcAmberGlow)"
                    />
                    {/* Front Angled Operator Shelf with E-Stop */}
                    <polygon
                      points="58,92 114,60 126,67 70,99"
                      fill="#CBD5E1"
                      stroke="#64748B"
                      strokeWidth="1"
                    />
                    <circle cx="94" cy="75" r="4" fill="#DC2626" />
                  </g>
                </g>

                {/* NODE 6 (STEP 6): SAT & FULL SOURCE HANDOVER */}
                <g
                  onClick={() => focusNode('pallet')}
                  onMouseEnter={() => focusNode('pallet')}
                  className="cursor-pointer transition-opacity"
                  style={{ opacity: selectedNode === 'pallet' ? 1 : 0.9 }}
                  filter="url(#plcSoftDrop)"
                >
                  <polygon
                    points="715,365 785,325 855,365 785,405"
                    fill="url(#plcWhiteTopGrad)"
                    stroke="#CBD5E1"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="715,365 785,405 785,419 715,379"
                    fill="url(#plcSideLeftGrad)"
                  />
                  <polygon
                    points="785,405 855,365 855,379 785,419"
                    fill="url(#plcSideRightGrad)"
                  />
                  <polygon
                    points="715,377 785,417 855,377 855,380 785,420 715,380"
                    fill="#F97316"
                    opacity="0.88"
                  />

                  {/* Warm Tan Base Pad */}
                  <polygon
                    points="740,360 785,334 830,360 785,386"
                    fill="#D6B485"
                    stroke="#B08958"
                    strokeWidth="1"
                  />
                  <polygon
                    points="740,360 785,386 785,393 740,367"
                    fill="#B69060"
                  />
                  <polygon
                    points="785,386 830,360 830,367 785,393"
                    fill="#9E794B"
                  />

                  {/* Handover Broadcast Waves */}
                  <path
                    d="M 738 338 C 731 344, 731 352, 738 358 M 832 338 C 839 344, 839 352, 832 358"
                    fill="none"
                    stroke="#FB923C"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  {/* Unlocked Source Archive Cubes */}
                  <g transform="translate(754, 326)">
                    <polygon points="0,12 18,1.5 36,12 18,22.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                    <polygon points="0,12 18,22.5 18,40 0,29.5" fill="#E2E8F0" />
                    <polygon points="18,22.5 36,12 36,29.5 18,40" fill="#F8FAFC" />
                  </g>
                  <g transform="translate(784, 316)">
                    <polygon points="0,12 18,1.5 36,12 18,22.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                    <polygon points="0,12 18,22.5 18,40 0,29.5" fill="#E2E8F0" />
                    <polygon points="18,22.5 36,12 36,29.5 18,40" fill="#F8FAFC" />
                  </g>

                  {/* Verified Checkmark Seal Badge */}
                  <g transform="translate(785, 366)">
                    <circle cx="0" cy="0" r="10" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />
                    <path
                      d="M -4 0 L -1 3 L 4.5 -3"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
              </svg>

              {/* Interactive Step Markers (1-6) */}
              <div
                className="absolute inset-0 pointer-events-none z-20"
                aria-label="CELL-04 interactive workflow steps 1 to 6"
              >
                {WORKFLOW_STEPS.map((step) => {
                  const isActive =
                    hoveredStepNum === step.stepNumber ||
                    activeStepNum === step.stepNumber;
                  return (
                    <div
                      key={step.stepNumber}
                      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-full flex flex-col items-center gap-1"
                      style={{ left: `${step.leftPct}%`, top: `${step.topPct}%` }}
                      onMouseEnter={() => focusStep(step.stepNumber, true)}
                      onFocus={() => focusStep(step.stepNumber, true)}
                      onClick={(e) => {
                        e.stopPropagation();
                        focusStep(step.stepNumber, true);
                      }}
                      onMouseLeave={() => setHoveredStepNum(null)}
                      onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                          setHoveredStepNum(null);
                        }
                      }}
                    >
                      <span
                        className={`hidden sm:inline-block px-2 md:px-2.5 py-0.5 rounded-md border shadow-sm text-[9.5px] md:text-[10.5px] xl:text-[11px] font-mono font-bold leading-tight whitespace-nowrap transition-all ${
                          isActive
                            ? 'bg-[#0B2340] text-white border-[#E7651A] -translate-y-0.5'
                            : 'bg-white/95 text-[#0B2340] border-[#0B2340]/15'
                        }`}
                      >
                        {step.pillLabel}
                      </span>
                      <button
                        type="button"
                        aria-label={step.title}
                        className={`w-6 h-6 sm:w-8 sm:h-8 xl:w-9 xl:h-9 rounded-full font-mono text-[10px] sm:text-xs xl:text-sm font-extrabold border-2 border-white shadow-lg flex items-center justify-center cursor-pointer transition-all focus:outline-none ${
                          isActive
                            ? 'bg-[#E7651A] text-white scale-110 ring-4 ring-[#E7651A]/25'
                            : 'bg-[#0B2340] text-white hover:bg-[#E7651A]'
                        }`}
                      >
                        {step.stepNumber}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Floating Hover / Focus Step Content Popover (sm+ viewports) */}
              {hoveredStep && popoverPos && (
                <div
                  ref={popoverRef}
                  role="tooltip"
                  aria-live="polite"
                  className="hidden sm:block absolute z-30 rounded-2xl bg-white/98 backdrop-blur-md border border-[#E7651A]/35 shadow-2xl p-3.5 sm:p-4 text-left pointer-events-none"
                  style={{
                    left: `${popoverPos.left}px`,
                    top: `${popoverPos.top}px`,
                    width: `${popoverPos.width}px`,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-[#FFF5EE] text-[#E7651A]">
                      {hoveredStep.code}
                    </span>
                    <span className="text-[10px] font-mono font-semibold text-[#536578] truncate">
                      {hoveredStep.subtitle}
                    </span>
                  </div>
                  <h4 className="text-sm font-extrabold text-[#0B2340] leading-snug">
                    {hoveredStep.title}
                  </h4>
                  <p className="text-xs text-[#536578] mt-1.5 leading-relaxed">
                    {hoveredStep.content}
                  </p>
                </div>
              )}
            </div>

            {/* Compact active step readout on small phones (< sm) */}
            <div className="sm:hidden mt-3 rounded-2xl bg-[#FFF6EC] border border-[#E7651A]/20 px-4 py-3">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">
                  {WORKFLOW_STEPS[activeStepNum - 1].code} · {WORKFLOW_STEPS[activeStepNum - 1].pillLabel}
                </span>
                <span className="text-[10px] font-mono text-[#536578] truncate">
                  {WORKFLOW_STEPS[activeStepNum - 1].subtitle}
                </span>
              </div>
              <p className="text-xs font-bold text-[#0B2340]">
                {WORKFLOW_STEPS[activeStepNum - 1].title}
              </p>
            </div>
          </div>

          {/* Right: Sequence Steps (1-6) Panel */}
          <aside className="lg:col-span-5 xl:col-span-1 rounded-3xl bg-white p-1 sm:p-4 flex flex-col justify-center">
            <div
              className="space-y-1.5"
              role="list"
              aria-label="Six sequential workflow steps"
            >
                  {WORKFLOW_STEPS.map((step) => {
                    const isCurrent = step.stepNumber === activeStepNum;
                    const stepCode = String(step.stepNumber).padStart(2, '0');
                    return (
                      <button
                        key={step.stepNumber}
                        type="button"
                        role="listitem"
                        aria-pressed={isCurrent}
                        onClick={() => focusStep(step.stepNumber, false)}
                        onMouseEnter={() => focusStep(step.stepNumber, true)}
                        onMouseLeave={() => setHoveredStepNum(null)}
                        className={`w-full text-left px-3.5 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-3.5 ${
                          isCurrent
                            ? 'bg-[#FFF6EC]'
                            : 'bg-transparent hover:bg-slate-50/90'
                        }`}
                      >
                        <StepIsometricIcon
                          stepNumber={step.stepNumber}
                          isActive={isCurrent}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2">
                            <span
                              className={`font-mono text-xs font-bold shrink-0 ${
                                isCurrent ? 'text-[#E7651A]' : 'text-slate-400'
                              }`}
                            >
                              {stepCode}
                            </span>
                            <span className="text-sm font-bold text-[#0B2340] leading-snug">
                              {step.shortTitle}
                            </span>
                          </div>
                          <p className="text-xs text-[#536578] leading-relaxed mt-1">
                            {step.content}
                          </p>
                        </div>
                      </button>
                    );
                  })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
