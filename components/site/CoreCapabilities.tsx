"use client";
import React from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  MotionValue,
} from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import {
  Sparkles,
  Network,
  Rocket,
  Shield,
  Car,
  Zap,
  Activity,
  Wrench,
  LayoutDashboard,
  Lightbulb,
  Cpu,
  Radio,
  Thermometer,
  Gauge,
  Scale,
  Clock,
  ArrowUpRight,
} from "lucide-react";

const capabilitiesData = [
  {
    title: "Multifunction Modular I/O",
    category: "C-Series Modular DAQ",
    description:
      "All-in-one modular hardware combining high-precision analog inputs, analog outputs, digital channels, and counter/timers for automated test benches.",
    image: "/NI Modular DAQ Hardware Showcase.png",
    icon: Cpu,
    link: "https://www.ni.com/en/shop/hardware-portfolio/daq-sensor-io/multifunction-i-o.html",
  },
  {
    title: "PXIe & High-Speed USB DAQ",
    category: "High-Throughput Bus",
    description:
      "High-bandwidth data acquisition systems delivering multi-channel streaming, sub-nanosecond bus synchronization, and rapid validation.",
    image: "/NI PXIe and USB DAQ Hardware Showcase.png",
    icon: Zap,
    link: "https://www.ni.com/en/shop/hardware-portfolio/daq-sensor-io/voltage.html",
  },
  {
    title: "Data Acquisition Cards & PCIe",
    category: "Direct PC Interfacing",
    description:
      "Precision PCIe and PCI multifunction DAQ boards engineered for ultra-low latency signal acquisition and automated benchtop test execution.",
    image: "/National Instruments Data Acquisition Cards.png",
    icon: Activity,
    link: "https://www.ni.com/en/shop/hardware-portfolio/daq-sensor-io/digital-i-o.html",
  },
  {
    title: "DAQ Suite & SystemLink Explorer",
    category: "Software & Telemetry",
    description:
      "Unified measurement software environment integrating LabVIEW DAQmx drivers with SystemLink for centralized hardware health and data streaming.",
    image: "/NI Data Acquisition Suite with SystemLink Explorer.png",
    icon: Radio,
    link: "https://www.ni.com/en/shop/hardware-portfolio/daq-sensor-io/sound-vibration.html",
  },
  {
    title: "Industrial Signal Modules",
    category: "Sensors & Signal Conditioning",
    description:
      "Rugged C-Series conditioned modules for thermocouples, RTDs, strain gauges, IEPE accelerometer signals, and 4–20 mA industrial current loops.",
    image: "/NI Industrial Signal Modules Collection.png",
    icon: Thermometer,
    link: "https://www.ni.com/en/shop/hardware-portfolio/daq-sensor-io/temperature.html",
  },
  {
    title: "PXIe Modular Chassis Infrastructure",
    category: "Automated Test Chassis",
    description:
      "High-performance modular chassis providing integrated timing, power, and high-speed PCI Express backplane for complex multi-instrument ATE systems.",
    image: "/NI PXIe Modular Chassis Front View.png",
    icon: Gauge,
    link: "https://www.ni.com/en/shop/hardware-portfolio/daq-sensor-io/current.html",
  },
  {
    title: "DI-DAQ LabVIEW Measurement Setup",
    category: "Real-Time Test Station",
    description:
      "Complete real-time DAQ station seamlessly integrated with LabVIEW graphical programming for automated sensor acquisition, analysis, and custom reporting.",
    image: "/DI_DAQ LabVIEW Measurement Setup.png",
    icon: Scale,
    link: "https://www.ni.com/en/shop/hardware-portfolio/daq-sensor-io/strain-pressure-force.html",
  },
  {
    title: "FieldDAQ Rugged Modular DAQ",
    category: "Extreme Environment",
    description:
      "Dust and water-resistant IP67 modular DAQ devices designed for test cells, outdoor field measurements, and harsh industrial environments.",
    image: "/NI FieldDAQ Modular Data Acquisition System.png",
    icon: Shield,
    link: "https://www.ni.com/en/shop/hardware-portfolio/daq-sensor-io.html",
  },
];

export default function CoreCapabilities() {
  const firstRow = [capabilitiesData[0], capabilitiesData[1], capabilitiesData[2]];
  const secondRow = [capabilitiesData[3], capabilitiesData[4], capabilitiesData[5]];
  const thirdRow = [capabilitiesData[6], capabilitiesData[7], capabilitiesData[0]];

  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [-300, 1000]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [300, -1000]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [15, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.2, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [20, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-700, 500]),
    springConfig
  );

  return (
    <div
      ref={ref}
      className="h-auto py-12 sm:py-20 md:h-[300vh] md:pt-40 md:pb-40 overflow-hidden antialiased relative flex flex-col self-auto bg-white"
    >
      <Header />

      {/* ── MOBILE VIEW (< 768px): Clean 2-Cards-Per-Row Grid with NO 3D Effect ── */}
      <div className="block md:hidden w-full px-3.5 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-lg mx-auto">
          {capabilitiesData.map((cap, i) => (
            <MobileCapabilityCard capability={cap} key={`mobile-cap-${i}`} />
          ))}
        </div>
      </div>

      {/* ── DESKTOP VIEW (>= 768px): Original 3D Perspective Parallax Scroll ── */}
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className="hidden md:block [perspective:1000px]"
      >
        <motion.div
          className="flex flex-row-reverse space-x-reverse space-x-20 mb-[88px]"
        >
          {[...firstRow, ...firstRow, ...firstRow].map((cap, i) => (
            <CapabilityCard
              capability={cap}
              translate={translateX}
              key={`first-${i}`}
            />
          ))}
        </motion.div>
        <motion.div
          className="flex flex-row mb-[88px] space-x-20"
        >
          {[...secondRow, ...secondRow, ...secondRow].map((cap, i) => (
            <CapabilityCard
              capability={cap}
              translate={translateXReverse}
              key={`second-${i}`}
            />
          ))}
        </motion.div>
        <motion.div
          className="flex flex-row-reverse space-x-reverse space-x-20"
        >
          {[...thirdRow, ...thirdRow, ...thirdRow].map((cap, i) => (
            <CapabilityCard
              capability={cap}
              translate={translateX}
              key={`third-${i}`}
            />
          ))}
        </motion.div>
      </motion.div>
      <style jsx global>{`
        @keyframes gradient {
          to {
            background-position: 200% center;
          }
        }
      `}</style>
    </div>
  );
}

export const Header = () => {
  return (
    <div
      className="max-w-7xl relative mx-auto py-10 md:py-40 px-4 sm:px-6 md:pl-[15vh] w-full left-0 top-0 mb-6 md:mb-[55px]"
      style={{ paddingTop: "1vh" }}
    >
      <SectionHeader
        title={<>NI MEASUREMENT<br />& DAQ MODULES</>}
        description="Explore National Instruments C-Series modular hardware for precision voltage, temperature, sound, vibration, current, strain, and digital I/O."
      />

      {/* Meta row */}
      <div
        className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] sm:text-[11px] uppercase text-slate-400 font-bold tracking-[0.2em] sm:tracking-[0.28em] mt-6 sm:mt-10"
      >
        <span className="flex items-center gap-2">
          <span>C-SERIES I/O</span>
          <span aria-hidden className="w-1 h-1 rounded-full bg-[#f97316]" />
        </span>
        <span className="flex items-center gap-2">
          <span>SENSOR CONDITIONING</span>
          <span aria-hidden className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#f97316]" />
        </span>
        <span className="flex items-center gap-2">
          <span>LABVIEW & DAQMX</span>
        </span>
      </div>
    </div>
  );
};

export const MobileCapabilityCard = ({
  capability,
}: {
  capability: {
    title: string;
    category?: string;
    description: string;
    image: string;
    icon: React.ElementType;
    link?: string;
  };
}) => {
  return (
    <a
      href={capability.link || "https://www.ni.com/en/shop/hardware-portfolio/daq-sensor-io.html"}
      target="_blank"
      rel="noopener noreferrer"
      className="group/product h-[225px] sm:h-[250px] relative w-full overflow-hidden rounded-[18px] bg-[#07172A] border border-slate-700/60 p-3 sm:p-4 flex flex-col justify-end block text-left shadow-md active:scale-[0.98] transition-transform"
    >
      {/* Background Hardware Image with Dark Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={capability.image}
          alt={capability.title}
          fill
          sizes="(max-width: 768px) 50vw, 384px"
          className="object-cover"
        />
        {/* Deep multi-stage gradient overlay for high contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07172A] via-[#0B2340]/85 via-50% to-black/35" />
      </div>

      {/* Bottom Content Area */}
      <div className="relative z-10">
        <h3 className="text-[13px] sm:text-[14.5px] font-black text-white leading-snug mb-1 line-clamp-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          {capability.title}
        </h3>
        <p className="text-[10px] sm:text-[11px] font-medium text-slate-200/90 leading-tight line-clamp-2 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
          {capability.description}
        </p>
      </div>
    </a>
  );
};

export const CapabilityCard = ({
  capability,
  translate,
}: {
  capability: {
    title: string;
    category?: string;
    description: string;
    image: string;
    icon: React.ElementType;
    link?: string;
  };
  translate: MotionValue<number>;
}) => {
  const containerRef = React.useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = React.useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 300 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    // Offset by half of cursor width/height to center it (approx 50px width, 20px height)
    mouseX.set(e.clientX - rect.left - 50);
    mouseY.set(e.clientY - rect.top - 20);
  };

  return (
    <motion.a
      href={capability.link || "https://www.ni.com/en/shop/hardware-portfolio/daq-sensor-io.html"}
      target="_blank"
      rel="noopener noreferrer"
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      style={{
        x: translate,
        boxShadow:
          "0 30px 80px -30px rgba(0,0,0,0.3), 0 0 0 1px rgba(231,101,26,0.25), inset 0 1px 0 rgba(255,255,255,0.3)",
      }}
      whileHover={{
        y: -16,
      }}
      className="group/product h-80 w-[22rem] sm:h-[22rem] sm:w-[23rem] relative flex-shrink-0 overflow-hidden rounded-[24px] bg-[#07172A] border border-slate-700/60 p-7 flex flex-col justify-end cursor-none block text-left"
    >
      {/* Background Hardware Image with Dark Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={capability.image}
          alt={capability.title}
          fill
          sizes="(max-width: 768px) 100vw, 384px"
          className="object-cover transition-transform duration-700 ease-out group-hover/product:scale-108"
        />
        {/* Dynamic gradient overlay that deepens on hover to provide contrast for details */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07172A]/90 via-[#0B2340]/40 via-40% to-transparent group-hover/product:from-[#07172A] group-hover/product:via-[#0B2340]/85 group-hover/product:to-black/30 transition-all duration-500" />
        {/* Subtle orange accent glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#E7651A]/25 via-transparent to-transparent opacity-0 group-hover/product:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Bottom Content Area: Title anchored at bottom, details slide up on hover */}
      <div className="relative z-10 transition-transform duration-500 ease-out translate-y-[68px] group-hover/product:translate-y-0">
        <h2 className="text-xl sm:text-[22px] font-black text-white leading-tight mb-2 group-hover/product:text-[#FFA066] transition-colors drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
          {capability.title}
        </h2>
        <div className="h-[68px] opacity-0 group-hover/product:opacity-100 transition-opacity duration-500 ease-out delay-75">
          <p className="text-xs sm:text-[13px] font-medium text-slate-200/95 leading-relaxed line-clamp-3 drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
            {capability.description}
          </p>
        </div>
      </div>

      {/* Custom Floating Cursor: View only */}
      <motion.div
        className="pointer-events-none absolute left-0 top-0 z-50 flex h-9 px-4 items-center justify-center rounded-full bg-[#E7651A] text-white shadow-2xl whitespace-nowrap"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: isHovered ? 1 : 0,
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <span className="font-bold text-[11px] uppercase tracking-wider">
          View
        </span>
      </motion.div>
    </motion.a>
  );
};