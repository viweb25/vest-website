'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

export interface PlatformItem {
  id: string;
  code: string;
  name: string;
  series: string;
  software: string;
  protocols: string;
  imageSrc: string;
  imageAlt: string;
}

const PLATFORMS: PlatformItem[] = [
  {
    id: 'siemens',
    code: '01',
    name: 'Siemens SIMATIC',
    series: 'S7-1200 · S7-1500 · ET 200SP',
    software: 'TIA Portal · WinCC',
    protocols: 'PROFINET / PROFIBUS',
    imageSrc: '/images/plc/siemens-s7-1500.jpg',
    imageAlt:
      'Siemens SIMATIC S7-1500 PLC rack with ET 200SP I/O modules and SIMATIC TP700 HMI',
  },
  {
    id: 'rockwell',
    code: '02',
    name: 'Allen-Bradley / Rockwell',
    series: 'ControlLogix · CompactLogix',
    software: 'Studio 5000 · FactoryTalk',
    protocols: 'EtherNet/IP / CIP',
    imageSrc: '/images/plc/allen-bradley-controllogix.jpg',
    imageAlt:
      'Allen-Bradley ControlLogix modular PLC chassis with EtherNet/IP modules and FactoryTalk HMI',
  },
  {
    id: 'schneider',
    code: '03',
    name: 'Schneider Electric',
    series: 'Modicon M340 · M580 · M241',
    software: 'EcoStruxure Control Expert',
    protocols: 'Modbus TCP / OPC UA',
    imageSrc: '/images/plc/schneider-modicon-m580.jpg',
    imageAlt:
      'Schneider Electric Modicon M580 PLC controller rack and Magelis telemetry HMI',
  },
  {
    id: 'omron',
    code: '04',
    name: 'Omron Automation',
    series: 'Sysmac NX · NJ Series',
    software: 'Sysmac Studio',
    protocols: 'EtherCAT / EtherNet/IP',
    imageSrc: '/images/plc/omron-sysmac-nx.jpg',
    imageAlt:
      'Omron Sysmac NJ / NX controller rack with slice I/O modules and Sysmac Studio display',
  },
  {
    id: 'mitsubishi',
    code: '05',
    name: 'Mitsubishi Electric',
    series: 'MELSEC iQ-R · iQ-F · Q-Series',
    software: 'GX Works3 · GOT2000',
    protocols: 'CC-Link IE / SLMP',
    imageSrc: '/images/plc/mitsubishi-melsec-iqr.jpg',
    imageAlt:
      'Mitsubishi Electric MELSEC iQ-R modular PLC rack and GOT2000 HMI terminal',
  },
];

export function ScrollStepPlatformsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateActiveFromScroll = () => {
      rafRef.current = null;
      const el = trackRef.current;
      if (!el || window.innerWidth < 1024) return;

      const rect = el.getBoundingClientRect();
      const scrollableDistance = Math.max(el.offsetHeight - window.innerHeight, 1);
      const scrolledIntoTrack = Math.min(Math.max(-rect.top, 0), scrollableDistance);
      const progress = scrolledIntoTrack / scrollableDistance;

      const rawIndex = Math.floor(progress * PLATFORMS.length);
      const clampedIndex = Math.min(Math.max(rawIndex, 0), PLATFORMS.length - 1);

      setActiveIndex((prev) => (prev === clampedIndex ? prev : clampedIndex));
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(updateActiveFromScroll);
      }
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleSelectPlatform = (index: number) => {
    setActiveIndex(index);
    const el = trackRef.current;
    if (!el || window.innerWidth < 1024) return;

    const scrollableDistance = Math.max(el.offsetHeight - window.innerHeight, 0);
    const stepFraction = PLATFORMS.length > 1 ? index / (PLATFORMS.length - 1) : 0;
    const trackTopDocument = el.getBoundingClientRect().top + window.scrollY;
    const targetY = trackTopDocument + scrollableDistance * stepFraction;

    const lenis = (window as unknown as { __vestLenis?: { scrollTo?: (y: number) => void } })
      .__vestLenis;
    if (lenis && typeof lenis.scrollTo === 'function') {
      lenis.scrollTo(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const current = PLATFORMS[activeIndex];

  return (
    <section
      ref={trackRef}
      className="relative w-full bg-white py-14 lg:h-[425vh] lg:py-0"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:sticky lg:top-24 lg:px-12 lg:py-6 xl:px-16">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end lg:mb-8">
          <h2 className="font-display text-3xl font-black tracking-[-0.03em] leading-[1.08] text-[#0B2340] sm:text-4xl lg:text-5xl">
            <span className="text-[#E7651A]">PLC &amp; SCADA</span> Platforms We{' '}
            <br className="hidden sm:inline" />
            Engineer
          </h2>
          <p className="max-w-sm text-xs leading-relaxed text-[#536578] sm:text-sm">
            Platform names indicate ecosystems our engineers program and integrate in
            production environments.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left selector list */}
          <div className="divide-y divide-slate-200 border border-slate-200 bg-white lg:col-span-5">
            {PLATFORMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPlatform(idx)}
                  aria-pressed={isActive}
                  className={`flex w-full items-center justify-between px-5 py-4 text-left transition-colors ${
                    isActive
                      ? 'border-l-4 border-l-[#E7651A] bg-orange-50/40'
                      : 'border-l-4 border-l-transparent hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <span
                      className={`pt-0.5 font-mono text-xs font-bold shrink-0 ${
                        isActive ? 'text-[#E7651A]' : 'text-slate-400'
                      }`}
                    >
                      {item.code}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-base font-bold tracking-tight transition-colors ${
                          isActive ? 'text-[#E7651A]' : 'text-[#0B2340]'
                        }`}
                      >
                        {item.name}
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-[#536578]">
                        {item.series}
                      </div>
                    </div>
                  </div>
                  <ChevronRight
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isActive ? 'translate-x-0.5 text-[#E7651A]' : 'text-slate-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right active card */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_14px_40px_-14px_rgba(11,35,64,0.08)] lg:col-span-7 lg:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-black tracking-tight text-[#0B2340]">
                  {current.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#536578] sm:text-sm">
                  {current.series}
                </p>
              </div>
              <span className="select-none font-display text-3xl font-black leading-none text-slate-200 sm:text-4xl">
                {current.code}
              </span>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-slate-100 bg-white">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  key={current.id}
                  src={current.imageSrc}
                  alt={current.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-opacity duration-300"
                />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Software
                </div>
                <div className="mt-1 font-mono text-sm font-bold text-[#E7651A]">
                  {current.software}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Protocols
                </div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#0B2340]">
                  {current.protocols}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ScrollStepPlatformsSection;
