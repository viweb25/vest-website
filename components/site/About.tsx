'use client';

import { useEffect, useRef, useState } from "react";
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import { SectionHeader } from "@/components/ui/section-header";
import Link from "next/link";
import { ArrowUpRight, Play, Layers, Cpu, CircuitBoard, Activity, Sparkles } from "lucide-react";
import React from "react";
import AboutRobotSurroundingText from "@/components/animations/AboutRobotSurroundingText";

export default function AboutAlpha() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [spotlightArmed, setSpotlightArmed] = useState(false);
  const [loadScene, setLoadScene] = useState(false);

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
    <Card ref={sectionRef} className="w-full min-h-screen rounded-none border-0 bg-[#050a15] relative overflow-hidden flex flex-col">
      {spotlightArmed && (
        <Spotlight
          key="spotlight-armed"
          className="-top-40 left-0 md:left-60 md:-top-20"
          fill="white"
        />
      )}

      <div className="flex flex-col md:flex-row flex-1 w-full max-w-[1440px] mx-auto">
        <div className="w-full md:w-[55%] lg:w-7/12 relative z-10 flex flex-col justify-start pt-20 md:pt-20 lg:pt-16 pb-12 items-center md:items-start px-6 md:px-12 lg:px-16 pointer-events-none">
          <div className="w-full max-w-2xl 2xl:max-w-3xl">
            <SectionHeader
              dark
              smallTitle
              className="mb-6"
              titleClassName="!text-[clamp(1.5rem,2.5vw,2.5rem)] !leading-[1.14] !mb-5"
              title={
                <span className="flex flex-col gap-1.5 sm:gap-2">
                  <span>ENGINEERING INTELLIGENT FUTURES</span>
                  <span>TECHNOLOGY.</span>
                </span>
              }
              description="VEST Innovations delivers advanced engineering, industrial automation, software, AI, cloud, and digital solutions designed to improve productivity, reliability, quality, and operational efficiency."
            />

            <div className="grid grid-cols-2 gap-x-6 gap-y-6 my-6">
              <div className="flex flex-col gap-1">
                <span className="text-3xl lg:text-4xl font-bold text-white tracking-tight">5</span>
                <span className="text-[11px] uppercase tracking-wider text-white/80 font-mono mt-1">Markets Served</span>
                <span className="text-[10px] uppercase tracking-wider text-white/50 font-mono">INDIA, USA, CANADA, MEXICO, EUROPE</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl lg:text-4xl font-bold text-white tracking-tight">4</span>
                <span className="text-[11px] uppercase tracking-wider text-white/80 font-mono mt-1">Core Capability Areas</span>
                <span className="text-[10px] uppercase tracking-wider text-white/50 font-mono">ENGINEERING, AUTOMATION, AI, DIGITAL</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl lg:text-4xl font-bold text-white tracking-tight">4+</span>
                <span className="text-[11px] uppercase tracking-wider text-white/80 font-mono mt-1">Projects Delivered</span>
                <span className="text-[10px] uppercase tracking-wider text-white/50 font-mono">ACROSS INDUSTRIES</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl lg:text-4xl font-bold text-white tracking-tight">8+</span>
                <span className="text-[11px] uppercase tracking-wider text-white/80 font-mono mt-1">Years of Engineering Excellence</span>
                <span className="text-[10px] uppercase tracking-wider text-white/50 font-mono">DRIVING INNOVATION</span>
              </div>
            </div>

            <p className="font-mono text-[clamp(0.75rem,1vw,0.9rem)] font-medium leading-relaxed max-w-2xl mb-6 text-white/70">
              From concept to commissioning, we deliver end-to-end solutions with domain expertise, cutting-edge technology, and a customer-first approach for industries worldwide.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-6 pointer-events-auto">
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

        {/* <div className="w-full md:w-[45%] lg:w-5/12 relative pointer-events-auto h-[50vh] md:h-auto md:min-h-full">
          
          {loadScene && (
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          )}
        </div> */}
      </div>
    </Card>
  );
}