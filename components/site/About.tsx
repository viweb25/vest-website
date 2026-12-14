'use client';

import { useEffect, useRef, useState } from "react";
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import { SectionHeader } from "@/components/ui/section-header";
import Link from "next/link";
import { ArrowUpRight, Play, Pause, Volume2, VolumeX, Layers, Cpu, CircuitBoard, Activity, Sparkles } from "lucide-react";
import React from "react";
import AboutRobotSurroundingText from "@/components/animations/AboutRobotSurroundingText";

export default function AboutAlpha() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [spotlightArmed, setSpotlightArmed] = useState(false);
  const [loadScene, setLoadScene] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  useEffect(() => {
    // 1. Warm up the 3D runtime eagerly in the background on first scroll or touch
    const startWarmUp = () => {
      setLoadScene(true);
      cleanupListeners();
    };

    const cleanupListeners = () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", startWarmUp);
        window.removeEventListener("pointerdown", startWarmUp);
        window.removeEventListener("touchstart", startWarmUp);
      }
    };

    if (typeof window !== "undefined") {
      if (window.scrollY > 10) {
        setLoadScene(true);
      } else {
        window.addEventListener("scroll", startWarmUp, { passive: true });
        window.addEventListener("pointerdown", startWarmUp, { passive: true });
        window.addEventListener("touchstart", startWarmUp, { passive: true });
      }
    }

    // 2. IntersectionObserver for Spotlight + fallback scene loading
    if (!sectionRef.current) return;
    const el = sectionRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
            setSpotlightArmed(true);
            setLoadScene(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: [0, 0.15, 0.3, 0.5] }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cleanupListeners();
    };
  }, []);

  return (
    <Card ref={sectionRef} className="w-full h-full min-h-full rounded-none border-0 bg-[#050a15] relative overflow-hidden flex flex-col">
      {spotlightArmed && (
        <Spotlight
          key="spotlight-armed"
          className="-top-40 left-0 md:left-60 md:-top-20"
          fill="white"
        />
      )}

      <div className="flex flex-col md:flex-row flex-1 w-full max-w-[1440px] mx-auto items-center">
        <div className="w-full md:w-[54%] lg:w-[55%] relative z-10 flex flex-col justify-center pt-20 pb-12 md:pt-20 md:pb-14 items-center md:items-start px-6 md:pl-12 lg:pl-16 md:pr-6 pointer-events-none">
          <div className="w-full max-w-2xl 2xl:max-w-3xl">
            <SectionHeader
              dark
              smallTitle
              className="mb-3 sm:mb-4"
              titleClassName="!text-[clamp(1.45rem,2.4vw,2.35rem)] !leading-[1.12] !mb-3"
              title={
                <span className="flex flex-col gap-1 sm:gap-1.5">
                  <span>ENGINEERING INTELLIGENT FUTURES</span>
                  <span>TECHNOLOGY.</span>
                </span>
              }
              description="VEST Innovations delivers advanced engineering, industrial automation, software, AI, cloud, and digital solutions designed to improve productivity, reliability, quality, and operational efficiency."
            />

            <div className="grid grid-cols-2 gap-x-6 gap-y-3.5 sm:gap-y-4 my-4 sm:my-5">
              <div className="flex flex-col gap-0.5">
                <span className="text-2xl lg:text-3xl font-bold text-white tracking-tight">5</span>
                <span className="text-[11px] uppercase tracking-wider text-white/80 font-mono mt-0.5">Markets Served</span>
                <span className="text-[10px] uppercase tracking-wider text-white/50 font-mono">INDIA, USA, CANADA, MEXICO, EUROPE</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-2xl lg:text-3xl font-bold text-white tracking-tight">4</span>
                <span className="text-[11px] uppercase tracking-wider text-white/80 font-mono mt-0.5">Core Capability Areas</span>
                <span className="text-[10px] uppercase tracking-wider text-white/50 font-mono">ENGINEERING, AUTOMATION, AI, DIGITAL</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-2xl lg:text-3xl font-bold text-white tracking-tight">4+</span>
                <span className="text-[11px] uppercase tracking-wider text-white/80 font-mono mt-0.5">Projects Delivered</span>
                <span className="text-[10px] uppercase tracking-wider text-white/50 font-mono">ACROSS INDUSTRIES</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-2xl lg:text-3xl font-bold text-white tracking-tight">8+</span>
                <span className="text-[11px] uppercase tracking-wider text-white/80 font-mono mt-0.5">Years of Engineering Excellence</span>
                <span className="text-[10px] uppercase tracking-wider text-white/50 font-mono">DRIVING INNOVATION</span>
              </div>
            </div>

            <p className="md:hidden font-mono text-[clamp(0.75rem,0.95vw,0.88rem)] font-medium leading-relaxed max-w-2xl mb-4 sm:mb-5 text-white/70">
              From concept to commissioning, we deliver end-to-end solutions with domain expertise, cutting-edge technology, and a customer-first approach for industries worldwide.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-4 sm:mt-5 pointer-events-auto">
              <Link href="/contact" className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-none font-extrabold text-xs tracking-[0.12em] uppercase bg-transparent text-white border-1.5 border-white hover:border-[#E7651A] hover:text-[#E7651A] hover:bg-transparent transition-colors group">
                <span>DISCUSS YOUR PROJECT</span>
                <ArrowUpRight className="w-4 h-4 text-white group-hover:text-[#E7651A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>
              <Link href="#overview" className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-none font-extrabold text-xs tracking-[0.12em] uppercase border-1.5 border-white text-white hover:border-[#E7651A] hover:text-[#E7651A] hover:bg-transparent transition-colors group">
                <span>WATCH OVERVIEW</span>
                <Play className="w-3.5 h-3.5 fill-current group-hover:text-[#E7651A]" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: LabVIEW Video Showcase */}
        <div className="hidden md:flex flex-col w-full md:w-[46%] lg:w-[45%] relative z-10 pointer-events-auto items-center justify-center pt-16 pb-10 pr-6 md:pr-10 lg:pr-16 pl-2">
          <div className="relative w-full max-w-[580px] group">
            {/* Subtle VEST Orange & Navy Ambient Glow */}
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#E7651A]/20 via-[#0B2340]/25 to-transparent blur-2xl opacity-75 pointer-events-none" />

            <div
              onClick={togglePlay}
              className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-[#07101f] shadow-[0_24px_60px_rgba(0,0,0,0.65)] cursor-pointer select-none"
            >
              <video
                ref={videoRef}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full h-full object-cover"
              >
                <source src="/video-project-1.mp4" type="video/mp4" />
                <source src="/Video%20Project%201.mp4" type="video/mp4" />
              </video>

              {/* Subtle Top Badge */}
              <div className="absolute top-3.5 left-3.5 z-20 pointer-events-none">
                <div className="inline-flex items-center gap-2 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E7651A] animate-pulse" />
                  <span>LabVIEW Showcase</span>
                </div>
              </div>

              {/* Center Play / Pause Overlay */}
              <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 border border-white/25 backdrop-blur-md ${
                    isPlaying
                      ? "opacity-0 group-hover:opacity-100 bg-black/55 text-white"
                      : "opacity-100 bg-[#E7651A] text-white scale-105"
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 fill-white" />
                  ) : (
                    <Play className="w-5 h-5 fill-white translate-x-0.5" />
                  )}
                </div>
              </div>

              {/* Bottom Controls & Caption */}
              <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3 text-white">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E7651A]">
                    Automated Test &amp; Measurement
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-white truncate">
                    LabVIEW &amp; NI Hardware Engineering
                  </p>
                </div>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="shrink-0 w-8 h-8 rounded-full bg-white/15 hover:bg-[#E7651A] text-white flex items-center justify-center transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <p className="font-mono text-[clamp(0.75rem,0.95vw,0.88rem)] font-medium leading-relaxed max-w-[580px] w-full mt-5 text-white/75">
            From concept to commissioning, we deliver end-to-end solutions with domain expertise, cutting-edge technology, and a customer-first approach for industries worldwide.
          </p>
        </div>
      </div>
    </Card>
  );
}