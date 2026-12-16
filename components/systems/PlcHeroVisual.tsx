'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * 3D isometric glassmorphic industrial control console and floating telemetry cards
 * styled strictly with the VEST logo palette: White (#FFFFFF), Deep Navy (#0B2340), and Orange (#E7651A).
 */
export function PlcHeroConsole() {
    return (
        <div className="relative w-full max-w-[640px] 2xl:max-w-[760px] mx-auto min-h-[340px] min-[420px]:min-h-[400px] sm:min-h-[470px] 2xl:min-h-[540px] flex items-center justify-center select-none overflow-hidden sm:overflow-visible">
            {/* Subtle brand orange & navy ambient halo behind the 3D console */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full blur-3xl opacity-75"
                style={{
                    background:
                        'radial-gradient(circle at 52% 48%, rgba(231, 101, 26, 0.14) 0%, rgba(11, 35, 64, 0.06) 45%, rgba(255, 255, 255, 0) 75%)',
                }}
            />

            {/* Subtle isometric floor grid */}
            <svg
                aria-hidden="true"
                viewBox="0 0 600 440"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-80"
            >
                <defs>
                    <pattern
                        id="plc-iso-grid"
                        width="44"
                        height="26"
                        patternUnits="userSpaceOnUse"
                    >
                        <path
                            d="M 22 0 L 44 13 L 22 26 L 0 13 Z"
                            fill="none"
                            stroke="rgba(11, 35, 64, 0.08)"
                            strokeWidth="0.75"
                        />
                    </pattern>
                    <radialGradient id="plc-grid-fade" cx="52%" cy="52%" r="50%">
                        <stop offset="0%" stopColor="white" stopOpacity="1" />
                        <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </radialGradient>
                    <mask id="plc-grid-mask">
                        <rect width="600" height="440" fill="url(#plc-grid-fade)" />
                    </mask>
                </defs>
                <rect
                    width="600"
                    height="440"
                    fill="url(#plc-iso-grid)"
                    mask="url(#plc-grid-mask)"
                />
            </svg>

            {/* Dashed telemetry connector lines */}
            <svg
                aria-hidden="true"
                viewBox="0 0 600 440"
                className="pointer-events-none absolute inset-0 w-full h-full"
            >
                <path
                    d="M 105 170 L 170 170 L 200 190"
                    fill="none"
                    stroke="rgba(231, 101, 26, 0.45)"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                />
                <path
                    d="M 468 128 L 495 160 L 495 245 L 445 270"
                    fill="none"
                    stroke="rgba(11, 35, 64, 0.32)"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                />
                <circle cx="105" cy="170" r="3" fill="#E7651A" />
                <circle cx="495" cy="200" r="3" fill="#0B2340" />
            </svg>

            {/* Central 3D perspective glassmorphic PLC / SCADA screen */}
            <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-[86%] sm:w-[78%] aspect-[16/11]"
                style={{
                    transform: 'perspective(1100px) rotateY(-18deg) rotateX(8deg)',
                    transformStyle: 'preserve-3d',
                }}
            >
                <div className="w-full h-full rounded-2xl border border-[#0B2340]/15 bg-white/95 backdrop-blur-xl shadow-[0_28px_70px_-16px_rgba(11,35,64,0.16),0_8px_24px_-8px_rgba(231,101,26,0.12)] p-3 sm:p-4 flex flex-col justify-between overflow-hidden">
                    {/* Top window bar */}
                    <div className="flex items-center justify-between pb-2.5 border-b border-[#0B2340]/10">
                        <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#E7651A]" />
                            <span className="w-2 h-2 rounded-full bg-[#0B2340]" />
                            <span className="w-2 h-2 rounded-full bg-[#0B2340]/30" />
                        </div>
                        <span className="text-[9px] font-mono font-semibold tracking-[0.18em] uppercase text-[#0B2340]/75">
                            IEC 61131-3 · RT ENGINE
                        </span>
                    </div>

                    {/* Main console interior */}
                    <div className="flex-1 grid grid-cols-12 gap-3 pt-3 items-center">
                        {/* Left dual glowing concentric scan rings */}
                        <div className="col-span-7 relative flex items-center justify-center h-full">
                            <div className="relative w-28 h-28 sm:w-40 sm:h-40 flex items-center justify-center">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                                    className="absolute inset-0 rounded-full border-2 border-dashed border-[#E7651A]/45"
                                />
                                <div
                                    className="absolute inset-2.5 rounded-full p-[3px]"
                                    style={{
                                        background:
                                            'conic-gradient(from 40deg, #E7651A, #0B2340, #F28B4E, rgba(11,35,64,0.18), #E7651A)',
                                        boxShadow: '0 0 28px rgba(231, 101, 26, 0.22)',
                                    }}
                                >
                                    <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center shadow-inner">
                                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#E7651A]">
                                            SCAN
                                        </span>
                                        <span className="text-base sm:text-xl font-black text-[#0B2340] tracking-tight">
                                            1.8 ms
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right telemetry modules inside screen */}
                        <div className="col-span-5 flex flex-col gap-2.5 h-full justify-center">
                            {/* Waveform telemetry card */}
                            <div className="rounded-xl border border-[#0B2340]/10 bg-[#FFF9F5] p-2 sm:p-2.5">
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-[#0B2340]">
                                        CYCLE SYNC
                                    </span>
                                    <span className="text-[8px] font-mono font-bold text-[#E7651A]">
                                        OK
                                    </span>
                                </div>
                                <svg viewBox="0 0 120 38" className="w-full h-6 sm:h-7">
                                    <defs>
                                        <linearGradient id="plc-wave-fill" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#E7651A" stopOpacity="0.28" />
                                            <stop offset="100%" stopColor="#E7651A" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M 0 28 Q 18 10 34 22 T 68 14 T 98 20 T 120 8 L 120 38 L 0 38 Z"
                                        fill="url(#plc-wave-fill)"
                                    />
                                    <path
                                        d="M 0 28 Q 18 10 34 22 T 68 14 T 98 20 T 120 8"
                                        fill="none"
                                        stroke="#E7651A"
                                        strokeWidth="2"
                                    />
                                </svg>
                            </div>

                            {/* OEE Donut & I/O bars */}
                            <div className="rounded-xl border border-[#0B2340]/10 bg-[#F8FAFC] p-2 sm:p-2.5 flex items-center gap-2">
                                <div className="relative w-8 h-8 sm:w-9 sm:h-9 shrink-0">
                                    <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                                        <circle
                                            cx="18"
                                            cy="18"
                                            r="14"
                                            fill="none"
                                            stroke="rgba(11, 35, 64, 0.12)"
                                            strokeWidth="4"
                                        />
                                        <circle
                                            cx="18"
                                            cy="18"
                                            r="14"
                                            fill="none"
                                            stroke="#E7651A"
                                            strokeWidth="4"
                                            strokeDasharray="76 100"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </div>
                                <div className="flex-1 space-y-1.5">
                                    <div className="h-1.5 w-full rounded-full bg-[#0B2340]" />
                                    <div className="h-1.5 w-3/4 rounded-full bg-[#E7651A]/75" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Left floating mini schematic ring widget */}
            <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute left-2 top-24 z-20 w-20 h-20 rounded-xl border border-[#0B2340]/15 bg-white/95 backdrop-blur-md shadow-[0_14px_32px_rgba(11,35,64,0.12)] items-center justify-center"
                style={{ transform: 'perspective(800px) rotateY(16deg)' }}
            >
                <div className="w-10 h-10 rounded-full border-2 border-[#0B2340] border-t-[#E7651A] flex items-center justify-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#E7651A]" />
                </div>
            </motion.div>

            {/* Floating Card 1: Top-Right 99.9% Deterministic Control */}
            <motion.div
                initial={{ opacity: 0, x: 14, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="hidden min-[360px]:block absolute right-1 sm:right-2 top-1 sm:top-5 z-20 rounded-xl border border-[#0B2340]/12 bg-white/95 backdrop-blur-xl px-2.5 min-[420px]:px-3.5 sm:px-4 py-2 min-[420px]:py-3 sm:py-3.5 shadow-[0_18px_40px_-10px_rgba(11,35,64,0.14)] w-[138px] min-[420px]:w-[166px] sm:w-[205px]"
            >
                <p className="text-base min-[420px]:text-xl sm:text-[26px] font-black text-[#0B2340] leading-none tracking-tight">
                    99.9%
                </p>
                <p className="text-[9.5px] min-[420px]:text-[10.5px] sm:text-[11px] font-semibold text-[#E7651A] mt-1">
                    Deterministic Control
                </p>
                <div className="hidden min-[420px]:block mt-2 sm:mt-2.5 pt-2 border-t border-[#0B2340]/10 space-y-1">
                    <p className="text-[10px] sm:text-[10.5px] font-mono text-[#0B2340]/75">
                        IEC 61131-3 · PackML
                    </p>
                    <p className="text-[10px] sm:text-[10.5px] font-mono text-[#0B2340]/75">
                        OPC UA · PROFINET
                    </p>
                </div>
            </motion.div>

            {/* Floating Card 2: Bottom-Left PLC Scan Engine */}
            <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3 }}
                className="hidden min-[400px]:block absolute left-1 sm:left-6 bottom-20 min-[480px]:bottom-16 sm:bottom-9 z-20 rounded-xl border border-[#0B2340]/12 bg-white/95 backdrop-blur-xl px-2.5 min-[420px]:px-3 sm:px-4 py-2 min-[420px]:py-2.5 sm:py-3 shadow-[0_18px_40px_-10px_rgba(11,35,64,0.14)] w-[142px] min-[420px]:w-[156px] sm:w-[210px]"
            >
                <p className="text-[10.5px] min-[420px]:text-[11px] sm:text-xs font-bold text-[#0B2340] tracking-tight">
                    PLC Scan Engine
                </p>
                <div className="mt-1.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#FFF5EE] border border-[#E7651A]/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E7651A] animate-pulse" />
                    <span className="text-[9.5px] min-[420px]:text-[10px] font-semibold text-[#E7651A]">
                        Active
                    </span>
                </div>
                <p className="text-[9.5px] min-[420px]:text-[10px] sm:text-[10.5px] text-[#0B2340]/70 mt-1.5 sm:mt-2 truncate">
                    Monitoring I/O &amp; Interlocks...
                </p>
            </motion.div>

            {/* Floating Card 3: Bottom-Right CTA Card */}
            <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.4 }}
                className="absolute right-1 sm:right-2 bottom-1 sm:bottom-5 z-20 rounded-xl border border-[#0B2340]/12 bg-white/95 backdrop-blur-xl px-2.5 min-[420px]:px-3 sm:px-4 py-2.5 min-[420px]:py-3 sm:py-3.5 shadow-[0_18px_40px_-10px_rgba(11,35,64,0.14)] w-[164px] min-[420px]:w-[180px] sm:w-[238px]"
            >
                <p className="text-[11.5px] sm:text-[13px] font-bold text-[#0B2340] leading-snug">
                    Automate Your Operations
                </p>
                <p className="text-[10.5px] sm:text-[11px] text-[#0B2340]/70 mt-1 leading-relaxed">
                    Connect PLCs, HMIs, and LabVIEW seamlessly.
                </p>
                <Link
                    href="/book?service=plc-automation"
                    className="mt-2.5 sm:mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#E7651A] hover:bg-[#D05612] px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm transition-all group"
                >
                    <span>Start a Project</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </Link>
            </motion.div>
        </div>
    );
}

/**
 * Schematic SVG illustrations for the 4 feature cards styled strictly in
 * VEST logo colors: Deep Navy (#0B2340), Orange (#E7651A), and White (#FFFFFF).
 */
export function PlcSchematicIllustration({
    kind,
}: {
    kind: 'logic' | 'scada' | 'hybrid' | 'cabinets';
}) {
    if (kind === 'logic') {
        return (
            <svg viewBox="0 0 220 112" className="w-full h-24" aria-hidden="true">
                <rect
                    x="22"
                    y="10"
                    width="176"
                    height="92"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                    strokeWidth="1.2"
                />
                <line x1="22" y1="24" x2="198" y2="24" stroke="#E2E8F0" strokeWidth="1" />
                <circle cx="32" cy="17" r="2.5" fill="#E7651A" />
                <circle cx="40" cy="17" r="2.5" fill="#0B2340" />
                <circle cx="48" cy="17" r="2.5" fill="#94A3B8" />
                <rect x="36" y="34" width="38" height="16" rx="3" fill="#FFF5EE" stroke="#E7651A" strokeWidth="1.2" />
                <rect x="92" y="34" width="38" height="16" rx="3" fill="#F1F5F9" stroke="#0B2340" strokeWidth="1.2" />
                <rect x="148" y="34" width="36" height="16" rx="3" fill="#FFF5EE" stroke="#E7651A" strokeWidth="1.2" />
                <rect x="92" y="64" width="38" height="16" rx="3" fill="#F1F5F9" stroke="#0B2340" strokeWidth="1.2" />
                <rect x="148" y="76" width="36" height="16" rx="4" fill="#E7651A" stroke="#E7651A" strokeWidth="1.2" />
                <path d="M 74 42 L 92 42 M 130 42 L 148 42 M 111 50 L 111 64 M 130 72 L 148 84" stroke="#0B2340" strokeOpacity="0.65" strokeWidth="1.3" fill="none" />
            </svg>
        );
    }

    if (kind === 'scada') {
        return (
            <svg viewBox="0 0 220 112" className="w-full h-24" aria-hidden="true">
                <rect x="26" y="26" width="54" height="60" rx="6" fill="#FFFFFF" stroke="#0B2340" strokeWidth="1.4" />
                <rect x="34" y="34" width="22" height="18" rx="2" fill="#FFF5EE" stroke="#E7651A" strokeWidth="1.1" />
                <rect x="34" y="58" width="38" height="5" rx="2" fill="#0B2340" fillOpacity="0.2" />
                <rect x="34" y="68" width="28" height="5" rx="2" fill="#E7651A" fillOpacity="0.45" />
                <circle cx="67" cy="40" r="3" fill="#E7651A" />
                <path d="M 80 56 L 114 56 M 114 28 L 114 84 M 114 28 L 138 28 M 114 56 L 138 56 M 114 84 L 138 84" stroke="#0B2340" strokeOpacity="0.6" strokeWidth="1.4" fill="none" />
                <rect x="138" y="16" width="52" height="22" rx="4" fill="#FFFFFF" stroke="#0B2340" strokeWidth="1.2" />
                <rect x="144" y="21" width="16" height="12" rx="2" fill="#E2E8F0" />
                <rect x="138" y="45" width="52" height="22" rx="4" fill="#FFFFFF" stroke="#E7651A" strokeWidth="1.2" />
                <rect x="144" y="50" width="24" height="12" rx="2" fill="#FFF5EE" />
                <rect x="138" y="74" width="52" height="22" rx="4" fill="#FFFFFF" stroke="#0B2340" strokeWidth="1.2" />
                <rect x="144" y="79" width="20" height="12" rx="2" fill="#E2E8F0" />
            </svg>
        );
    }

    if (kind === 'hybrid') {
        return (
            <svg viewBox="0 0 220 112" className="w-full h-24" aria-hidden="true">
                <rect x="36" y="18" width="128" height="76" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 3" />
                <ellipse cx="64" cy="56" rx="18" ry="11" fill="#FFF5EE" stroke="#E7651A" strokeWidth="1.3" />
                <circle cx="64" cy="56" r="5" fill="#E7651A" />
                <circle cx="106" cy="56" r="16" fill="#F8FAFC" stroke="#0B2340" strokeWidth="1.3" />
                <circle cx="106" cy="56" r="6" fill="none" stroke="#E7651A" strokeWidth="1.3" />
                <path d="M 106 36 L 106 44 M 106 68 L 106 76 M 86 56 L 94 56 M 118 56 L 126 56" stroke="#0B2340" strokeWidth="1.3" />
                <path
                    d="M 146 44 C 140 44 136 40 136 35 C 136 30 140 26 145 26 C 147 21 153 18 159 20 C 165 20 170 25 170 31 C 175 31 178 35 178 39 C 178 42 175 44 171 44 Z"
                    fill="#F1F5F9"
                    stroke="#0B2340"
                    strokeWidth="1.3"
                />
                <rect x="142" y="56" width="34" height="24" rx="4" fill="#FFF5EE" stroke="#E7651A" strokeWidth="1.2" />
                <circle cx="159" cy="68" r="5" fill="#E7651A" />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 220 112" className="w-full h-24" aria-hidden="true">
            <rect x="26" y="14" width="144" height="78" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <line x1="26" y1="28" x2="170" y2="28" stroke="#E2E8F0" strokeWidth="1" />
            <circle cx="36" cy="21" r="2.2" fill="#E7651A" />
            <circle cx="44" cy="21" r="2.2" fill="#0B2340" />
            <rect x="38" y="36" width="54" height="44" rx="4" fill="#F8FAFC" stroke="#0B2340" strokeWidth="1.1" />
            <rect x="44" y="42" width="12" height="30" rx="2" fill="#FFF5EE" stroke="#E7651A" strokeWidth="1" />
            <rect x="60" y="42" width="12" height="30" rx="2" fill="#E2E8F0" stroke="#0B2340" strokeWidth="1" />
            <rect x="76" y="42" width="10" height="30" rx="2" fill="#FFF5EE" stroke="#E7651A" strokeWidth="1" />
            <rect x="102" y="38" width="56" height="22" rx="3" fill="#F1F5F9" />
            <rect x="130" y="58" width="52" height="38" rx="7" fill="#0B2340" stroke="#0B2340" strokeWidth="1.3" />
            <text
                x="156"
                y="81"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#E7651A"
                fontFamily="monospace"
            >
                {'</>'}
            </text>
        </svg>
    );
}
