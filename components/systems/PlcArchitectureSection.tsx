'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface MosaicTile {
  x: number;
  y: number;
  w: number;
  h: number;
}

const MOSAIC_CANVAS = 600;

// Stepped 4x4 geometric mosaic tiles matching the reference cutout (600x600 space, 6px white borders)
const MOSAIC_TILES: MosaicTile[] = [
  // Row 1
  { x: 24, y: 18, w: 273, h: 140 },
  { x: 303, y: 84, w: 132, h: 74 },
  { x: 441, y: 18, w: 72, h: 220 },

  // Row 2
  { x: 162, y: 164, w: 135, h: 146 },
  { x: 303, y: 164, w: 132, h: 146 },

  // Row 3
  { x: 96, y: 316, w: 201, h: 114 },
  { x: 303, y: 316, w: 132, h: 114 },
  { x: 441, y: 316, w: 135, h: 114 },

  // Row 4
  { x: 96, y: 436, w: 116, h: 142 },
  { x: 218, y: 436, w: 79, h: 80 },
  { x: 303, y: 436, w: 132, h: 142 },
  { x: 441, y: 436, w: 135, h: 142 },
];

interface PlcLayerData {
  id: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  isPhoto?: boolean;
  photoPosition?: string;
  metrics: { label: string; value: string }[];
  bullets: string[];
}

const PLC_LAYERS: PlcLayerData[] = [
  {
    id: '01',
    title: 'PLC Logic & Sequence Control',
    summary:
      'Structured Ladder Diagram (LD), Structured Text (ST), and Sequential Function Charts (SFC) engineered for high-speed assembly, indexing, and continuous process loops without race conditions.',
    image: '/images/plc/layer-plc-logic.jpg',
    imageAlt:
      'Controls engineer programming Siemens SIMATIC S7-1500 PLC logic inside an industrial control cabinet',
    isPhoto: true,
    photoPosition: 'object-[72%_50%]',
    metrics: [
      { label: 'Scan Determinism', value: '1–5 ms Task Cycle' },
      { label: 'Coding Standard', value: 'IEC 61131-3 / PackML' },
    ],
    bullets: [
      'Modular Function Blocks (FBs) & Add-On Instructions (AOIs)',
      'Auto, Manual, Step-by-Step, and Home recovery state machines',
      'Hardware-interlocked pneumatic, hydraulic, and servo coordination',
      'Fault latching with root-cause first-out diagnostics',
    ],
  },
  {
    id: '02',
    title: 'HMI & Plant SCADA Systems',
    summary:
      'High-clarity touchscreen HMIs and multi-line SCADA consoles built for zero operator ambiguity—delivering live OEE metrics, recipe selection, alarm acknowledgment, and SQL historian logging.',
    image: '/images/plc/layer-hmi-scada.jpg',
    imageAlt:
      'Control room operators monitoring curved HMI and plant SCADA process display wall',
    isPhoto: true,
    photoPosition: 'object-center',
    metrics: [
      { label: 'Platforms', value: 'WinCC · FactoryTalk · Ignition' },
      { label: 'Telemetry', value: 'Live OEE & Audit Trail' },
    ],
    bullets: [
      'Role-based operator, maintenance, and supervisor access control',
      'Real-time alarm banners, historical trend curves, and CSV/SQL export',
      'Barcode/QR recipe loading synced with MES and ERP orders',
      'ISA-101 situational awareness color hierarchy',
    ],
  },
  {
    id: '03',
    title: 'PLC + LabVIEW Hybrid Cells',
    summary:
      'Combine rugged factory-floor PLCs for actuators, clamping, and safety relays with NI LabVIEW / TestStand for microsecond DAQ waveform capture, automated test limits, and PASS/FAIL reporting.',
    image: '/images/plc/layer-hybrid-cells.jpg',
    imageAlt:
      'Engineer integrating PLC I/O modules with LabVIEW test and measurement diagnostics',
    isPhoto: true,
    photoPosition: 'object-center',
    metrics: [
      { label: 'Fieldbus Links', value: 'OPC UA · Modbus · EtherNet/IP' },
      { label: 'Handshake', value: 'Sub-10 ms UUT Sync' },
    ],
    bullets: [
      'Heartbeat watchdog handshaking between PLC cell and LabVIEW executive',
      'Synchronized clamping, fixturing, and high-voltage isolation checks',
      'Automated Pass/Fail gate routing directly to PLC diverters/markings',
      'Unified TDMS waveform archive tagged with PLC batch serial numbers',
    ],
  },
  {
    id: '04',
    title: 'Control Cabinets & Safety',
    summary:
      'End-to-end electrical panel engineering from E-CAD wiring schematics and DIN-rail power distribution to E-Stop safety relays, thermal derating, and point-to-point loop commissioning.',
    image: '/images/plc/layer-control-cabinets.jpg',
    imageAlt:
      'Row of industrial UL/CE PLC electrical control cabinets and safety switchgear',
    isPhoto: true,
    photoPosition: 'object-center',
    metrics: [
      { label: 'Safety Design', value: 'Dual-Channel E-Stop' },
      { label: 'Deliverables', value: 'Wiring CAD & I/O Matrix' },
    ],
    bullets: [
      'Segregated 24 VDC control, analog signal, and 3-phase power wiring',
      'Hardware safety relays, light-curtain interlocking, and door switches',
      'Wire-numbered ferrule tagging matching full as-built schematics',
      'Pre-shipment FAT cold/hot loop verification before floor install',
    ],
  },
];

export default function PlcArchitectureSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollTrackRef = useRef<HTMLElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const handleScroll = useCallback(() => {
    const track = scrollTrackRef.current;
    if (!track || window.innerWidth < 1024) return;

    const rect = track.getBoundingClientRect();
    const maxScrollable = track.offsetHeight - window.innerHeight;
    if (maxScrollable <= 0) return;

    const scrolled = Math.min(Math.max(-rect.top, 0), maxScrollable);
    const progress = scrolled / maxScrollable;

    const computedLayer = Math.min(
      PLC_LAYERS.length - 1,
      Math.floor(progress * PLC_LAYERS.length)
    );
    setActiveIndex(computedLayer);
  }, []);

  const scrollToLayer = useCallback((targetIdx: number) => {
    const track = scrollTrackRef.current;
    const clamped = Math.max(0, Math.min(PLC_LAYERS.length - 1, targetIdx));
    if (!track || window.innerWidth < 1024) {
      setActiveIndex(clamped);
      return;
    }

    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const maxScrollable = track.offsetHeight - window.innerHeight;
    if (maxScrollable <= 0) {
      setActiveIndex(clamped);
      return;
    }

    // Aim cleanly inside the target layer's scroll segment
    const ratio =
      clamped === 0
        ? 0
        : clamped === PLC_LAYERS.length - 1
          ? 1
          : (clamped + 0.15) / PLC_LAYERS.length;
    const destinationY = trackTop + maxScrollable * ratio;

    window.scrollTo({
      top: destinationY,
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [handleScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const track = scrollTrackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const inView =
        rect.top <= window.innerHeight * 0.5 &&
        rect.bottom >= window.innerHeight * 0.5;
      if (!inView) return;

      if (e.key === 'ArrowRight' && activeIndex < PLC_LAYERS.length - 1) {
        scrollToLayer(activeIndex + 1);
      } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
        scrollToLayer(activeIndex - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, scrollToLayer]);

  return (
    <section
      ref={scrollTrackRef}
      id="plc-architecture"
      aria-label="Explore Every Layer of Our PLC Systems"
      className="relative w-full bg-white py-12 sm:py-16 lg:py-0 lg:h-[400vh]"
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const startX = touchStartXRef.current;
        const endX = e.changedTouches[0]?.clientX;
        touchStartXRef.current = null;
        if (startX === null || endX === undefined || window.innerWidth >= 1024) {
          return;
        }
        const dx = endX - startX;
        if (Math.abs(dx) > 48) {
          scrollToLayer(dx < 0 ? activeIndex + 1 : activeIndex - 1);
        }
      }}
    >
      <style jsx>{`
        .mosaic-layer {
          position: absolute;
          inset: 0;
          transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }
        .mosaic-layer.is-active {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
          pointer-events: auto;
          z-index: 20;
        }
        .mosaic-layer.is-prev {
          opacity: 0;
          transform: translate3d(0, -18px, 0) scale(0.97);
          pointer-events: none;
          z-index: 10;
        }
        .mosaic-layer.is-next {
          opacity: 0;
          transform: translate3d(0, 22px, 0) scale(0.97);
          pointer-events: none;
          z-index: 10;
        }
        .mosaic-layer.is-active .tile-cell {
          transform: translate3d(0, 0, 0);
          opacity: 1;
        }
        .mosaic-layer.is-next .tile-cell:nth-child(odd),
        .mosaic-layer.is-prev .tile-cell:nth-child(odd) {
          transform: translate3d(-10px, 8px, 0);
          opacity: 0.35;
        }
        .mosaic-layer.is-next .tile-cell:nth-child(even),
        .mosaic-layer.is-prev .tile-cell:nth-child(even) {
          transform: translate3d(10px, -8px, 0);
          opacity: 0.35;
        }
        .tile-cell {
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .copy-slide {
          transition: opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.48s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .copy-slide.is-active {
          opacity: 1;
          transform: translate3d(0, 0, 0);
          pointer-events: auto;
        }
        .copy-slide.is-hidden-up {
          opacity: 0;
          transform: translate3d(0, -16px, 0);
          pointer-events: none;
        }
        .copy-slide.is-hidden-down {
          opacity: 0;
          transform: translate3d(0, 16px, 0);
          pointer-events: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .mosaic-layer,
          .tile-cell,
          .copy-slide {
            transition: none !important;
          }
        }
      `}</style>

      {/* Sticky Full-Viewport Stage on Desktop, Natural Flow on Mobile/Tablet */}
      <div className="lg:sticky lg:top-0 lg:h-[100dvh] w-full overflow-x-clip lg:overflow-y-auto bg-white flex flex-col justify-between pb-2 lg:pb-8 [@media(min-height:820px)]:lg:pb-12">
        {/* Top Bar: Section Heading + Arrow Navigation */}
        <div className="w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 pt-2 lg:pt-20 [@media(min-height:820px)]:lg:pt-24 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-30">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] font-black tracking-[-0.03em] leading-[1.08] text-[#0B2340]">
              Explore Every Layer of{' '}
              <span className="text-[#E7651A]">Our PLC Systems</span>
            </h2>
            <p className="text-xs sm:text-sm xl:text-base text-[#536578] mt-1 max-w-2xl">
              Select an automation subsystem to inspect our architecture
              deliverables, protocols, and hardware integration model.
            </p>
          </div>

          <div
            aria-label="Architecture Layer Navigation"
            className="flex items-center gap-2 self-start sm:self-auto shrink-0"
          >
            <span className="lg:hidden mr-1 text-xs font-mono font-bold text-[#0B2340]/70">
              {String(activeIndex + 1).padStart(2, '0')} / 04
            </span>
            <button
              type="button"
              onClick={() => scrollToLayer(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous Layer"
              className="w-10 h-10 rounded-full border border-slate-200 bg-white text-[#0B2340] hover:border-[#E7651A] hover:bg-[#FFF5EE] hover:text-[#E7651A] flex items-center justify-center transition-colors shadow-2xs cursor-pointer disabled:opacity-35 disabled:pointer-events-none"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToLayer(activeIndex + 1)}
              disabled={activeIndex === PLC_LAYERS.length - 1}
              aria-label="Next Layer"
              className="w-10 h-10 rounded-full border border-slate-200 bg-white text-[#0B2340] hover:border-[#E7651A] hover:bg-[#FFF5EE] hover:text-[#E7651A] flex items-center justify-center transition-colors shadow-2xs cursor-pointer disabled:opacity-35 disabled:pointer-events-none"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Split-Screen Stage */}
        <div className="flex-1 w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-6 sm:py-8 lg:py-4 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 xl:gap-16">
          {/* LEFT SIDE: Geometric White-Bordered Tile Mosaic Mask with Real Hardware Images */}
          <div className="lg:col-span-6 relative w-full flex items-center justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[440px] lg:max-w-none lg:h-[clamp(320px,54vh,640px)] xl:h-[clamp(380px,60vh,680px)] lg:w-auto aspect-square mx-auto select-none">
              {PLC_LAYERS.map((layer, layerIdx) => {
                const stateClass =
                  layerIdx === activeIndex
                    ? 'is-active'
                    : layerIdx < activeIndex
                      ? 'is-prev'
                      : 'is-next';

                return (
                  <div
                    key={layer.id}
                    aria-hidden={layerIdx !== activeIndex}
                    className={`mosaic-layer ${stateClass}`}
                  >
                    {MOSAIC_TILES.map((tile, tileIdx) => {
                      const leftPct = `${((tile.x / MOSAIC_CANVAS) * 100).toFixed(3)}%`;
                      const topPct = `${((tile.y / MOSAIC_CANVAS) * 100).toFixed(3)}%`;
                      const widthPct = `${((tile.w / MOSAIC_CANVAS) * 100).toFixed(3)}%`;
                      const heightPct = `${((tile.h / MOSAIC_CANVAS) * 100).toFixed(3)}%`;

                      return (
                        <div
                          key={tileIdx}
                          className="tile-cell absolute bg-[#F8FAFC] overflow-hidden"
                          style={{
                            left: leftPct,
                            top: topPct,
                            width: widthPct,
                            height: heightPct,
                          }}
                        >
                          <div
                            className="absolute pointer-events-none"
                            style={{
                              left: `${(-(tile.x / tile.w) * 100).toFixed(3)}%`,
                              top: `${(-(tile.y / tile.h) * 100).toFixed(3)}%`,
                              width: `${((MOSAIC_CANVAS / tile.w) * 100).toFixed(3)}%`,
                              height: `${((MOSAIC_CANVAS / tile.h) * 100).toFixed(3)}%`,
                            }}
                          >
                            <img
                              src={layer.image}
                              alt={tileIdx === 3 ? layer.imageAlt : ''}
                              className={
                                layer.isPhoto
                                  ? `absolute inset-0 w-full h-full object-cover ${layer.photoPosition ?? 'object-center'}`
                                  : 'absolute left-[8%] top-[22%] w-[84%] h-[54%] object-contain mix-blend-multiply'
                              }
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE: Real Content, Metrics & Deliverables */}
          <div className="lg:col-span-6 relative flex items-center lg:min-h-[clamp(340px,46vh,430px)]">
            <div className="relative w-full">
              {PLC_LAYERS.map((layer, idx) => {
                const stateClass =
                  idx === activeIndex
                    ? 'is-active relative block'
                    : idx < activeIndex
                      ? 'is-hidden-up hidden lg:block lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-1/2'
                      : 'is-hidden-down hidden lg:block lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-1/2';

                return (
                  <div
                    key={layer.id}
                    aria-hidden={idx !== activeIndex}
                    className={`copy-slide ${stateClass}`}
                  >
                    <div className="max-w-[580px] xl:max-w-[660px] 2xl:max-w-[740px] mx-auto lg:mx-0">
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] xl:text-[2.65rem] font-black tracking-tight text-[#0B2340] leading-[1.12]">
                        {layer.title}
                      </h3>

                      <p className="mt-3 text-xs sm:text-sm lg:text-[15px] xl:text-base text-[#536578] leading-relaxed">
                        {layer.summary}
                      </p>

                      {/* 2 Key Metric Boxes */}
                      <div className="mt-4 grid grid-cols-1 min-[380px]:grid-cols-2 gap-3">
                        {layer.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="p-3 rounded-xl bg-slate-50/70 border border-[#0B2340]/10"
                          >
                            <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-0.5">
                              {m.label}
                            </p>
                            <p className="text-xs sm:text-sm font-bold text-[#0B2340]">
                              {m.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* 4 Deliverables */}
                      <ul className="mt-4 space-y-2">
                        {layer.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#0B2340]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#E7651A] shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
