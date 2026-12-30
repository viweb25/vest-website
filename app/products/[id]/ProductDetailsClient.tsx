"use client";

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { Check, Activity, ShieldCheck, Zap, ArrowRight, ArrowUpRight, Layers, Sliders, Globe, Cpu, Boxes } from 'lucide-react';
import ProductConsultationModal from '@/components/products/ProductConsultationModal';
import { trackProductInteraction } from '@/lib/analytics';

const getProductData = (id: string) => {
  const allProducts = [
    {
      id: "compactdaq",
      title: "CompactDAQ",
      type: "Modular Data Acquisition System",
      category: "Hardware & DAQ",
      status: "Available",
      maker: "VEST Innovations",
      lead: "What Is CompactDAQ?\n\nCompactDAQ systems collect and deliver the data validation you need to meet test requirements at any distance, in any environment. These portable, customizable solutions—made of data acquisition modules that can synchronize measurements across a network—help you digitize data closer to sensors, minimizing noise and simplifying cabling in the field.",
      features: [
        "Easy Sensor Connectivity (Any Physical Sensor)",
        "Compact, Rugged Design (50 g Shock, -40°C to 70°C)",
        "Hot-Swappable C-Series I/O Modules",
        "Up to 1 MS/s per channel sampling",
        "Analog Input / Output (Voltage & Current)",
        "Thermocouple, RTD & Strain Gauge Support",
        "USB, Ethernet & TSN Network Synchronization",
        "Benchtop & Distributed DAQ Architecture"
      ],
      primaryCta: { label: "Request a CompactDAQ Quote", href: "/book" },
      secondaryCta: { label: "Schedule Technical Consultation", href: "/contact" },
      imageSubtitle: "MODULAR DATA ACQUISITION PLATFORM",
      imageMock: (
        <img
          src="/CompactDAQ and LabVIEW Monitoring Setup.png"
          alt="CompactDAQ"
          className="w-full h-full object-contain object-center"
        />
      )
    },
    {
      id: "compactrio",
      title: "CompactRIO",
      type: "Embedded Real-Time Controller & FPGA",
      category: "Embedded & Control",
      status: "Available",
      maker: "VEST Innovations",
      lead: "What Is CompactRIO?\n\nNI CompactRIO systems provide high-performance processing capabilities, sensor-specific conditioned I/O, and a closely integrated software toolchain that make them ideal for Industrial Internet of Things, monitoring, and control applications. The real-time processor offers reliable, predictable behavior, while the FPGA excels at smaller tasks that require high-speed logic and precise timing.",
      features: [
        "Deterministic NI Linux Real-Time OS",
        "User-Programmable Xilinx FPGA for Hardware-Timed Logic",
        "Flexible Development with LabVIEW Real-Time & FPGA",
        "Long-Term Autonomous Field Data Acquisition & Logging",
        "Combined High-Speed DAQ and Closed-Loop Control",
        "Open, Secure Platform with Industrial IoT & C/C++ Stacks",
        "Hot-Swappable C Series Conditioned I/O Modules",
        "Rugged Industrial Temperature: -40 °C to 70 °C, 50 g Shock"
      ],
      primaryCta: { label: "Request a CompactRIO Quote", href: "/book" },
      secondaryCta: { label: "Schedule Technical Consultation", href: "/contact" },
      imageSubtitle: "DISTRIBUTED MEASUREMENT & CONTROL",
      imageMock: (
        <img
          src="/CompactRIO with LabVIEW Real-Time Control.png"
          alt="CompactRIO"
          className="w-full h-full object-contain object-center"
        />
      )
    },
    {
      id: "pxi",
      title: "PXI",
      type: "High-Speed Automated Test Chassis",
      category: "High-Performance Test",
      status: "Available",
      maker: "VEST Innovations",
      lead: "What Is PXI?\n\nPXI is an advanced test and measurement platform built for automation that combines hardware and software components to tackle complex device testing efficiently, so that engineers can take their first measurement in seconds and transition to automation within the same system. Renowned for its flexibility and reliability, engineers use this platform to build high-performance, mixed-measurement systems for validation and production test.",
      features: [
        "Flexible and Scalable Architecture (2 to 18 Slots)",
        "High-Performance PCI Express Backplane Throughput",
        "Sub-Nanosecond Clock Synchronization & Triggering",
        "Software-Defined with LabVIEW+ Suite & Python",
        "Instant Interactive Measurements with InstrumentStudio™",
        "Over 600 Modular Instruments from DC to mmWave",
        "Embedded & Remote High-Power Controller Options",
        "Open Industry Standard with 1,500+ Ecosystem Products"
      ],
      primaryCta: { label: "Request a PXI System Quote", href: "/book" },
      secondaryCta: { label: "Schedule Technical Consultation", href: "/contact" },
      imageSubtitle: "HIGH-PERFORMANCE TEST ARCHITECTURE",
      imageMock: (
        <img
          src="/PXI Test System LabVIEW Dashboard.png"
          alt="PXI"
          className="w-full h-full object-contain object-center"
        />
      )
    },
    {
      id: "labview-suite",
      title: "LabVIEW+ Suite",
      type: "Automated Test System Development Software",
      category: "Engineering Software",
      status: "Available",
      maker: "VEST Innovations",
      lead: "A unified software bundle combining LabVIEW, TestStand, DIAdem, and specialized instrument drivers for rapid design, automated sequencing, and deep data analytics across engineering workflows.",
      features: [
        "LabVIEW Professional Development Environment",
        "NI TestStand Automated Test Sequencer",
        "DIAdem Big Test Data Post-Processing",
        "Seamless Multi-Vendor Hardware Drivers",
        "Custom Engineering HMI Dashboard Controls",
        "Automated Report Generation (PDF, Excel, TDMS)",
        "Source Code Control & CI/CD Integration",
        "Native Python, MATLAB & C/C++ Interop"
      ],
      primaryCta: { label: "Request a LabVIEW+ License", href: "/book" },
      secondaryCta: { label: "Schedule Technical Consultation", href: "/contact" },
      imageSubtitle: "AUTOMATED TEST DEVELOPMENT SUITE",
      imageMock: (
        <img
          src="/Lab Monitor_ Reflective Lab Workspace.png"
          alt="LabVIEW+ Suite"
          className="w-full h-full object-contain object-center"
        />
      )
    },
    {
      id: "teststand",
      title: "NI TestStand",
      type: "Automated Test Executive Software",
      category: "Test & Execution Platform",
      status: "Available",
      maker: "VEST Innovations",
      lead: "Automated Test Management & Execution Platform\n\nNI TestStand is a powerful test management software platform designed to develop, execute, and manage automated test sequences for industrial, automotive, and electronic testing applications. It enables engineers to automate complex test procedures, integrate multiple hardware and software components, monitor test execution, and generate detailed test reports.\n\nOur NI TestStand solutions help organizations improve testing efficiency, ensure repeatability, reduce manual intervention, and maintain consistent test quality.",
      features: [
        "Automated Test Sequence Development",
        "Real-Time Test Execution & Monitoring",
        "LabVIEW, C/CVI, IVI & VISA Integration",
        "Upper & Lower Limit Evaluation",
        "Test Failure & Recovery Handling",
        "Automated Pass/Fail Test Reporting",
        "Reusable Modular Test Sequences"
      ],
      primaryCta: { label: "Request a TestStand Consultation", href: "/book?product=teststand" },
      secondaryCta: { label: "Schedule Technical Consultation", href: "/book?product=teststand" },
      imageSubtitle: "RELIABLE TESTING. SMARTER AUTOMATION. BETTER QUALITY.",
      imageMock: (
        <img
          src="/NI TestStand Laptop Workstation.png"
          alt="NI TestStand Automated Test Management & Execution Platform Workstation"
          className="w-full h-full object-cover object-center"
        />
      )
    },
    {
      id: "cellpulse-eol",
      title: "CellPulse EOL",
      type: "Battery Cell Automated Test Equipment",
      category: "EV & Energy Storage ATE",
      status: "Available",
      maker: "VEST Innovations",
      lead: "High-Throughput End-of-Line Verification for EV & Energy Storage Cells\n\nCellPulse EOL is a custom-engineered automated validation workstation built by VEST Innovations on NI DAQ hardware and LabVIEW sequencing. Designed for gigafactories, module pack lines, and R&D qualification labs, it executes rapid Open-Circuit Voltage (OCV), four-wire Kelvin AC/DC internal resistance (IR), and high-voltage insulation screening before grading and serializing every battery cell for dispatch or pack assembly.",
      features: [
        "High-Precision Microvolt OCV Screening",
        "4-Wire Kelvin AC-IR & DC-IR Measurement",
        "High-Voltage Sidewall Insulation & HiPot Check",
        "Interchangeable Cylindrical, Prismatic & Pouch Fixtures",
        "Multi-Bin Voltage & Resistance Grade Sorting",
        "Integrated 1D/2D Barcode Serial Traceability",
        "LabVIEW & NI TestStand Deterministic Sequencing",
        "SQL, TDMS & Factory MES Telemetry Sync"
      ],
      primaryCta: { label: "Request a CellPulse EOL Quote", href: "/book?product=cellpulse-eol" },
      secondaryCta: { label: "Schedule ATE Consultation", href: "/book?product=cellpulse-eol" },
      imageSubtitle: "BATTERY CELL END-OF-LINE VALIDATION PLATFORM",
      imageMock: (
        <img
          src="/CellPulse EOL Battery Validation Bench.jpg"
          alt="CellPulse EOL Automated Battery Cell Validation Bench by VEST Innovations"
          className="w-full h-full object-contain object-center"
        />
      )
    },
    {
      id: "ai-vision-tester",
      title: "AI Vision PCB Tester",
      type: "AI Machine Vision Inspection ATE",
      category: "Optical & AI Vision ATE",
      status: "Available",
      maker: "VEST Innovations",
      lead: "Automated Optical & AI Defect Screening for Populated Circuit Boards\n\nBuilt by VEST Innovations on industrial cameras, enclosed LED illumination, and LabVIEW vision pipelines, the AI Vision PCB Tester checks component presence, polarity orientation, markings, and solder defects across high-mix and high-volume SMT and mixed-technology assemblies before enclosure integration.",
      features: [
        "Enclosed Anti-Glare Brushed Aluminum Inspection Bay",
        "Programmable Multi-Angle Ring LED Illumination",
        "Component Presence, Skew & Tombstone Screening",
        "Diode Polarity & IC Pin-1 Orientation Verification",
        "Solder Joint & Fine-Pitch Lead Inspection",
        "1D/2D Barcode Serial Binding & Recipe Switching",
        "Annotated Defect Crop Image Archiving",
        "SMEMA Conveyor & Plant MES Database Integration"
      ],
      primaryCta: { label: "Request an AI Vision Quote", href: "/book?product=ai-vision-tester" },
      secondaryCta: { label: "Schedule Vision ATE Consultation", href: "/book?product=ai-vision-tester" },
      imageSubtitle: "AUTOMATED AI VISION PCB INSPECTION",
      imageMock: (
        <img
          src="/ai-vision-pcb-inspection-station.jpg"
          alt="AI Vision PCB Inspection Tester evaluating an assembled circuit board by VEST Innovations"
          className="w-full h-full object-cover object-center"
        />
      )
    },
    {
      id: "ecu-functional-tester",
      title: "ECU Functional Tester",
      type: "Black-Box Automotive & EV Control ATE",
      category: "Automotive & EV Testing",
      status: "Available",
      maker: "VEST Innovations",
      lead: "Post-Enclosure Validation for Automotive & EV Electronic Control Units\n\nEngineered by VEST Innovations using NI PXI/CompactDAQ instrumentation, protective relay matrices, and NI TestStand sequencing, the ECU Functional Tester interfaces directly through sealed production connectors to emulate vehicle sensors, validate CAN/CAN-FD/LIN communication, apply real electrical loads, and test fault recovery.",
      features: [
        "Sealed Connector Black-Box Functional Validation",
        "BMS, VCU, MCU, DC-DC & Engine ECU Compatibility",
        "Analog, Digital & PWM Sensor Input Simulation",
        "CAN, CAN-FD, LIN, RS422 & SENT Bus Verification",
        "Short-to-Battery, Short-to-Ground & Open-Line Faults",
        "Representative Inductive & Resistive Load Switching",
        "Single-DUT Fixture & Parallel Multi-Cavity Racks",
        "NI TestStand & LabVIEW MES Pass/Fail Traceability"
      ],
      primaryCta: { label: "Request an ECU Tester Quote", href: "/book?product=ecu-functional-tester" },
      secondaryCta: { label: "Schedule ECU ATE Consultation", href: "/book?product=ecu-functional-tester" },
      imageSubtitle: "SEALED ECU BLACK-BOX VALIDATION",
      imageMock: (
        <img
          src="/automotive-ecu-functional-tester-rack.jpg"
          alt="ECU Functional Tester rack connected to a sealed automotive control module by VEST Innovations"
          className="w-full h-full object-cover object-center"
        />
      )
    },
    {
      id: "end-of-line-tester",
      title: "End-of-Line (EOL) Tester",
      type: "Production Bed-of-Nails & Functional ATE",
      category: "Production Line ATE",
      status: "Available",
      maker: "VEST Innovations",
      lead: "Final Electrical Probing, Flashing & Traceability Prior to Dispatch\n\nDesigned by VEST Innovations for electronics assembly floors, the End-of-Line (EOL) Tester pairs pneumatic spring-pin bed-of-nails fixtures with isolated NI measurement hardware and NI TestStand automation to run unpowered short checks, bootloader programming, functional I/O tests, and pass-only serialization.",
      features: [
        "Pneumatic Spring-Loaded Pin Bed-of-Nails Fixtures",
        "Unpowered Short & Open Rail Safety Pre-Checks",
        "Integrated JTAG, SWD & Bus Bootloader Flashing",
        "Voltage, Current, PWM & Analog Tolerance Verification",
        "Interlocked Enclosure & Two-Hand Start Protection",
        "Quick-Change Auto-ID Cassette Tooling Options",
        "Multi-UP Panel Parallel Testing for High JPH Lines",
        "Automated Barcode Printing & SQL/MES Sync"
      ],
      primaryCta: { label: "Request an EOL Tester Quote", href: "/book?product=end-of-line-tester" },
      secondaryCta: { label: "Schedule EOL ATE Consultation", href: "/book?product=end-of-line-tester" },
      imageSubtitle: "FINAL PRODUCTION VERIFICATION STATION",
      imageMock: (
        <img
          src="/pcba-end-of-line-eol-test-station.jpg"
          alt="End-of-Line PCBA spring-pin test station by VEST Innovations"
          className="w-full h-full object-cover object-center"
        />
      )
    },
    {
      id: "radio-frequency-tester",
      title: "Radio Frequency (RF) Tester",
      type: "Shielded Wireless & Telematics ATE",
      category: "RF & Wireless ATE",
      status: "Available",
      maker: "VEST Innovations",
      lead: "Isolated Chamber Validation for Wireless Modules & Telematics Hardware\n\nBuilt by VEST Innovations around gasketed RF-shielded enclosures, pyramidal internal absorbers, and precision coaxial instrumentation, the Radio Frequency (RF) Tester eliminates factory wireless interference so transmit power, receiver sensitivity, and functional DC checks stay repeatable across production shifts.",
      features: [
        "Machined RF-Shielded Test Enclosure with Gaskets",
        "Pyramidal RF Absorber Cavity Damping",
        "Filtered DC Power, CAN, USB & Ethernet Bulkheads",
        "Low-Loss SMA Coaxial & Near-Field Antenna Coupling",
        "Multi-Port RF Path Switching (GNSS, Cellular, BLE, Wi-Fi)",
        "Unified DC Power-Up & Wireless Link Test Sequences",
        "Manual Benchtop Latch & Pneumatic Lid Formats",
        "LabVIEW Automated Trace Logging & Serialization"
      ],
      primaryCta: { label: "Request an RF Tester Quote", href: "/book?product=radio-frequency-tester" },
      secondaryCta: { label: "Schedule RF ATE Consultation", href: "/book?product=radio-frequency-tester" },
      imageSubtitle: "SHIELDED RF & WIRELESS VALIDATION",
      imageMock: (
        <img
          src="/shielded-rf-test-chamber-ate.jpg"
          alt="Shielded Radio Frequency RF test chamber and analyzer setup by VEST Innovations"
          className="w-full h-full object-cover object-center"
        />
      )
    },
    {
      id: "vehicle-test-bench",
      title: "Vehicle Test Bench",
      type: "Automotive Subsystem Integration & HIL Rig",
      category: "Lab & HIL Validation",
      status: "Available",
      maker: "VEST Innovations",
      lead: "Full Vehicle-Harness Integration Inside an Accessible Laboratory Rig\n\nEngineered by VEST Innovations on modular T-slot aluminum framing, vehicle-grade wiring looms, DIN signal breakouts, and lower-bay programmable DC power racks, the Vehicle Test Bench lets automotive and EV R&D teams test interconnected ECUs, harnesses, and loads together without a prototype chassis.",
      features: [
        "Modular T-Slot Aluminum Mobile Integration Frame",
        "Authentic OEM Vehicle Wiring Loom & Connector Layout",
        "Front-Panel DIN Terminal & Banana Jack Breakouts",
        "Lower-Bay Programmable DC Supply & Load Banks",
        "Fused Protection, Toggle Faults & Emergency Stop",
        "Multi-Module CAN, CAN-FD & LIN Bus Tap Ports",
        "Open Lab Debug & Scripted Regression Modes",
        "Expandable Harness Plates for Platform Updates"
      ],
      primaryCta: { label: "Request a Test Bench Quote", href: "/book?product=vehicle-test-bench" },
      secondaryCta: { label: "Schedule Bench ATE Consultation", href: "/book?product=vehicle-test-bench" },
      imageSubtitle: "AUTOMOTIVE SUBSYSTEM INTEGRATION BENCH",
      imageMock: (
        <img
          src="/automotive-vehicle-subsystem-test-bench.jpg"
          alt="Modular Automotive Vehicle Test Bench with ECU harness breakout panels by VEST Innovations"
          className="w-full h-full object-cover object-center"
        />
      )
    },
    {
      id: "erp",
      title: "VEST ERP",
      type: "Business Management Platform",
      category: "SaaS & Enterprise",
      status: "Available",
      maker: "VEST Innovations",
      lead: "Unified Operations Without Disconnected Tools\n\nVEST ERP is a modular cloud and enterprise resource planning platform engineered by VEST Innovations to bring CRM, sales quotations, supplier purchasing, multi-warehouse inventory, GST-ready accounting, HR, automated payroll, project tracking, and field service onto one unified database. Start with the exact departments you need today and activate new modules seamlessly as your organization scales.",
      features: ["CRM & Lead Pipeline", "Sales & Quotations", "Vendor Purchase & GRN", "Multi-Warehouse Inventory", "GST Finance & Accounting", "HR & Shift Management", "Automated Payroll", "Project Milestone Tracking", "Customer Account Portal", "Field Service & AMC", "MIS Financial Reporting", "Executive KPI Dashboard"],
      primaryCta: { label: "Request an ERP Demo", href: "/book?product=erp" },
      secondaryCta: { label: "Schedule ERP Consultation", href: "/book?product=erp" },
      imageSubtitle: "MODULAR BUSINESS MANAGEMENT PLATFORM",
      imageMock: (
        <img src="/erp.png" alt="VEST ERP Business Management Dashboard by VEST Innovations" className="w-full h-full object-cover object-center" />
      )
    },
    {
      id: "repairsync",
      title: "RepairSync",
      type: "SaaS Platform",
      category: "Repair Operations",
      status: "Available",
      maker: "VEST Innovations",
      lead: "The Smarter Way to Run Repairs\n\nRepairSync is an all-in-one management platform by VEST Innovations engineered specifically for mobile phone repair shops and multi-branch service centers. Replace scattered paper job cards and manual status calls with a connected 6-stage repair pipeline—covering under-60-second device intake, diagnostic photo logging, automated WhatsApp quotes and pickup updates, itemized per-ticket profit billing, spare-parts inventory control, and staff attendance & payroll.",
      features: [
        "Under-60-Second Ticket Intake",
        "6-Stage Visual Repair Pipeline",
        "Automated WhatsApp Status Updates",
        "One-Tap Customer Quote Approvals",
        "Itemized Billing & Per-Ticket Profit",
        "Supplier Purchases & Spare-Parts Stock",
        "Staff Attendance, Breaks & Payroll",
        "Role-Based Admin & Technician Access",
        "Private Customer Self-Tracking Link",
        "Multi-Shop Unified Admin Dashboard"
      ],
      primaryCta: { label: "Open RepairSync App", href: "https://repairsys.vercel.app/" },
      secondaryCta: { label: "Book RepairSync Demo", href: "/book?product=repairsync" },
      imageSubtitle: "MOBILE REPAIR SHOP MANAGEMENT SAAS",
      imageMock: (
        <img src="/repair.png" alt="RepairSync Mobile Phone Repair Shop Software Dashboard by VEST Innovations" className="w-full h-full object-cover object-center" />
      )
    },
    {
      id: "lpgconnect",
      title: "LPGConnect",
      type: "Android & Windows App",
      category: "Inventory, Sales & Billing",
      status: "Available",
      maker: "VEST Innovations",
      lead: "Inventory, Sales and Billing for LPG Agencies\n\nLPGConnect is an Android and Windows application built for LPG agency owners, godown managers, and delivery staff. It shows at a glance where every cylinder is (godown, vehicle, or customer site), what customers owe, and how many empty cylinders still need to come back—uniting vehicle loading, doorstep delivery entry, accessory sales, WhatsApp PDF invoicing, and shift-wise collections in one connected system.",
      features: [
        "Android App (Field Staff) & Windows App (Office)",
        "Live Stock by Gas Type & Location",
        "Vehicle Load & Driver Cylinder Assignment",
        "Filled Delivered vs. Empty Return Tracking",
        "Combined & Standalone Accessory Billing",
        "Instant PDF Invoices & Auto WhatsApp Send",
        "Cash, UPI, Bank & Split Payment Entry",
        "Customer Statements & Overdue Balance Alerts",
        "Supplier Refill Purchases & Godown Adjustments",
        "Granular Staff Permissions & Shift Audits",
        "GST Tax Breakdown & Thermal Receipt Printing",
        "One-Click PDF & Excel Report Exports"
      ],
      primaryCta: { label: "Request LPGConnect Demo", href: "/book?product=lpgconnect" },
      secondaryCta: { label: "Book LPGConnect Consultation", href: "/book?product=lpgconnect" },
      imageSubtitle: "STOCK, DELIVERIES AND INVOICES FOR LPG AGENCIES",
      imageMock: (
        <div className="w-full h-full bg-[#FFF8F6] flex items-center justify-center">
          <img
            src="/WhatsApp Image 2026-12-03 at 11.57.19 PM.jpeg"
            alt="LPGConnect — Stock, deliveries and invoices for LPG agencies"
            className="w-full h-full object-contain object-center"
          />
        </div>
      )
    },
    {
      id: "auto-posting",
      title: "n8n Auto Posting",
      type: "Content Automation",
      category: "Social Media",
      status: "Available",
      maker: "VEST Innovations",
      lead: "Plan, schedule and publish content from a single workspace, with a calendar and campaign view for the whole team.",
      features: ["Multi-platform publishing", "Content scheduling", "Automated posting", "Media management", "Content calendar", "Campaign management", "Analytics", "Workflow automation"],
      primaryCta: { label: "Request a Demo", href: "#" },
      secondaryCta: { label: "Book a Demo", href: "#" },
      imageSubtitle: "SOCIAL MEDIA CONTENT AUTOMATION",
      imageMock: (
        <img src="/n8n.png" alt="n8n Auto Posting" className="w-full h-full object-contain object-center" />
      )
    },
    {
      id: "puro",
      title: "Puro Firing Box",
      type: "Proprietary Hardware",
      category: "Industrial Control",
      status: "Available",
      maker: "VEST Innovations",
      lead: "A VEST Innovations proprietary product. The overview, applications, features and specifications below are published from approved product documentation only; nothing is estimated.",
      isTable: true,
      tableData: [
        { label: "Product overview", value: "To be supplied by VEST Innovations" },
        { label: "Applications", value: "To be supplied by VEST Innovations" },
        { label: "Features", value: "To be supplied by VEST Innovations" },
        { label: "Electrical ratings", value: "Awaiting verified specification" },
        { label: "Safety and compliance", value: "Awaiting verified approvals" },
        { label: "Dimensions", value: "Awaiting verified specification" },
      ],
      userDocs: [
        { label: "User manual", value: "to be supplied" },
        { label: "Datasheet", value: "to be supplied" }
      ],
      primaryCta: { label: "Enquire About Puro", href: "#" },
      secondaryCta: { label: "Request a Demo", href: "#" },
      imageSubtitle: "PURO FIRING BOX INTERFACE",
      imageMock: (
        <img src="/Firing Box Installation.png" alt="Puro Firing Box" className="w-full h-full object-contain object-center" />
      )
    }
  ];
  const currentIndex = allProducts.findIndex(p => p.id === id);
  const validIndex = currentIndex !== -1 ? currentIndex : 0;
  const proj = allProducts[validIndex];

  const nextIndex = (validIndex + 1) % allProducts.length;
  const nextProj = allProducts[nextIndex];

  return {
    ...proj,
    nextProjectId: nextProj.id,
    nextProjectTitle: nextProj.title,
    nextProjectImageMock: nextProj.imageMock
  };
};

function CompactDAQVideoPlayer() {
  const videoUrl = "https://youtu.be/82Gy2AG9MkI?si=AjX7-ZOHmTN4XIGN";

  return (
    <div className="w-full">
      <div className="relative w-full aspect-video min-h-[300px] sm:min-h-[420px] rounded-xl overflow-hidden border border-slate-300 shadow-lg bg-black">
        <video
          src="/cdaq-walkthrough.mp4"
          poster="https://img.youtube.com/vi/82Gy2AG9MkI/maxresdefault.jpg"
          controls
          playsInline
          preload="metadata"
          className="w-full h-full min-h-[300px] sm:min-h-[420px] object-contain rounded-xl bg-black"
        >
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-500 font-medium px-1">
        <span>Official National Instruments CompactDAQ Platform Walkthrough</span>
        <a
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#E7651A] hover:underline flex items-center gap-1 font-bold"
        >
          Open on YouTube
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>
    </div>
  );
}

function CompactRIOVideoPlayer() {
  const videoUrl = "https://youtu.be/WMIs0Ll1_pc?si=TSIdm7Aavb8xRWIe";

  return (
    <div className="w-full">
      <div className="relative w-full aspect-video min-h-[300px] sm:min-h-[420px] rounded-xl overflow-hidden border border-slate-300 shadow-lg bg-black">
        <video
          src="/crio-walkthrough.mp4"
          poster="https://img.youtube.com/vi/WMIs0Ll1_pc/maxresdefault.jpg"
          controls
          playsInline
          preload="metadata"
          className="w-full h-full min-h-[300px] sm:min-h-[420px] object-contain rounded-xl bg-black"
        >
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-500 font-medium px-1">
        <span>Official National Instruments CompactRIO Platform Overview</span>
        <a
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#E7651A] hover:underline flex items-center gap-1 font-bold"
        >
          Open on YouTube
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>
    </div>
  );
}

function PXIVideoPlayer() {
  const videoUrl = "https://youtu.be/_iZ_OPOgI98?si=IF0DoiLC-tc44YcZ";

  return (
    <div className="w-full">
      <div className="relative w-full aspect-video min-h-[300px] sm:min-h-[420px] rounded-xl overflow-hidden border border-slate-300 shadow-lg bg-black">
        <video
          src="/pxi-walkthrough.mp4"
          poster="https://img.youtube.com/vi/_iZ_OPOgI98/maxresdefault.jpg"
          controls
          playsInline
          preload="metadata"
          className="w-full h-full min-h-[300px] sm:min-h-[420px] object-contain rounded-xl bg-black"
        >
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-500 font-medium px-1">
        <span>Official National Instruments PXI Platform Overview (1:04)</span>
        <a
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#E7651A] hover:underline flex items-center gap-1 font-bold"
        >
          Open on YouTube
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>
    </div>
  );
}

const ERP_SUITES = [
  {
    id: "commercial",
    label: "CRM & Sales",
    summary: "Capture demand, accelerate quotations, and track recurring deals from first inquiry to signed invoice.",
    items: [
      {
        code: "01",
        name: "CRM & Lead Pipeline",
        detail: "Capture inquiries from website forms, WhatsApp, email, and trade channels. Assign leads automatically to sales reps, track call/meeting logs, monitor stage conversion rates, and convert approved deals directly into quotes."
      },
      {
        code: "02",
        name: "Sales, Quotations & Billing",
        detail: "Generate versioned estimates, proforma invoices, sales orders, recurring retainer schedules, and delivery challans with multi-currency or GST tax presets and digital approval thresholds."
      },
      {
        code: "03",
        name: "Customer Account Portal",
        detail: "Give B2B and retail customers one searchable account ledger displaying open orders, warranty expiry dates, payment receipts, credit limits, and historical purchases."
      }
    ]
  },
  {
    id: "supply",
    label: "Supply Chain & Stock",
    summary: "Control supplier costs, raw materials, finished goods, and multi-warehouse movement without stockouts.",
    items: [
      {
        code: "04",
        name: "Procurement & Vendor Purchases",
        detail: "Compare vendor quotes (RFQs), enforce manager approvals on Purchase Orders, log Goods Receipt Notes (GRNs) upon delivery inspection, and automate debit notes for damaged returns."
      },
      {
        code: "05",
        name: "Multi-Warehouse Inventory & Production",
        detail: "Maintain real-time stock quantities across branches, aisles, and bins. Automate reorder alerts, track serialized components or batches, log bill-of-materials (BOM) assembly consumption, and compute weighted valuation."
      },
      {
        code: "06",
        name: "Assets & Equipment Tracking",
        detail: "Record company machinery, test instruments, laptops, and plant assets alongside depreciation schedules, custodian assignments, and scheduled calibration/maintenance reminders."
      }
    ]
  },
  {
    id: "finance",
    label: "Finance & GST",
    summary: "Eliminate manual month-end reconciliation with real-time double-entry ledgers tied to every transaction.",
    items: [
      {
        code: "07",
        name: "General Ledger & GST Accounting",
        detail: "Every sales invoice, vendor GRN, and expense entry posts directly into the Chart of Accounts. Track HSN/SAC tax splits, e-invoicing readiness, trial balances, and Profit & Loss statements live."
      },
      {
        code: "08",
        name: "Receivables, Payables & Cash Flow",
        detail: "Monitor invoice aging buckets (30/60/90 days), schedule automated payment reminders, approve vendor payout batches cleanly, and reconcile bank statements in a fraction of normal accounting time."
      }
    ]
  },
  {
    id: "workforce",
    label: "HR & Payroll",
    summary: "Run attendance, leave policies, shift rosters, and statutory payroll inside the same platform as your financials.",
    items: [
      {
        code: "09",
        name: "HR & Employee Lifecycle",
        detail: "Manage onboarding checklists, employee contracts, ID vaults, department hierarchies, probation reviews, and digital shift allocation across plant and office teams."
      },
      {
        code: "10",
        name: "Attendance & Automated Payroll",
        detail: "Sync biometric or mobile punch logs directly into monthly salary sheets. Calculate overtime, loss-of-pay, reimbursements, PF/ESI/TDS deductions, and one-click payslip generation."
      }
    ]
  },
  {
    id: "operations",
    label: "Projects, Service & BI",
    summary: "Deliver engineering projects on budget, hit service SLAs, and view company-wide profitability in real time.",
    items: [
      {
        code: "11",
        name: "Project & Field Service Management",
        detail: "Break engineering and installation contracts into milestones, log technician timesheets and material draws, track AMC/warranty SLAs, and trigger milestone billing automatically."
      },
      {
        code: "12",
        name: "MIS Reporting & Executive Dashboards",
        detail: "Monitor live total revenue, open orders, warehouse valuation, headcount attendance, and department cash flow from clean web and mobile executive dashboards with PDF/Excel export."
      }
    ]
  }
];

function VestErpInDepthSpecs({ wrapperClass }: { wrapperClass: string }) {
  const [activeTab, setActiveTab] = useState(0);
  const currentSuite = ERP_SUITES[activeTab];

  return (
    <div className={wrapperClass}>
      {/* 1. Interactive Functional Suite Explorer (Distinct Tabbed Editorial Specification Layout) */}
      <div className="space-y-6">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
            Modular ERP Architecture
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-[#0B2340] tracking-tight">
            Explore VEST ERP by Department
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-2">
            Unlike rigid legacy software that forces costly licensing across unused tools, VEST ERP operates as 12 tightly integrated modules sharing one live relational database. Select a department below to inspect its workflow capabilities.
          </p>
        </div>

        {/* Clean Minimalist Department Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-300 pb-4">
          {ERP_SUITES.map((suite, idx) => (
            <button
              key={suite.id}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === idx
                  ? "bg-[#0B2340] text-white"
                  : "bg-transparent text-slate-600 hover:text-[#E7651A] border border-slate-300"
              }`}
            >
              {suite.label}
            </button>
          ))}
        </div>

        {/* Active Suite Specification Rows */}
        <div className="space-y-4">
          <p className="text-sm font-semibold text-[#0B2340] italic">
            {currentSuite.summary}
          </p>
          <div className="divide-y divide-slate-300 border-y border-slate-300">
            {currentSuite.items.map((item) => (
              <div key={item.code} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start">
                <div className="md:col-span-4 flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-black text-[#E7651A]">{item.code}</span>
                  <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{item.name}</h4>
                </div>
                <p className="md:col-span-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Mid-Page Visual Gap Showcase — Desktop Command Center & Mobile Companion */}
      <div className="space-y-3 pt-4">
        <div className="overflow-hidden rounded-lg">
          <img
            src="/VEST ERP Dashboard Overview.png"
            alt="VEST ERP Web Dashboard and Mobile Companion App showing Sales, Inventory, Production, HR and Payroll analytics"
            loading="lazy"
            className="w-full h-auto object-cover"
          />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 text-center">
          Unified Web Command Center &amp; Mobile Companion Dashboard — Real-Time Cross-Department Visibility
        </p>
      </div>

      {/* 3. Departmental Automation & Output Matrix Table */}
      <div className="space-y-4 border-t border-slate-300 pt-10">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
            Single Source of Truth
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-[#0B2340] tracking-tight">
            What Happens Automatically Across Every Team
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-slate-400 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">Department</th>
                <th className="py-3 px-4">Automated Action in VEST ERP</th>
                <th className="py-3 pl-4">Live Business Output</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-300 text-slate-700">
              {[
                {
                  dept: "Sales & CRM",
                  action: "Converts won quotes into confirmed orders & reserves available stock",
                  output: "Zero double-selling and instant proforma/GST invoicing"
                },
                {
                  dept: "Procurement",
                  action: "Flags low inventory thresholds and matches PO vs GRN supplier receipts",
                  output: "Prevented stockouts and zero unverified vendor overbilling"
                },
                {
                  dept: "Inventory & Plant",
                  action: "Tracks multi-warehouse transfers, BOM issues & serialized spare parts",
                  output: "Exact landed item cost and live batch traceability"
                },
                {
                  dept: "Finance & Accounts",
                  action: "Auto-posts invoices, GRNs, payroll & expenses to tax-ready ledgers",
                  output: "Up-to-date P&L, aging reports, and audit-ready GST filings"
                },
                {
                  dept: "HR & Payroll",
                  action: "Calculates overtime, shift rules & statutory deductions from attendance",
                  output: "Error-free monthly salary processing and instant payslips"
                },
                {
                  dept: "Service & Projects",
                  action: "Logs engineer site visits, AMC warranty coverage & milestone hours",
                  output: "Clear project profitability and faster SLA closure"
                }
              ].map((row) => (
                <tr key={row.dept}>
                  <td className="py-3.5 pr-4 font-bold text-[#0B2340] whitespace-nowrap">{row.dept}</td>
                  <td className="py-3.5 px-4">{row.action}</td>
                  <td className="py-3.5 pl-4 font-semibold text-slate-900">{row.output}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Phased Implementation Timeline (Vertical Accent Line Style) */}
      <div className="space-y-5 border-t border-slate-300 pt-10">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
            Structured Deployment
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-[#0B2340] tracking-tight">
            Go-Live Roadmap Without Operational Disruption
          </h3>
        </div>
        <div className="border-l-2 border-[#E7651A] pl-5 sm:pl-7 space-y-6">
          {[
            {
              phase: "Phase 01 — Core Architecture & Master Migration",
              desc: "Configure company branches, Chart of Accounts, tax/GST structures, role permissions, and clean import of legacy customer, supplier, and SKU masters."
            },
            {
              phase: "Phase 02 — Commercial, Inventory & Procurement Rollout",
              desc: "Enable live quotation approvals, sales orders, purchase requisitions, GRN inspection, and multi-warehouse bin movements so every unit is tracked digitally."
            },
            {
              phase: "Phase 03 — Finance Automation, HR & Payroll Sync",
              desc: "Connect automated invoice posting, receivables follow-ups, daily employee attendance logs, and monthly statutory payroll disbursements."
            },
            {
              phase: "Phase 04 — Custom APIs, Shop-Floor Integration & Executive BI",
              desc: "Connect payment gateways, barcode scanners, e-commerce storefronts, or LabVIEW/manufacturing test stations via REST webhooks alongside live MIS dashboards."
            }
          ].map((step) => (
            <div key={step.phase} className="relative space-y-1">
              <div className="font-bold text-sm sm:text-base text-[#0B2340]">{step.phase}</div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Technical Architecture & Integration Specifications */}
      <div className="space-y-4 border-t border-slate-300 pt-10">
        <h3 className="text-xl md:text-2xl font-bold text-[#0B2340] tracking-tight">
          Enterprise Security &amp; Custom Extensibility
        </h3>
        <div className="divide-y divide-slate-300 border-y border-slate-300 text-xs sm:text-sm">
          {[
            {
              spec: "Deployment Model",
              val: "Cloud SaaS or Private VPC / On-Premise Hosting with automated daily backups"
            },
            {
              spec: "Access Governance",
              val: "Field-level role permissions, multi-level PO/discount approvals & immutable action audit logs"
            },
            {
              spec: "Industrial & App APIs",
              val: "REST API & webhook connectors for LabVIEW test stations, MES floors, GST portals, and payment gateways"
            },
            {
              spec: "Multi-Entity Scale",
              val: "Support multiple warehouses, retail counters, currencies, and company legal entities under one login"
            }
          ].map((row) => (
            <div key={row.spec} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-bold text-[#0B2340] sm:w-48 shrink-0">{row.spec}</span>
              <span className="text-slate-700 font-medium">{row.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductInDepthSpecs({ productId, isMobile = false }: { productId: string; isMobile?: boolean }) {
  const wrapperClass = isMobile ? "mt-8 space-y-10" : "mt-14 space-y-12";
  const paddedWrapperClass = isMobile ? "mt-8 space-y-10" : "mt-14 space-y-12 pr-8 md:pr-12 pb-16";
  const sectionHeadingClass = "text-xl md:text-2xl font-bold text-[#0B2340] tracking-tight";

  return (
    <>
      {/* CompactDAQ In-Depth Specifications directly under Key Features */}
      {productId === 'compactdaq' && (
        <div className={wrapperClass}>

          {/* COMPACTDAQ SYSTEM COMPONENTS */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              System Architecture
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">
              CompactDAQ System Components
            </h4>
            <div className="w-full py-2 mb-5 flex items-center justify-center bg-[#f2f2f2]">
              <img
                src="/NI Hardware and LabVIEW Monitoring Console.png"
                alt="CompactDAQ System Components"
                className="w-full max-h-[380px] object-contain mix-blend-multiply"
              />
            </div>
            <p className="text-base text-slate-700 leading-relaxed font-medium mb-4">
              Each CompactDAQ system includes a chassis that connects to your PC over USB or Ethernet, plus one or more I/O modules for measurements. You can control and analyze data using NI software—like LabVIEW or FlexLogger™—or choose from a wide range of common programming languages, including .NET, C#, and Python.
            </p>
            <div className="flex flex-wrap gap-2">
              {['LabVIEW', 'FlexLogger™', '.NET & C#', 'Python', 'USB Connectivity', 'Gigabit Ethernet'].map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* COMPACTDAQ CHASSIS */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              Hardware Foundation
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">
              CompactDAQ Chassis
            </h4>
            <div className="w-full py-2 mb-5 flex items-center justify-center bg-[#f2f2f2]">
              <img
                src="/NI CompactDAQ Chassis Annotated Overview.png"
                alt="CompactDAQ Chassis Features"
                className="w-full max-h-[420px] object-contain mix-blend-multiply"
              />
            </div>
            <p className="text-base text-slate-700 leading-relaxed font-medium mb-6">
              CompactDAQ chassis connect your I/O modules to a PC over USB or Ethernet and unify your measurements for seamless data acquisition with built-in timing and synchronization. All chassis share the same core technology and module compatibility, but differ by communication bus, slot count, and environmental range.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { num: 1, label: "Module Latch Catches", desc: "Locks C-Series modules firmly into slots" },
                { num: 2, label: "Status LEDs", desc: "Real-time power, ready and active status" },
                { num: 3, label: "Bus Connector (USB or ENET)", desc: "Host PC or network uplink communication" },
                { num: 4, label: "Power Supply Connector", desc: "9–30 VDC industrial power input" },
                { num: 5, label: "Module Slots", desc: "1-, 2-, 8-, 14-slot capacity options" },
                { num: 6, label: "Grounding Lug (on exterior)", desc: "Direct earth ground to shield signals" },
                { num: 7, label: "Rear Mounting Hole", desc: "DIN rail and panel mount installation" },
                { num: 8, label: "Desktop Mount Mounting Hole", desc: "Stable benchtop test positioning" },
              ].map((item) => (
                <div key={item.num} className="bg-white p-3.5 border border-slate-300 shadow-sm flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#E7651A] text-white flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5">
                    {item.num}
                  </span>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">{item.label}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CONNECTIVITY OPTIONS AND CONSIDERATIONS */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              Connector Options
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">
              Connectivity Options and Considerations
            </h4>
            <div className="w-full py-2 mb-5 flex items-center justify-center bg-[#f2f2f2]">
              <img
                src="/Industrial I_O Modules and Accessories.png"
                alt="CompactDAQ Connector Options"
                className="w-full max-h-[420px] object-contain mix-blend-multiply"
              />
            </div>
            <p className="text-base text-slate-700 leading-relaxed font-medium mb-6">
              CompactDAQ modules provide multiple connector options, giving you flexibility to match your wiring preferences, environmental needs, and installation requirements. These choices ensure your system is ready for a variety of test setups.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { num: 1, label: "NI-9205 Spring Terminal Module", desc: "Tool-free direct single-wire terminal connections" },
                { num: 2, label: "Connect to cDAQ chassis", desc: "Robust backplane connection pins" },
                { num: 3, label: "Spring-Terminal Connections", desc: "Vibration-proof quick push-in terminals" },
                { num: 4, label: "Plastic Backshell", desc: "Protective strain relief around terminals" },
                { num: 5, label: "NI-9205 D-SUB Module", desc: "High-density 37-pin D-SUB connector" },
                { num: 6, label: "37-pin D-SUB Terminal Block", desc: "Modular DIN-mount signal breakout block" },
                { num: 7, label: "NI 37-pin D-SUB Cable", desc: "Shielded multi-conductor interconnect cable" },
              ].map((item) => (
                <div key={item.num} className="bg-white p-3.5 border border-slate-300 shadow-sm flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#E7651A] text-white flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5">
                    {item.num}
                  </span>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">{item.label}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COMPACTDAQ VIDEO OVERVIEW */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              Video Walkthrough
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
              CompactDAQ Platform Walkthrough
            </h4>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium mb-5">
              Watch how CompactDAQ unifies multi-sensor instrumentation, signal conditioning, and LabVIEW synchronization in real-world test environments.
            </p>
            <CompactDAQVideoPlayer />
          </div>

          {/* 1. Measurement Versatility - Easy Sensor Connectivity */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              Measurement Versatility
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">
              Easy Sensor Connectivity
            </h4>
            <p className="text-base text-slate-700 leading-relaxed font-medium mb-5">
              CompactDAQ supports virtually any physical sensor with modules designed specifically for your measurement type. Each module includes the necessary signal conditioning and connectors, so you can spend less time worrying about setup and more time collecting accurate data. We’ve done the hard work—just choose the module that matches your sensor, and you’re ready to go.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Thermocouples & RTDs', 'Strain Gauges & Bridges', 'Accelerometers (IEPE)', 'Voltage & Current', 'Digital I/O & Relays'].map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 2. Industrial Durability - Compact, Rugged Design */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#0284c7] uppercase block mb-1">
              Industrial Durability
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">
              Compact, Rugged Design
            </h4>
            <p className="text-base text-slate-700 leading-relaxed font-medium mb-5">
              Don’t worry about protecting your instrumentation—the CompactDAQ chassis handles 50 g shock and operates at -40 °C to 70 °C. Its compact size and flexible mounting options make it easy to set up near your device under test, reducing sensor wiring and preserving data quality. Designed for reliability, CompactDAQ lets you focus on the test, not the hardware.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 border border-slate-300 shadow-sm">
                <div className="text-xl font-black text-slate-900">50 g</div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">Shock Resistance (Half-Sine)</div>
              </div>
              <div className="bg-white p-4 border border-slate-300 shadow-sm">
                <div className="text-xl font-black text-slate-900">-40 °C to 70 °C</div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">Operating Temperature Range</div>
              </div>
            </div>
          </div>

          {/* 3. Key Applications */}
          <div className="pt-8 border-t border-slate-300">
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
              Key Applications
            </h4>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-5">
              cDAQ-9183 CompactDAQ Ethernet chassis in a laboratory setting
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Electromechanical validation",
                "Component test",
                "Motor/pump test",
                "Structural and durability test",
                "Noise, vibration, and harshness test (NVH)",
                "Research measurements",
                "Cycle test systems",
                "Performance benchmarks",
                "Power and thermal tests",
                "Power and battery characterization",
                "HALT/HASS measurements",
                "Sensor measurements"
              ].map((app, i) => (
                <div key={i} className="flex items-center gap-2.5 bg-white px-3.5 py-2.5 border border-slate-300 shadow-sm">
                  <Check className="w-4 h-4 text-[#E7651A] flex-shrink-0" strokeWidth={3} />
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">{app}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Why Choose CompactDAQ Hardware? & Recommended Uses */}
          <div className="pt-8 border-t border-slate-300 pb-4">
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
              Why Choose CompactDAQ Hardware?
            </h4>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              front view of 4 slot compactdaq chassis with modules
            </p>
            <p className="text-base text-slate-700 leading-relaxed font-medium mb-6">
              CompactDAQ is a cost-effective approach to benchtop measurement. Pair sensor-specific, conditioned I/O modules with software optimized for DAQ applications.
            </p>

            <div className="bg-white p-5 border border-slate-300 shadow-sm">
              <h5 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E7651A]" />
                Recommended Uses:
              </h5>
              <div className="space-y-2.5">
                {[
                  "High-channel-count distributed DAQ applications",
                  "Benchtop test and measurement",
                  "Mixed sensor measurements"
                ].map((use, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 font-semibold">
                    <span className="text-[#E7651A] font-black">•</span>
                    <span>{use}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ─── CompactRIO In-Depth Specifications directly under Key Features ─── */}
      {productId === 'compactrio' && (
        <div className={paddedWrapperClass}>

          {/* 1. COMPACTRIO SYSTEM COMPONENTS */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              System Architecture
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">
              CompactRIO System Components
            </h4>
            <div className="w-full py-2 mb-5 flex items-center justify-center bg-[#f2f2f2]">
              <img
                src="/crio-components.jpg"
                alt="CompactRIO System Components"
                className="w-full max-h-[420px] object-contain mix-blend-multiply"
              />
            </div>
            <p className="text-base text-slate-700 leading-relaxed font-medium mb-4">
              CompactRIO systems feature a controller with a processor running a Linux Real-Time OS and a chassis that contains a user-programmable FPGA. These systems support industrial I/O modules from both NI and third-party vendors.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                'NI Linux Real-Time',
                'User-Programmable FPGA',
                'C-Series I/O Modules',
                'LabVIEW Real-Time & FPGA',
                'Deterministic Timing',
                'Industrial IoT Ready'
              ].map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 2. CORE CAPABILITIES (4 Grid Cards) */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              Platform Pillars
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-6">
              Advanced Embedded Architecture
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Flexible Development Options",
                  desc: "Abstract low-level code and use a single toolchain to build and deploy time-critical applications on your CompactRIO system using NI LabVIEW and the real-time and FPGA modules.",
                  tag: "LabVIEW Toolchain",
                  icon: "/crio-icon-rocket.png"
                },
                {
                  title: "Long-Term Data Acquisition",
                  desc: "Utilize the integrated controller running a Linux Real-Time OS and sensor-specific I/O modules to build and deploy robust applications directly on the CompactRIO controller.",
                  tag: "Autonomous Field Edge",
                  icon: "/crio-icon-satellite.png"
                },
                {
                  title: "Combined DAQ and Control",
                  desc: "Take advantage of the user-programmable FPGA and integrate existing intellectual property (IP) when you need to acquire high-quality data and process and respond to it in real time.",
                  tag: "Hardware-Timed Speed",
                  icon: "/crio-icon-car.png"
                },
                {
                  title: "Open, Secure Platform",
                  desc: "Harness the openness of the NI Linux Real-Time OS through thousands of open-source applications, IP, and examples, while collaborating with an active community of users and developers.",
                  tag: "Open-Source Ecosystem",
                  icon: "/crio-icon-document.png"
                }
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden bg-white p-6 border border-slate-300 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-200"
                >
                  {/* Background Watermark Logo */}
                  <div className="absolute -bottom-3 -right-3 w-32 h-32 opacity-[0.14] pointer-events-none select-none transition-transform duration-300 group-hover:scale-110 group-hover:opacity-[0.22]">
                    <img
                      src={card.icon}
                      alt=""
                      className="w-full h-full object-contain filter grayscale contrast-125"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="relative z-10">
                    <h5 className="text-base font-bold text-slate-900 mb-2.5 group-hover:text-[#E7651A] transition-colors">
                      {card.title}
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. COMPACTRIO VIDEO OVERVIEW */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              Video Walkthrough
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
              CompactRIO Platform Walkthrough
            </h4>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium mb-5">
              Learn how CompactRIO combines real-time processing, FPGA hardware acceleration, and conditioned C-Series I/O for mission-critical industrial control and monitoring.
            </p>
            <CompactRIOVideoPlayer />
          </div>

          {/* 4. WHY CHOOSE COMPACTRIO? */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              Hardware Selection
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
              Why Choose CompactRIO?
            </h4>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              front view of ni compactrio system
            </p>

            <div className="w-full py-2 mb-5 flex items-center justify-center bg-[#f2f2f2]">
              <img
                src="/crio-system.jpg"
                alt="Front View of NI CompactRIO System"
                className="w-full max-h-[420px] object-contain mix-blend-multiply"
              />
            </div>

            <p className="text-base text-slate-700 leading-relaxed font-medium mb-6">
              CompactRIO hardware provides an industrial control and monitoring solution using sensor- or protocol-specific, conditioned I/O modules with real-time capabilities.
            </p>

            <div className="bg-white p-5 border border-slate-300 shadow-sm">
              <h5 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E7651A]" />
                Best For:
              </h5>
              <div className="space-y-2.5">
                {[
                  "Real-time processing needs",
                  "Industrial monitoring and control applications",
                  "Long-term testing in the field"
                ].map((use, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 font-semibold">
                    <span className="text-[#E7651A] font-black">•</span>
                    <span>{use}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ─── PXI In-Depth Specifications directly under Key Features ─── */}
      {productId === 'pxi' && (
        <div className={paddedWrapperClass}>

          {/* 1. CHASSIS */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              System Foundation
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
              Chassis
            </h4>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              pxi chassis are available in various sizes, from 4 to 18 slots
            </p>
            <div className="w-full py-2 mb-5 flex items-center justify-center bg-[#f2f2f2]">
              <img
                src="/NI PXI Chassis Product Showcase.png"
                alt="PXI Chassis (Available from 4 to 18 Slots)"
                className="w-full max-h-[420px] object-contain mix-blend-multiply"
              />
            </div>
            <p className="text-base text-slate-700 leading-relaxed font-medium mb-4">
              The chassis is the backbone of a PXI system and is comparable to a PC’s mechanical enclosure and motherboard. It provides power, cooling, and a communication bus to the system, and synchronizes the instrument modules. Chassis range in size from two to 18 slots to fit the needs of your application, whether you require a portable, benchtop, rack-mount, or embedded system.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                '2 to 18 Slot Capacity',
                'PCI Express High-Throughput Bus',
                'Integrated High-Flow Fan Cooling',
                'Sub-Nanosecond Clock Synchronization',
                'Benchtop, Portable & Rack-Mount'
              ].map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 2. CONTROLLER */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              Processing & Compute
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
              Controller
            </h4>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              integrated pxi controllers contain everything you need to run your pxi system without an external pc
            </p>
            <div className="w-full py-2 mb-5 flex items-center justify-center bg-[#f2f2f2]">
              <img
                src="/NI PXIe Controllers with Exposed Internals.png"
                alt="PXI Integrated Embedded Controller"
                className="w-full max-h-[420px] object-contain mix-blend-multiply"
              />
            </div>
            <p className="text-base text-slate-700 leading-relaxed font-medium mb-4">
              NI PXI controllers are either embedded or remote. Embedded controllers contain everything you need to run your PXI system without an external PC, while remote controllers let you control your PXI system from a desktop, laptop, or server computer.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                'High-Performance Intel Core & Xeon Processors',
                'Integrated Windows 11 & Linux RTOS',
                'Remote MXI-Express (Fiber & Copper)',
                'Thunderbolt & High-Speed Ethernet Uplinks'
              ].map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 3. MODULES */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              Modular Instrumentation
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
              Modules
            </h4>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              In a PXI system, each module is its own instrument
            </p>
            <div className="w-full py-2 mb-5 flex items-center justify-center bg-[#f2f2f2]">
              <img
                src="/National Instruments PXI Modules in Detail.png"
                alt="Modular PXI Instruments DC to mmWave"
                className="w-full max-h-[420px] object-contain mix-blend-multiply"
              />
            </div>
            <p className="text-base text-slate-700 leading-relaxed font-medium mb-4">
              In a PXI system, each module is its own instrument. NI offers more than 600 PXI modules ranging from DC to mmWave. This includes standard instruments such as oscilloscopes, digital multimeters, and data acquisition modules, as well as interfaces including GPIB, serial, and CAN. Because PXI is an open industry standard, nearly 1,500 products are available from more than 70 different instrumentation vendors.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                'Over 600 NI PXI Modules',
                'Oscilloscopes & DMMs',
                'DC to mmWave RF & Vector Signal',
                'GPIB, CAN, Serial & LIN Interfaces',
                '70+ Global Instrumentation Vendors',
                '1,500+ Ecosystem Products'
              ].map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 4. PLATFORM PILLARS (4 Grid Cards with Logo in Background) */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              Platform Capabilities
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-6">
              Architected for Advanced Test Automation
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Flexible and Scalable",
                  desc: "Achieve unparalleled accuracy, reliability, and timing-sync capabilities, with the ability to synchronize across multiple modules or chassis for system expansion. Scale and adapt as technologies evolve and test requirements change.",
                  tag: "System Expansion",
                  icon: "layers"
                },
                {
                  title: "High-Performance",
                  desc: "Experience high-quality instrumentation and highest performance, data throughput, and latency throughout your test and measurement applications.",
                  tag: "Throughput & Latency",
                  icon: "zap"
                },
                {
                  title: "Software-Defined",
                  desc: "Leverage the NI software workflow to measure in seconds with NI InstrumentStudio™ software and automate in minutes by developing application-specific measurement and analysis programs using the NI LabVIEW+ Suite, Python, and other languages on an open platform architecture.",
                  tag: "LabVIEW+ & Python",
                  icon: "sliders"
                },
                {
                  title: "Vibrant Ecosystem",
                  desc: "Connect with a global network of vendors, integrators, and consultants for unlimited customization and support.",
                  tag: "Global Network",
                  icon: "globe"
                }
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden bg-white p-6 border border-slate-300 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-200"
                >
                  {/* Background Watermark Graphic */}
                  <div className="absolute -bottom-3 -right-3 w-32 h-32 opacity-[0.10] pointer-events-none select-none text-[#E7651A] transition-transform duration-300 group-hover:scale-110 group-hover:opacity-[0.18] flex items-center justify-center">
                    {card.icon === 'layers' && <Layers className="w-28 h-28" strokeWidth={1.5} />}
                    {card.icon === 'zap' && <Zap className="w-28 h-28" strokeWidth={1.5} />}
                    {card.icon === 'sliders' && <Sliders className="w-28 h-28" strokeWidth={1.5} />}
                    {card.icon === 'globe' && <Globe className="w-28 h-28" strokeWidth={1.5} />}
                  </div>

                  {/* Card Content */}
                  <div className="relative z-10">
                    <h5 className="text-base font-bold text-slate-900 mb-2.5 group-hover:text-[#E7651A] transition-colors">
                      {card.title}
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. VIDEO WALKTHROUGH */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              Video Walkthrough
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
              PXI Platform Walkthrough (1:04)
            </h4>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium mb-5">
              Watch how PXI unifies high-performance modular instrumentation, software automation, and multi-chassis synchronization for validation and production test.
            </p>
            <PXIVideoPlayer />
          </div>

          {/* 6. WHY CHOOSE PXI? */}
          <div className="pt-8 border-t border-slate-300">
            <span className="text-xs font-bold tracking-widest text-[#E7651A] uppercase block mb-1">
              Hardware Architecture & ROI
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
              Why Choose PXI?
            </h4>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              blowout view of ni pxi chassis
            </p>

            <div className="w-full py-2 mb-5 flex items-center justify-center bg-[#f2f2f2]">
              <img
                src="/pxi-blowout.png"
                alt="Blowout View of NI PXI Chassis"
                className="w-full max-h-[420px] object-contain mix-blend-multiply"
              />
            </div>

            <p className="text-base text-slate-700 leading-relaxed font-medium mb-6">
              PXI offers engineers high performance while reducing test time and cost compared to traditional box instruments. The modular architecture, software integration, and built-in timing and synchronization capabilities make PXI ideal for advanced test applications that require precise, large-channel count, mixed-measurement solutions.
            </p>

            <div className="bg-white p-5 border border-slate-300 shadow-sm">
              <h5 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E7651A]" />
                Recommended Applications:
              </h5>
              <div className="space-y-2.5">
                {[
                  "Production test systems for electronic devices",
                  "Automated validation test",
                  "High-channel, high-speed test applications",
                  "Combining instruments, sensor, and electrical measurements"
                ].map((use, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 font-semibold">
                    <span className="text-[#E7651A] font-black">•</span>
                    <span>{use}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ─── NI TestStand In-Depth Capabilities, Applications & Approach ─── */}
      {productId === 'teststand' && (
        <div className={paddedWrapperClass}>
          {/* 1. Key Capabilities in Clean Specification Rows */}
          <div className="space-y-5">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Core Capabilities
              </span>
              <h3 className={sectionHeadingClass}>Key Features of NI TestStand Automation</h3>
            </div>
            <div className="divide-y divide-slate-300 border-y border-slate-300">
              {[
                {
                  num: "01",
                  title: "Automated Test Sequence Development",
                  desc: "Create and manage structured test sequences tailored to varied production, validation, and compliance testing requirements."
                },
                {
                  num: "02",
                  title: "Test Execution & Monitoring",
                  desc: "Execute multi-step test procedures deterministically while monitoring real-time execution progress and step-level status."
                },
                {
                  num: "03",
                  title: "Hardware & Software Integration",
                  desc: "Integrate LabVIEW VIs, C/CVI modules, IVI drivers, VISA interfaces, and supported bench or PXI measurement instruments seamlessly."
                },
                {
                  num: "04",
                  title: "Test Result Evaluation",
                  desc: "Automatically evaluate every acquired measurement parameter against predefined upper and lower specification limits."
                },
                {
                  num: "05",
                  title: "Error Handling & Recovery",
                  desc: "Manage hardware faults, step failures, execution errors, and safe recovery routines gracefully without crashing test stations."
                },
                {
                  num: "06",
                  title: "Automated Test Reporting",
                  desc: "Generate structured, auditable test reports recording overall Pass/Fail decisions and granular step measurement results."
                },
                {
                  num: "07",
                  title: "Reusable Test Modules",
                  desc: "Architect modular, reusable sequence libraries that reduce duplicate engineering effort and simplify long-term maintenance."
                }
              ].map((feat) => (
                <div key={feat.num} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                  <div className="md:col-span-5 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-black text-[#E7651A]">{feat.num}</span>
                    <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{feat.title}</h4>
                  </div>
                  <p className="md:col-span-7 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 1.5 NI TestStand Sequence Editor Visual Showcase */}
          <div className="space-y-3 pt-2">
            <div className="overflow-hidden rounded-lg">
              <img
                src="/NI TestStand Sequence Editor Interface.png"
                alt="NI TestStand Sequence Editor interface showing automated steps, variables, and LabVIEW VI step configuration"
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 text-center">
              NI TestStand Sequence Editor — Step Execution, Variables &amp; LabVIEW VI Parameter Mapping
            </p>
          </div>

          {/* 2. Industrial Testing Applications */}
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Target Applications
              </span>
              <h3 className={sectionHeadingClass}>Industrial Testing Applications</h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                Our NI TestStand solutions support automated validation and production verification across:
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 text-xs sm:text-sm text-slate-800 font-semibold">
              {[
                "Low Voltage Cubicle (LVC) Testing",
                "Electrical Panel Testing",
                "Power Supply Testing",
                "Functional Testing",
                "Digital and Analog I/O Testing",
                "Hardware Validation and Verification",
                "Automated Production Testing"
              ].map((app) => (
                <div key={app} className="flex items-start gap-2.5">
                  <span className="text-[#E7651A] font-black">•</span>
                  <span>{app}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Visual Architecture Break */}
          <div className="space-y-3 pt-2">
            <div className="overflow-hidden rounded-lg">
              <img
                src="/Automated Test Equipment Workstation Rack.png"
                alt="Automated NI TestStand and LabVIEW instrumentation workstation rack"
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 text-center">
              Synchronized NI TestStand Sequence Execution &amp; Instrumentation Control Architecture
            </p>
          </div>

          {/* 4. Our 6-Step Test Automation Approach */}
          <div className="space-y-5 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Methodology
              </span>
              <h3 className={sectionHeadingClass}>Our Test Automation Approach</h3>
            </div>
            <div className="border-l-2 border-[#E7651A] pl-5 sm:pl-7 space-y-5">
              {[
                {
                  step: "01. Test Requirement Analysis",
                  desc: "Understand unit-under-test specifications, electrical boundaries, and exact pass/fail procedures."
                },
                {
                  step: "02. Sequence Development",
                  desc: "Develop structured, modular automated test sequences mapped to your required test plan."
                },
                {
                  step: "03. Hardware Integration",
                  desc: "Configure deterministic communication between test instrumentation, DAQ hardware, and TestStand modules."
                },
                {
                  step: "04. Test Execution",
                  desc: "Run automated multi-step sequences with real-time execution monitoring and fault recovery."
                },
                {
                  step: "05. Result Validation",
                  desc: "Compare live acquired measurements against expected reference values and configured tolerance limits."
                },
                {
                  step: "06. Report Generation",
                  desc: "Produce structured, traceable Pass/Fail reports containing full test results and execution history."
                }
              ].map((item) => (
                <div key={item.step} className="space-y-1">
                  <div className="font-bold text-sm sm:text-base text-[#0B2340]">{item.step}</div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Key Benefits & Our Expertise */}
          <div className="space-y-6 border-t border-slate-300 pt-10">
            <div className="space-y-4">
              <h3 className={sectionHeadingClass}>Key Benefits for Test Engineering Teams</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm text-slate-800 font-semibold">
                {[
                  "Reduced manual testing effort",
                  "Improved test accuracy and repeatability",
                  "Faster test execution across production batches",
                  "Centralized test sequence management",
                  "Consistent Pass/Fail evaluation against tolerances",
                  "Detailed test documentation and reporting",
                  "Easy long-term maintenance and scalability"
                ].map((benefit) => (
                  <div key={benefit} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#E7651A] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-300 pt-8 space-y-3">
              <h3 className={sectionHeadingClass}>Our NI TestStand Expertise</h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                VEST Innovations delivers NI TestStand test automation solutions focused on industrial testing, functional verification, and automated test sequence development. Our approach combines clean sequence design, multi-vendor hardware integration, execution monitoring, troubleshooting, and automated reporting to ensure dependable day-to-day factory and lab operation.
              </p>
              <p className="text-sm sm:text-base font-extrabold text-[#0B2340] tracking-tight pt-1">
                Reliable Testing. Smarter Automation. Better Quality.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ─── CellPulse EOL Automated Battery Cell Validation System ─── */}
      {productId === 'cellpulse-eol' && (
        <div className={paddedWrapperClass}>
          {/* 1. Core Validation Subsystems */}
          <div className="space-y-5">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Core Validation Subsystems
              </span>
              <h3 className={sectionHeadingClass}>CellPulse EOL Engineering Architecture</h3>
            </div>
            <div className="divide-y divide-slate-300 border-y border-slate-300">
              {[
                {
                  num: "01",
                  title: "4-Wire Kelvin AC-IR & DC-IR Measurement",
                  desc: "Separate force and sense spring-loaded gold probes eliminate fixture lead impedance for repeatable milliohm internal resistance readings."
                },
                {
                  num: "02",
                  title: "Microvolt Open-Circuit Voltage Verification",
                  desc: "High-resolution isolated differential sampling detects subtle self-discharge and voltage drift against programmable tolerance bands."
                },
                {
                  num: "03",
                  title: "High-Voltage Insulation & Sidewall Screening",
                  desc: "Automated dielectric withstand and casing-to-terminal leakage checks catch separator flaws and wrap defects prior to module stacking."
                },
                {
                  num: "04",
                  title: "Quick-Change Pneumatic Contact Fixture",
                  desc: "Interchangeable nested cartridges with light curtains and dual-hand safety interlocks accommodate cylindrical, pouch, or prismatic tabs."
                },
                {
                  num: "05",
                  title: "Automated Grade Binning & Pack Matching",
                  desc: "Real-time Pass/Fail evaluation groups passing cells into tight voltage and internal-resistance bins to maximize downstream pack balance."
                },
                {
                  num: "06",
                  title: "Barcode Traceability & Factory MES Sync",
                  desc: "Fixed overhead 1D/2D scanners bind each cell serial ID to complete test telemetry with automatic SQL, CSV, and REST MES logging."
                }
              ].map((feat) => (
                <div key={feat.num} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                  <div className="md:col-span-5 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-black text-[#E7651A]">{feat.num}</span>
                    <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{feat.title}</h4>
                  </div>
                  <p className="md:col-span-7 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Extra Visual Deep-Dives (2 Images + Content) */}
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Fixture &amp; Probe Engineering
              </span>
              <h3 className={sectionHeadingClass}>4-Wire Kelvin Contact Nest &amp; Guarded Access</h3>
            </div>
            <div className="w-full overflow-hidden border border-slate-300 bg-[#f2f2f2]">
              <img
                src="/cellpulse-eol-kelvin-probe-fixture.jpg"
                alt="VEST Innovations CellPulse EOL 4-wire gold Kelvin probe nest testing cylindrical and prismatic battery cells"
                className="w-full max-h-[380px] object-cover object-center"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Engineered by VEST Innovations, the CellPulse EOL contact block isolates force current probes from sense voltage pins to remove cable and contact-resistance error during milliohm AC-IR sweeps. Quick-change insulated cartridges accommodate cylindrical, prismatic, and pouch tabs behind polycarbonate light-curtain guards.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Spring-loaded compliance guarantees uniform force across anode and cathode terminals regardless of minor height tolerances, preventing tab arcing while holding sub-0.1 mΩ measurement repeatability across high-volume shifts.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Probe Topology', value: 'Isolated 4-Wire Gold Kelvin' },
                { label: 'Safety Guard', value: 'Optical Curtain & Dual-Hand' },
                { label: 'Changeover', value: '< 5 Min Keyed Cartridges' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2340] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['4-Wire Kelvin Probes', 'Dual-Hand Interlock', 'Quick-Change Cartridges', 'Milliohm Repeatability'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Battery Cycler &amp; Telemetry
              </span>
              <h3 className={sectionHeadingClass}>Cell-to-Module Cycling &amp; Pack Grading Control</h3>
            </div>
            <div className="w-full py-3 px-4 overflow-hidden border border-slate-300 bg-[#f2f2f2] flex items-center justify-center">
              <img
                src="/Multi-Rack ATE Validation Cabinets.png"
                alt="Multi-rack high-power ATE test and battery validation cabinets"
                className="w-full max-h-[380px] object-contain object-center mix-blend-multiply"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Powered by VEST Innovations LabVIEW sequencing and NI measurement instrumentation, every passing cell is graded by OCV, impedance, and insulation resistance before downstream EV module assembly. Full unit telemetry and barcode IDs write automatically to factory SQL and MES databases.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Real-time ambient temperature compensation normalizes OCV and DC-IR readings for matched pack grouping, while automated reject gates isolate out-of-spec cells so only matched-grade units enter module welding lines.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Cell Metrics', value: 'µV OCV, AC-IR & HiPot IR' },
                { label: 'Pack Matching', value: 'Automated Grade Binning' },
                { label: 'Traceability', value: 'Barcode-Linked SQL & TDMS' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2340] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['VEST Innovations LabVIEW', 'NI PXI & CompactDAQ', 'Auto Grade Binning', 'SQL / MES Traceability'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 3. Supported Formats & Chemistries */}
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Cell Compatibility
              </span>
              <h3 className={sectionHeadingClass}>Multi-Format EV &amp; ESS Cell Compatibility</h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                Fixture tooling and programmable test profiles adapt quickly across production cell geometries and chemistries:
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="bg-white p-5 border border-slate-300 shadow-sm space-y-2.5">
                <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#0B2340]">
                  Cell Form Factors
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
                  <li className="flex items-start gap-2"><span className="text-[#E7651A] font-black">•</span><span>Cylindrical Cells (18650, 21700, 32700, 4680)</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#E7651A] font-black">•</span><span>Prismatic Aluminum Hard-Case EV Cells</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#E7651A] font-black">•</span><span>Laminate Pouch Cells with Ultrasonic Tab Clamps</span></li>
                </ul>
              </div>
              <div className="bg-white p-5 border border-slate-300 shadow-sm space-y-2.5">
                <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#0B2340]">
                  Supported Chemistries
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
                  <li className="flex items-start gap-2"><span className="text-[#E7651A] font-black">•</span><span>Lithium Iron Phosphate (LFP / LiFePO4)</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#E7651A] font-black">•</span><span>Nickel Manganese Cobalt &amp; NCA (NMC / NCA)</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#E7651A] font-black">•</span><span>LTO, Sodium-Ion &amp; Pilot Solid-State Cells</span></li>
                </ul>
              </div>
            </div>
          </div>

          {/* 3. 4-Stage Deterministic Validation Flow */}
          <div className="space-y-5 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Execution Sequence
              </span>
              <h3 className={sectionHeadingClass}>4-Stage Automated Cycle Sequence</h3>
            </div>
            <div className="border-l-2 border-[#E7651A] pl-5 sm:pl-7 space-y-5">
              {[
                {
                  step: "01. Optical Barcode Intake",
                  desc: "Overhead 2D scanner captures the cell serial code and loads the matching chemistry and upper/lower specification recipe."
                },
                {
                  step: "02. Pneumatic Clamping & Contact Check",
                  desc: "Safety light-curtain check passes and servo/pneumatic jaws engage 4-wire Kelvin probes with continuous contact-continuity verification."
                },
                {
                  step: "03. Simultaneous OCV, IR & Insulation Test",
                  desc: "LabVIEW coordinates isolated precision DMM, AC-IR milliohmmeter, and HiPot instruments under sub-second deterministic timing."
                },
                {
                  step: "04. Pass/Fail Binning & MES Record Commit",
                  desc: "Clear PASS/FAIL and bin grade display on the operator HMI while every parameter writes atomically to SQL, TDMS, and MES queues."
                }
              ].map((item) => (
                <div key={item.step}>
                  <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{item.step}</h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Factory Throughput Benefits */}
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Production Impact
              </span>
              <h3 className={sectionHeadingClass}>Built for 24/7 Production Throughput</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 text-xs sm:text-sm text-slate-800 font-semibold">
              {[
                "Repeatable kelvin probe accuracy across continuous plant shifts",
                "Zero manual data entry with automated QR serial binding",
                "Rapid recipe changeover between cell capacities and form factors",
                "Hardware emergency stop, light curtains & acrylic operator guarding",
                "Modular NI PXI / CompactDAQ architecture ready for conveyor integration",
                "Turnkey commissioning, Gage R&R support & calibration utilities"
              ].map((benefit) => (
                <div key={benefit} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#E7651A] shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── AI Vision PCB Inspection Tester ─── */}
      {productId === 'ai-vision-tester' && (
        <div className={paddedWrapperClass}>
          <div className="space-y-5">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Optical Inspection Architecture
              </span>
              <h3 className={sectionHeadingClass}>AI Vision PCB Screening Subsystems</h3>
            </div>
            <div className="divide-y divide-slate-300 border-y border-slate-300">
              {[
                { num: "01", title: "Enclosed Anti-Glare Optical Hood", desc: "Rigid brushed-aluminum and acrylic bay shields inspection zones from variable overhead plant lighting." },
                { num: "02", title: "Structured Multi-Angle Ring Illumination", desc: "Programmable LED zones highlight solder fillets, silkscreen markings, and shiny lead surfaces clearly." },
                { num: "03", title: "Component & Polarity Verification", desc: "Identifies missing parts, tombstones, skew, reversed diodes, and IC pin-1 orientation faults." },
                { num: "04", title: "Solder Joint & Connector Screening", desc: "Evaluates fine-pitch solder bridges, header pin straightness, and variant build switches." },
                { num: "05", title: "Recipe-Driven Multi-Board Changeover", desc: "Barcode scanning switches inspection coordinates and pass thresholds automatically per PCB part number." },
                { num: "06", title: "Annotated Defect Capture & MES Sync", desc: "Saves pass/fail results alongside cropped defect images tied directly to each board serial code." }
              ].map((feat) => (
                <div key={feat.num} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                  <div className="md:col-span-5 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-black text-[#E7651A]">{feat.num}</span>
                    <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{feat.title}</h4>
                  </div>
                  <p className="md:col-span-7 text-xs sm:text-sm text-slate-700 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Edge Vision Inference
              </span>
              <h3 className={sectionHeadingClass}>Real-Time ONNX Defect Scoring &amp; Heatmap Verification</h3>
            </div>
            <div className="w-full overflow-hidden border border-slate-300 bg-white">
              <img
                src="/AI Machine Vision Inspection Station - clean.png"
                alt="VEST Innovations AI Machine Vision Inspection Station executing inline optical and PCB defect screening"
                className="w-full h-[300px] sm:h-[360px] md:h-[400px] object-cover object-center"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              VEST Innovations deploys calibrated industrial optics paired with local ONNX neural models and deterministic pass/fail thresholds. Operators see instant OK/NG counts, anomaly localization heatmaps, and component bounding boxes right on the station display without waiting on cloud round-trips.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Multi-angle dome and coaxial lighting eliminates glossy solder reflections to score tombstones, solder bridges, lifted leads, and OCR date codes in milliseconds per PCB zone—supporting rapid Golden Sample updates as board revisions evolve.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Edge Inference', value: '< 35 ms ONNX / TensorRT' },
                { label: 'Defect Scope', value: 'Polarity, Solder, OCR & Pins' },
                { label: 'Line Trigger', value: 'SMEMA & Hardware Strobe' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2340] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['ONNX Edge Runtime', 'VEST Innovations Optics', 'Anomaly Heatmaps', 'Inline SMEMA Triggering'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Unified Line Software
              </span>
              <h3 className={sectionHeadingClass}>LabVIEW Vision, PXI &amp; SQL MES Traceability</h3>
            </div>
            <div className="w-full overflow-hidden border border-slate-300 bg-white">
              <img
                src="/LabVIEW Vision Inspection Workstation.png"
                alt="VEST Innovations NI PXI chassis and LabVIEW automated measurement workstation"
                className="w-full h-[300px] sm:h-[360px] md:h-[400px] object-cover object-center"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Combined with NI PXI instrumentation inside VEST Innovations software suites, the station fuses optical assembly inspection with live electrical signature checks in a single workcell—committing every board recipe, verdict, and cropped image directly into SQL and plant MES records.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Scanning a serial QR automatically loads the matching camera exposure, LED intensity, and NI TestStand ROI recipe—eliminating manual operator changeovers across mixed-model SMT production runs.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Dual Check', value: 'Optical + PXI Electrical Fusion' },
                { label: 'Auto Recipe', value: 'QR-Driven Part Changeover' },
                { label: 'Audit Trail', value: 'Defect Crops & SQL Verdicts' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2340] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['LabVIEW Vision', 'NI PXI Synchronization', 'Auto Recipe Switching', 'SQL / MES Audit Log'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-5 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Execution Sequence
              </span>
              <h3 className={sectionHeadingClass}>4-Stage Inline Vision Workflow</h3>
            </div>
            <div className="border-l-2 border-[#E7651A] pl-5 sm:pl-7 space-y-5">
              {[
                { step: "01. Barcode Intake & Board Nesting", desc: "Operator or SMEMA conveyor indexes the populated PCBA onto datum pins and reads the board serial." },
                { step: "02. Multi-Angle Illumination Capture", desc: "Overhead industrial optics acquire distortion-free images across defined field-of-view zones." },
                { step: "03. AI Model & Geometric Scoring", desc: "LabVIEW vision pipelines verify placement, polarity, markings, and solder regions against reference tolerances." },
                { step: "04. Pass Release & Visual Audit Log", desc: "Operator HMI flags any failed designator visually while logging full verdicts and defect crops to MES." }
              ].map((item) => (
                <div key={item.step}>
                  <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{item.step}</h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── ECU Functional Tester ─── */}
      {productId === 'ecu-functional-tester' && (
        <div className={paddedWrapperClass}>
          <div className="space-y-5">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Validation Architecture
              </span>
              <h3 className={sectionHeadingClass}>ECU Black-Box Test Subsystems</h3>
            </div>
            <div className="divide-y divide-slate-300 border-y border-slate-300">
              {[
                { num: "01", title: "19-Inch NI PXI & CompactDAQ Rack", desc: "Houses programmable battery/ignition supplies, switching cards, and isolated measurement modules." },
                { num: "02", title: "Analog, Resistance & PWM Emulation", desc: "Simulates NTC thermistors, speed sensors, throttle pedals, and crank/cam waveforms cleanly." },
                { num: "03", title: "Vehicle Bus & Diagnostic Verification", desc: "Exercises CAN, CAN-FD, LIN, RS422, and SENT traffic with UDS diagnostic frame checking." },
                { num: "04", title: "Fault Injection Relay Matrix", desc: "Verifies safe cut-off and DTC reporting under short-to-battery, short-to-ground, and open-circuit faults." },
                { num: "05", title: "Quick-Latch Harness Fixture", desc: "Ergonomic zero-insertion-force mating block protects production ECU pins across continuous test cycles." },
                { num: "06", title: "NI TestStand Automated Traceability", desc: "Executes deterministic limit checks with ATML/SQL reporting and parallel multi-DUT expansion options." }
              ].map((feat) => (
                <div key={feat.num} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                  <div className="md:col-span-5 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-black text-[#E7651A]">{feat.num}</span>
                    <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{feat.title}</h4>
                  </div>
                  <p className="md:col-span-7 text-xs sm:text-sm text-slate-700 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Bus &amp; Diagnostic Validation
              </span>
              <h3 className={sectionHeadingClass}>CAN, CAN-FD, LIN &amp; Automotive Ethernet Monitoring</h3>
            </div>
            <div className="w-full py-3 px-4 overflow-hidden border border-slate-300 bg-[#f2f2f2] flex items-center justify-center">
              <img
                src="/ValueCAN 4-2EL Diagnostic Interfaces.png"
                alt="Intrepid ValueCAN 4-2EL DB26, MULTI, and OBD2 DoIP/CAN/LIN diagnostic interfaces"
                className="w-full max-h-[380px] object-contain object-center mix-blend-multiply"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              VEST Innovations equips the ECU Functional Tester with industrial NI Automotive Ethernet, CAN/CAN-FD, LIN, and FlexRay transceivers to exercise production controller firmware end-to-end—reading DTC fault memory, verifying frame timing, and confirming wake/sleep current budgets.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Native DBC and LDF database parsing runs automated ISO 14229 UDS security seed-key unlocks, DID verification, and DoIP over 100BASE-T1 Ethernet—keeping gateway, ADAS, and BMS controllers deterministic at full bus utilization.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Bus Interfaces', value: 'CAN-FD, LIN & 100BASE-T1' },
                { label: 'Diagnostics', value: 'UDS ISO 14229 & DoIP / DTC' },
                { label: 'Frame Sync', value: 'DBC / LDF Real-Time Decode' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2340] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['CAN / CAN-FD & LIN', 'Automotive Ethernet', 'UDS Diagnostics', 'VEST Innovations ATE'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Relay &amp; Fault Matrix
              </span>
              <h3 className={sectionHeadingClass}>Programmable I/O Stimulus &amp; Fault Switching Hardware</h3>
            </div>
            <div className="w-full py-3 px-4 overflow-hidden border border-slate-300 bg-[#f2f2f2] flex items-center justify-center">
              <img
                src="/Automated IO Stimulus Matrix.png"
                alt="VEST Innovations custom automated IO stimulus and fault injection switching matrix boards"
                className="w-full max-h-[380px] object-contain object-center mix-blend-multiply"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Custom multilayer switching matrices built by VEST Innovations route programmable analog sensors, PWM signals, short-to-battery/ground faults, and open-circuit injections safely under NI TestStand control—validating ECU hardware protection without manual probe rewiring.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Integrated resistor-decade banks emulate NTC temperature curves and Hall/wheel-speed waveforms while high-current relays test inductive relay drivers and verify thermal shutdown thresholds repeatably.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Fault Modes', value: 'Short-to-Bat / GND & Open' },
                { label: 'Sensor Emulation', value: 'NTC Decade, PWM & Analog' },
                { label: 'Load Banks', value: 'Programmable Solenoid & LED' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2340] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['Automated Fault Matrix', 'Short / Open Injection', 'Custom PCB Routing', 'NI TestStand Control'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-5 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Execution Sequence
              </span>
              <h3 className={sectionHeadingClass}>4-Stage Functional Test Flow</h3>
            </div>
            <div className="border-l-2 border-[#E7651A] pl-5 sm:pl-7 space-y-5">
              {[
                { step: "01. Connector Docking & Serial Scan", desc: "Sealed BMS, VCU, or MCU docks into the harness fixture and loads its part-specific TestStand sequence." },
                { step: "02. Quiescent & Active Current Check", desc: "Controlled battery rails energize the controller while measuring sleep and wake current consumption." },
                { step: "03. I/O Stimulus & Protocol Check", desc: "Simulated sensor inputs drive real output loads while verifying CAN/LIN telemetry and PWM drivers." },
                { step: "04. Fault Injection & MES Commit", desc: "Boundary shorts validate safe fault flags before writing full unit parametric records to factory MES." }
              ].map((item) => (
                <div key={item.step}>
                  <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{item.step}</h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── End-of-Line (EOL) Tester ─── */}
      {productId === 'end-of-line-tester' && (
        <div className={paddedWrapperClass}>
          <div className="space-y-5">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Production Architecture
              </span>
              <h3 className={sectionHeadingClass}>End-of-Line Probing &amp; Flashing Subsystems</h3>
            </div>
            <div className="divide-y divide-slate-300 border-y border-slate-300">
              {[
                { num: "01", title: "Pneumatic Spring-Pin Probe Head", desc: "Precision-guided bed-of-nails plates probe PCB pads reliably without stressing solder joints." },
                { num: "02", title: "Enclosed Safety Guarding & Interlocks", desc: "Brushed steel and glass enclosure pairs light curtains or dual-hand start switches for operator safety." },
                { num: "03", title: "Unpowered Short & Open Screening", desc: "Confirms zero power-rail shorts prior to energizing DC supplies and downstream drivers." },
                { num: "04", title: "Integrated Bootloader Programming", desc: "Flashes production firmware and trim constants over JTAG, SWD, or vehicle buses inside the same nest." },
                { num: "05", title: "Keyed Quick-Change Cassette Kits", desc: "Reuses the core NI instrumentation cabinet across multiple board assemblies via auto-ID fixture cassettes." },
                { num: "06", title: "FPY Tracking & Pass-Only Labeling", desc: "Prints serialized barcode/QR labels strictly upon full pass while archiving parametric logs to MES." }
              ].map((feat) => (
                <div key={feat.num} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                  <div className="md:col-span-5 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-black text-[#E7651A]">{feat.num}</span>
                    <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{feat.title}</h4>
                  </div>
                  <p className="md:col-span-7 text-xs sm:text-sm text-slate-700 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Probing &amp; Serialization
              </span>
              <h3 className={sectionHeadingClass}>Spring-Pin Nest Clamping &amp; Automated QR Binding</h3>
            </div>
            <div className="w-full py-3 px-4 overflow-hidden border border-slate-300 bg-[#f2f2f2] flex items-center justify-center">
              <img
                src="/Industrial QR Scanning Clamp Machine.png"
                alt="VEST Innovations End-of-Line spring-pin pogo probe PCB clamping fixture with overhead 2D barcode scanner"
                className="w-full max-h-[380px] object-contain object-center mix-blend-multiply"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Each End-of-Line nest engineered by VEST Innovations aligns spring-loaded gold pogo probes over PCBA test pads while fixed optical scanners bind every unit serial number prior to firmware flashing and rail power-up. Keyed cassette tooling swaps rapidly across PCB variants.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Guided linear shafts and ESD-safe Delrin pressure fingers prevent board flex over sensitive BGA/MLCC packages, while automated barcode interlocks block skipped upstream SMT or AOI units before probing begins.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Probe Contact', value: 'Gold Spring-Pin Bed-of-Nails' },
                { label: 'Board Handling', value: 'ESD Delrin No-Flex Clamping' },
                { label: 'Tooling Swap', value: 'Keyed ID Plug Cassettes' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2340] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['Spring-Pin Bed-of-Nails', 'Overhead 2D Scanner', 'Quick-Change Cassettes', 'VEST Innovations Tooling'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Safety &amp; Factory Cell
              </span>
              <h3 className={sectionHeadingClass}>Interlocked Shop-Floor Bay &amp; LabVIEW Pass/Fail Station</h3>
            </div>
            <div className="w-full py-3 px-4 overflow-hidden border border-slate-300 bg-white flex items-center justify-center">
              <img
                src="/Automated Test System and LabVIEW Workstation.png"
                alt="VEST Innovations multi-bay End-of-Line automated test station with programmable instruments and LabVIEW test screen"
                className="w-full max-h-[520px] object-contain object-center"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Built for continuous manufacturing lines by VEST Innovations, the enclosed production station pairs safety light curtains, pneumatic hold-down interlocks, and multi-color status towers with deterministic LabVIEW PASS/FAIL gating so only fully verified boards proceed to label printing.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Integrated JTAG/SWD gang programmers load signed bootloader firmware and unique MAC/UID keys in-line before functional sweep steps run—quarantining failed units automatically and printing tamper-proof QR labels strictly on PASS.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Safety Interlock', value: 'Light Curtain & Dual E-Stop' },
                { label: 'Inline Flash', value: 'JTAG / SWD & Key Provision' },
                { label: 'Yield Gate', value: 'Pass-Only Zebra Label Print' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2340] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['Safety Light Curtains', 'JTAG / SWD Flashing', 'Pass-Only Labeling', 'First Pass Yield MES'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-5 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Execution Sequence
              </span>
              <h3 className={sectionHeadingClass}>4-Stage Production EOL Flow</h3>
            </div>
            <div className="border-l-2 border-[#E7651A] pl-5 sm:pl-7 space-y-5">
              {[
                { step: "01. Serial Scan & Safety Clamp", desc: "Barcode intake verifies work order readiness and engages pneumatic spring-pin contact safely." },
                { step: "02. Resistance & Rail Bring-Up", desc: "Pre-power continuity checks clear before regulated voltage rails power up the board." },
                { step: "03. Flashing & Functional Verification", desc: "Bootloader image loads cleanly followed by digital, analog, PWM, and communication verification." },
                { step: "04. Release, Label Print & Sync", desc: "Automatic pass label printing and SQL/REST MES logging keep First Pass Yield auditable." }
              ].map((item) => (
                <div key={item.step}>
                  <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{item.step}</h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── Radio Frequency (RF) Tester ─── */}
      {productId === 'radio-frequency-tester' && (
        <div className={paddedWrapperClass}>
          <div className="space-y-5">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                RF Isolation Architecture
              </span>
              <h3 className={sectionHeadingClass}>Shielded Chamber &amp; Measurement Subsystems</h3>
            </div>
            <div className="divide-y divide-slate-300 border-y border-slate-300">
              {[
                { num: "01", title: "RF-Shielded Machined Enclosure", desc: "Heavy conductive gaskets isolate internal DUT measurements from noisy factory RF bands." },
                { num: "02", title: "Pyramidal Absorber Cavity Lining", desc: "Minimizes internal wall reflections for stable radiated and near-field antenna testing." },
                { num: "03", title: "Filtered Power & Data Bulkheads", desc: "Decoupled DC, CAN, USB, and Ethernet feedthroughs prevent cabling from leaking external EMI." },
                { num: "04", title: "Coaxial SMA & Multi-Antenna Switching", desc: "Low-loss coaxial paths route GNSS, cellular, BLE, and Wi-Fi channels to precision RF analyzers." },
                { num: "05", title: "Manual Bench & Pneumatic Line Formats", desc: "Available as compact toggle-latch R&D chambers or automated pneumatic production stations." },
                { num: "06", title: "Combined DC + Wireless Sequencing", desc: "LabVIEW software coordinates current drain, RF calibration, and spectrum pass limits in one run." }
              ].map((feat) => (
                <div key={feat.num} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                  <div className="md:col-span-5 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-black text-[#E7651A]">{feat.num}</span>
                    <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{feat.title}</h4>
                  </div>
                  <p className="md:col-span-7 text-xs sm:text-sm text-slate-700 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                RF &amp; DC Instrumentation
              </span>
              <h3 className={sectionHeadingClass}>Integrated Vector Signal Analyzer &amp; Precision DC Stack</h3>
            </div>
            <div className="w-full py-3 px-4 overflow-hidden border border-slate-300 bg-[#f2f2f2] flex items-center justify-center">
              <img
                src="/Precision NI Laboratory Instrument Stack.png"
                alt="VEST Innovations RF Tester NI PXIe-5668 signal analyzer, programmable DC power supply, and CompactDAQ instrument stack"
                className="w-full max-h-[380px] object-contain object-center mix-blend-multiply"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              VEST Innovations unifies RF spectrum analyzers, vector signal transceivers (VST), high-resolution digital multimeters, and programmable DC supplies into a single station. Filtered chamber bulkheads allow clean transmit-power, frequency-accuracy, and current-draw validation without external shop-floor EMI leakage.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Sub-nanosecond PXIe backplane triggering synchronizes DC rail brownout ramps and sleep/active current profiling directly with TX bursts—capturing Error Vector Magnitude (EVM), Adjacent Channel Power (ACP), spurious emissions, and Rx sensitivity curves across BLE, Wi-Fi 6/6E, UWB, Sub-GHz, and 5G/LTE telematics modules in one automated pass.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'RF & Modulation', value: 'EVM, ACP, Spurious & RX PER' },
                { label: 'DC Profiling', value: 'µA Sleep to Peak TX Current' },
                { label: 'Clock & Sync', value: '10 MHz PXIe Backplane Reference' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2340] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['NI PXIe Signal Analyzer', 'Filtered DC & EMI Ports', 'Coaxial SMA Paths', 'EVM & ACP Sweeps', 'VEST Innovations RF ATE'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Automated Calibration
              </span>
              <h3 className={sectionHeadingClass}>LabVIEW PXI RF Sequencing &amp; Path-Loss Compensation</h3>
            </div>
            <div className="w-full py-3 px-4 overflow-hidden border border-slate-300 bg-[#f2f2f2] flex items-center justify-center">
              <img
                src="/NI PXIe-1092 SystemLink Timing Analysis.png"
                alt="VEST Innovations NI PXIe-1092 modular chassis with NI SystemLink timing analysis monitor"
                className="w-full max-h-[380px] object-contain object-center mix-blend-multiply"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Automated LabVIEW test executive routines store coaxial fixture path-loss tables per antenna port and band—giving engineering and production teams fast, shift-to-shift repeatability across BLE, Wi-Fi, GNSS, and cellular modules.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              During fixture commissioning, golden-reference or VNA insertion-loss sweeps generate versioned S21/path-loss lookup profiles across 400 MHz to 7.125 GHz. At runtime, NI TestStand dynamically de-embeds coax switch-matrix, coupler, and splitter attenuation per channel while streaming timing traces, RF verdicts, and serial barcodes to TDMS and factory MES databases.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Frequency Span', value: '400 MHz – 7.125 GHz Loss Tables' },
                { label: 'Switch Routing', value: 'Automated Coaxial SPDT / Matrix' },
                { label: 'Traceability', value: 'NI SystemLink, TDMS & SQL Logs' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2340] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['Path-Loss Calibration', 'BLE / Wi-Fi / GNSS', 'LabVIEW PXIe Executive', 'Coaxial Switch Matrix', 'Serial Trace Archiving'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Digital Twin &amp; Station Walkthrough
              </span>
              <h3 className={sectionHeadingClass}>RF &amp; Coaxial Cable Test Bench in Action</h3>
            </div>
            <div className="relative w-full aspect-video min-h-[280px] sm:min-h-[400px] overflow-hidden border border-slate-300 bg-black shadow-sm">
              <video
                src="https://res.cloudinary.com/ymk97lcd/video/upload/v1798526112/VEST_RF_cable_test_bench_film.mp4"
                poster="/shielded-rf-test-chamber-ate.jpg"
                autoPlay
                muted
                loop
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              >
                Your browser does not support the video tag.
              </video>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Full digital-twin preview of the VEST Innovations enclosed RF and cable test bench—combining pneumatic probe actuation, shielded PXIe RF instrumentation, operator safety interlocks, and live LabVIEW pass/fail dashboards on the production floor.
            </p>
          </div>
          <div className="space-y-5 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Execution Sequence
              </span>
              <h3 className={sectionHeadingClass}>4-Stage Wireless Validation Flow</h3>
            </div>
            <div className="border-l-2 border-[#E7651A] pl-5 sm:pl-7 space-y-5">
              {[
                { step: "01. Non-Conductive Nest Docking", desc: "Wireless PCB or sealed telematics module seats repeatably inside the absorber cradle." },
                { step: "02. Gasket Seal & Lid Interlock", desc: "Closing the shielded chamber compresses the RF gasket and triggers the automated sequence." },
                { step: "03. DC Check & RF Sweep Execution", desc: "Station confirms power draw before running TX power, frequency offset, and RX link checks." },
                { step: "04. Pass/Fail Grading & Serial Log", desc: "Spectrum measurements and link verdicts archive directly against the device serial ID." }
              ].map((item) => (
                <div key={item.step}>
                  <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{item.step}</h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── Vehicle Test Bench ─── */}
      {productId === 'vehicle-test-bench' && (
        <div className={paddedWrapperClass}>
          <div className="space-y-5">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Bench Architecture
              </span>
              <h3 className={sectionHeadingClass}>Vehicle Subsystem &amp; Breakout Rig</h3>
            </div>
            <div className="divide-y divide-slate-300 border-y border-slate-300">
              {[
                { num: "01", title: "Modular Extruded Aluminum Rig", desc: "Heavy-duty T-slot frame on locking casters mounts ECUs, relays, and display clusters openly." },
                { num: "02", title: "Authentic OEM Wiring Harness Layout", desc: "Preserves real connector mating, branch routing, and fuse-box distribution across subsystems." },
                { num: "03", title: "DIN Breakout & Fault Terminal Strip", desc: "Exposes test points cleanly for oscilloscope probing and non-destructive fault toggles." },
                { num: "04", title: "Lower-Bay DC Supply & Load Rack", desc: "Provides stable vehicle battery/ignition voltage profiles alongside programmable output loads." },
                { num: "05", title: "Multi-Controller Network Monitoring", desc: "Integrates CAN, CAN-FD, and LIN bus taps for simultaneous multi-ECU debug and soak capture." },
                { num: "06", title: "Interactive & Scripted Regression", desc: "Supports manual engineering troubleshooting as well as automated LabVIEW endurance test loops." }
              ].map((feat) => (
                <div key={feat.num} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                  <div className="md:col-span-5 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-black text-[#E7651A]">{feat.num}</span>
                    <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{feat.title}</h4>
                  </div>
                  <p className="md:col-span-7 text-xs sm:text-sm text-slate-700 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Vehicle System Emulation
              </span>
              <h3 className={sectionHeadingClass}>Full-Loom Powertrain &amp; Subsystem Integration Bay</h3>
            </div>
            <div className="w-full overflow-hidden border border-slate-300 bg-white">
              <img
                src="/SEL-451 Protection Control Rack.png"
                alt="VEST Innovations Automotive Vehicle Test Bench protection relay and control panel integration"
                className="w-full h-[300px] sm:h-[360px] md:h-[400px] object-cover object-center"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Designed by VEST Innovations to bridge component rigs and road vehicles, the Vehicle Test Bench links ECUs, instrument clusters, actuators, and authentic OEM harnesses together—enabling controlled brownout, load-step, and interoperability testing indoors.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Industrial SEL/breaker protection panels supervise high-current distribution buses alongside programmable battery emulators capable of ISO 16750-2 cold-crank dips and alternator load-dump transients across complete vehicle wiring looms.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Loom Layout', value: 'Authentic OEM Connectors' },
                { label: 'Power Transients', value: 'ISO 16750 Crank & Brownout' },
                { label: 'Protection Bay', value: 'Breaker & Relay Supervision' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2340] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['OEM Harness Integration', 'Multi-ECU Soak Testing', 'DIN Breakout Jacks', 'VEST Innovations Rig'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Automated Data Logging
              </span>
              <h3 className={sectionHeadingClass}>VEST LabVIEW Regression &amp; Waveform Telemetry</h3>
            </div>
            <div className="w-full overflow-hidden border border-slate-300 bg-[#f2f2f2] py-3 px-4 flex items-center justify-center">
              <img
                src="/Tektronix WFM 7200 Waveform Monitor.png"
                alt="Tektronix WFM 7200 waveform and vector telemetry monitor"
                className="w-full max-h-[380px] object-contain object-center mix-blend-multiply"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Every bench deploys with VEST Innovations LabVIEW test automation software and CompactDAQ/PXI hardware to capture synchronized voltage rails, analog sensor profiles, and CAN/LIN bus frames continuously—accelerating root-cause debugging across platform releases.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Continuous ring-buffer pre-trigger logging correlates glitch events on power rails directly with dropped CAN arbitration frames or cluster freeze states—generating timestamped TDMS waveform archives and regression comparison reports overnight.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Time Alignment', value: 'CAN / LIN + Analog Sync' },
                { label: 'Fault Capture', value: 'Pre-Trigger Ring Buffering' },
                { label: 'Soak Automation', value: '24/7 Nightly Regression Reports' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E7651A]">{spec.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2340] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {['VEST Automation Suite', 'Synchronized Waveforms', 'CAN / LIN Capture', 'Automated Regression'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white text-slate-800 text-xs font-semibold border border-slate-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-5 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Execution Sequence
              </span>
              <h3 className={sectionHeadingClass}>4-Stage Bench Validation Flow</h3>
            </div>
            <div className="border-l-2 border-[#E7651A] pl-5 sm:pl-7 space-y-5">
              {[
                { step: "01. Subsystem Mounting & Harness Mate", desc: "ECUs, clusters, and switches clamp onto T-slot rails and plug into the platform loom." },
                { step: "02. Protected Rail & Breaker Bring-Up", desc: "Lower-bay power racks energize ignition and main battery buses through platform breakers." },
                { step: "03. Scenario & Fault Stimulation", desc: "Engineers stimulate sensors, voltage dips, or open circuits via breakout switches or automated scripts." },
                { step: "04. Bus Trace & Waveform Logging", desc: "Network traces and analog measurements capture multi-controller interactions prior to road trials." }
              ].map((item) => (
                <div key={item.step}>
                  <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{item.step}</h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── VEST ERP Distinct Tabbed Architecture, Visual Showcase, Matrix & Rollout Timeline ─── */}
      {productId === 'erp' && <VestErpInDepthSpecs wrapperClass={paddedWrapperClass} />}

      {/* ─── RepairSync In-Depth Capabilities, Workflow & Shop-Owner Benefits ─── */}
      {productId === 'repairsync' && (
        <div className={paddedWrapperClass}>
          {/* 1. Core Repair Shop Capabilities (All 8 Pillars) */}
          <div className="space-y-4">
            <h3 className={sectionHeadingClass}>Everything Your Repair Shop Needs, In One App</h3>
            <p className="text-base text-slate-700 leading-relaxed font-medium">
              Built for shop owners—not IT departments. With no complex setup or training manuals, any technician who can use WhatsApp can log a complete device intake ticket in under 60 seconds while RepairSync automates customer updates, spare-part accounting, and team payroll.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 pt-2">
              {[
                {
                  title: "Repair Ticket Tracking",
                  desc: "A clear, visual 6-stage status pipeline so every device's exact stage is always visible across front desk and technician benches."
                },
                {
                  title: "Automated WhatsApp Updates",
                  desc: "Customers receive automatic WhatsApp notifications the moment their repair status moves forward—eliminating endless inbound calls."
                },
                {
                  title: "Itemized Billing & True Profit",
                  desc: "Combine spare parts, labor charges, and cost-versus-sell margins to track net profit per ticket (restricted strictly to shop admins)."
                },
                {
                  title: "Purchases & Spare-Parts Stock",
                  desc: "Log vendor part purchases, allocate stock straight into active job billing, and return unused spare parts accurately at day's end."
                },
                {
                  title: "Staff Attendance & Payroll",
                  desc: "Record daily punch-in, punch-out, and break logs with automated wage calculations tied directly to verified working hours."
                },
                {
                  title: "Role-Based Access Control",
                  desc: "Technicians focus strictly on assigned jobs, diagnostics, and repairs while owners retain exclusive visibility into costs, profits, and payroll."
                },
                {
                  title: "Private Customer Self-Tracking",
                  desc: "Generate a dedicated, private tracking link for every receipt so customers can check live repair progress anytime without calling."
                },
                {
                  title: "Multi-Shop Unified Control",
                  desc: "Scale seamlessly from a single store to multiple repair branches with centralized stock, staff logs, and cross-store oversight."
                }
              ].map((card, idx) => (
                <div key={idx} className="space-y-1.5">
                  <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{card.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. One Pipeline, From Intake to Pickup */}
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <h3 className={sectionHeadingClass}>One Pipeline, From Intake to Pickup</h3>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Every customer device follows an auditable six-step lifecycle from counter check-in to final payment and review follow-up.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-7 pt-2">
              {[
                {
                  step: "01",
                  title: "Intake: Received & Logged",
                  points: [
                    "Record device model, physical condition, and reported issue in under 60 seconds",
                    "Send digital intake receipts straight to the customer's phone",
                    "Eliminate lost paper job cards before bench diagnosis"
                  ]
                },
                {
                  step: "02",
                  title: "Precision Diagnosing",
                  points: [
                    "Log centralized diagnostic checks to pinpoint faults accurately",
                    "Attach photos of internal component condition and private technician notes",
                    "Identify exact required spare parts before quoting"
                  ]
                },
                {
                  step: "03",
                  title: "Awaiting Approval",
                  points: [
                    "Share itemized repair quotes automatically over WhatsApp",
                    "Capture one-tap mobile customer confirmation prior to work",
                    "Lock in transparent pricing with zero billing surprises"
                  ]
                },
                {
                  step: "04",
                  title: "Active Repairing",
                  points: [
                    "Assign dedicated technicians to specific tickets",
                    "Track active repair duration and consume inventory parts dynamically",
                    "Broadcast internal status transitions across the repair floor"
                  ]
                },
                {
                  step: "05",
                  title: "Ready for Pickup",
                  points: [
                    "Complete quality assurance verification checklists before release",
                    "Trigger an instant automated WhatsApp pickup alert upon completion",
                    "Stop repetitive manual follow-up calls from the front counter"
                  ]
                },
                {
                  step: "06",
                  title: "Delivered & Settled",
                  points: [
                    "Generate final itemized invoices with multi-mode payment settlement",
                    "Close completed tickets cleanly in one click",
                    "Trigger automated customer feedback and review requests"
                  ]
                }
              ].map((stage) => (
                <div key={stage.step} className="space-y-2">
                  <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#E7651A]">
                    Stage {stage.step}
                  </div>
                  <h4 className="text-base font-bold text-slate-900">{stage.title}</h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                    {stage.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="text-[#E7651A] font-black">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Operational Advantage for Shop Owners */}
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className={sectionHeadingClass}>Built for Shop Owners, Not IT Departments</h3>
              <a
                href="https://repairsys.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B2340] hover:bg-[#E7651A] text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
              >
                <span>Open RepairSync Live Portal</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-xs sm:text-sm text-slate-700 font-semibold">
              {[
                "Zero training manuals or complex setup—go live the same day",
                "Create a full repair intake ticket in under 60 seconds",
                "View net profit per ticket with admin-only cost visibility",
                "Prevent stock shrinkage with purchase tracking and day-end part returns"
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#E7651A] font-black">•</span>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── LPGConnect In-Depth Delivery Workflow, Example Calculation & Owner Controls ─── */}
      {productId === 'lpgconnect' && (
        <div className={paddedWrapperClass}>
          {/* 1. How a Delivery Works (4-Step Workflow) */}
          <div className="space-y-4">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block">
              End-to-End Agency Operations
            </span>
            <h3 className={sectionHeadingClass}>How a Delivery Works</h3>
            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
              Every cylinder dispatched from your godown is accounted for—from vehicle loading and customer drop-off to payment collection and empty recovery.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-7 pt-2">
              {[
                {
                  step: "01",
                  title: "Load the Vehicle",
                  points: [
                    "Assign filled cylinders from the godown to a vehicle or delivery staff member",
                    "Check live stock by gas type (domestic, commercial, industrial) and exact location",
                    "Prevent route mismatches with driver-wise vehicle load verification sheets",
                    "Track remaining unsold cylinders returning to the godown at shift close"
                  ]
                },
                {
                  step: "02",
                  title: "Record the Delivery",
                  points: [
                    "Select the customer and enter filled cylinders delivered plus empties collected",
                    "Add regulators, hoses, stoves, or other accessories sold on the same trip",
                    "Bill accessories separately for walk-in counter or standalone accessory orders",
                    "Capture doorstep transactions rapidly on Android even during peak delivery hours"
                  ]
                },
                {
                  step: "03",
                  title: "Invoice and Collect Payment",
                  points: [
                    "Generate a clean, GST-ready PDF invoice immediately upon delivery",
                    "Record full or partial Cash, UPI, or Bank transfer payments (including split modes)",
                    "Send the PDF bill automatically when WhatsApp invoicing is configured",
                    "Support instant Bluetooth thermal receipt printing for field drivers"
                  ]
                },
                {
                  step: "04",
                  title: "Follow Up on Balances",
                  points: [
                    "Use the customer statement to review past invoices, payments, and money still owed",
                    "Track outstanding empty cylinders per customer and log returns when collected later",
                    "Spot overdue credit limits and long-pending empties with aging alerts",
                    "Share updated balance & empty statements over WhatsApp in one tap"
                  ]
                }
              ].map((stage) => (
                <div key={stage.step} className="space-y-2">
                  <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#E7651A]">
                    Step {stage.step}
                  </div>
                  <h4 className="text-base font-bold text-[#0B2340]">{stage.title}</h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                    {stage.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="text-[#E7651A] font-black">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 1B. Mobile & Agency Dashboard Showcase */}
          <div className="space-y-3 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Live Mobile Interface
              </span>
              <h3 className={sectionHeadingClass}>App Screens: Home, Reports &amp; Cylinder Stock</h3>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm p-2 sm:p-4">
              <img
                src="/Gas Business App Dashboard Mockup (1).png"
                alt="LPGConnect Android App Screens showing Home Sales Dashboard, Export Excel Reports, and Cylinder Stock Ledger across Godown, Vehicles and Customers"
                loading="lazy"
                className="w-full h-auto block object-contain rounded-lg"
              />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 text-center">
              LPGConnect Field &amp; Owner Screens — Daily Collections, Excel/Print Reports, Godown Transfers &amp; Cylinder Stock
            </p>
          </div>

          {/* 2. Real-World Example Delivery Breakdown */}
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Live Ledger Reconciliation
              </span>
              <h3 className={sectionHeadingClass}>Example Delivery Breakdown</h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5 leading-relaxed">
                A restaurant receives <strong>3 filled cylinders</strong> and returns <strong>2 empties</strong>. It pays <strong>INR 4,000</strong> on an <strong>INR 6,000</strong> bill. With no previous balance or empties due, LPGConnect automatically updates both cash and cylinder ledgers:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
              <div className="bg-white p-4 border border-slate-300 shadow-sm">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Cylinders Flow</div>
                <div className="text-lg font-black text-[#0B2340] mt-1">3 Filled Out</div>
                <div className="text-xs font-semibold text-slate-600 mt-0.5">2 Empties Collected</div>
              </div>
              <div className="bg-white p-4 border border-slate-300 shadow-sm">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Invoice &amp; Payment</div>
                <div className="text-lg font-black text-[#0B2340] mt-1">INR 4,000 Paid</div>
                <div className="text-xs font-semibold text-slate-600 mt-0.5">On INR 6,000 Total Bill</div>
              </div>
              <div className="bg-white p-4 border-2 border-[#E7651A] shadow-sm">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#E7651A]">Balance to Collect</div>
                <div className="text-lg font-black text-[#0B2340] mt-1">INR 2,000 Due</div>
                <div className="text-xs font-semibold text-slate-600 mt-0.5">Added to Customer Statement</div>
              </div>
              <div className="bg-white p-4 border-2 border-[#0B2340] shadow-sm">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#0B2340]">Empty Recovery</div>
                <div className="text-lg font-black text-[#E7651A] mt-1">1 Empty Pending</div>
                <div className="text-xs font-semibold text-slate-600 mt-0.5">Tracked Until Returned</div>
              </div>
            </div>
          </div>

          {/* 3. What Agency Owners Can Manage */}
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E7651A] block mb-1.5">
                Complete Agency Governance
              </span>
              <h3 className={sectionHeadingClass}>What Agency Owners Can Manage</h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                Built to give distributors and agency owners total control over godown inventory, cash flow, and team accountability across Windows desktops and Android mobiles:
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 pt-2">
              {[
                {
                  title: "Supplier Purchases & Refill Logs",
                  desc: "Record bulk plant/distributor purchases, log filled arrivals and empty dispatches back to suppliers, and maintain exact landed cost history."
                },
                {
                  title: "Cylinder & Accessory Stock Updates",
                  desc: "Update opening balances, damage/defective cylinder write-offs, and gas-wise godown vs. vehicle stock across domestic, commercial, and industrial variants."
                },
                {
                  title: "Role-Based Staff Permissions",
                  desc: "Assign clear permissions for delivery boys, godown keepers, and billing staff—keeping purchase margins, profit summaries, and delete controls restricted to owners."
                },
                {
                  title: "Shifts, Sales & Collection Reviews",
                  desc: "Close daily driver or counter shifts with transparent Cash, UPI, and Bank breakdowns, eliminating end-of-day tally mismatches."
                },
                {
                  title: "Outstanding Balance & Empty Reports",
                  desc: "Filter commercial clients, hotels, and restaurants by pending rupee dues and unreturned cylinder counts to prioritize collections fast."
                },
                {
                  title: "One-Click PDF & Excel Exports",
                  desc: "Export comprehensive sales registers, collection logs, stock valuation reports, and individual customer statements directly to PDF or Excel spreadsheets."
                },
                {
                  title: "Low-Stock & Credit Limit Alerts",
                  desc: "Receive proactive warnings before fast-moving cylinder sizes run short or when high-credit commercial accounts exceed safe thresholds."
                },
                {
                  title: "Cross-Device Windows & Android Sync",
                  desc: "Manage office billing, supplier entries, and Excel audits on Windows while delivery teams update field drops live from Android."
                }
              ].map((card, idx) => (
                <div key={idx} className="space-y-1.5">
                  <h4 className="text-sm sm:text-base font-bold text-[#0B2340]">{card.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Platform & Operational Highlights */}
          <div className="space-y-4 border-t border-slate-300 pt-10">
            <h3 className={sectionHeadingClass}>Key Benefits for LPG Distributors</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 text-xs sm:text-sm text-slate-800 font-semibold">
              {[
                "Zero lost empty cylinders with live vehicle & customer custody tracking",
                "Eliminate manual register books and end-of-day cash tally errors",
                "Faster customer collections via automated WhatsApp PDF bills & statements",
                "Track both LPG cylinders and accessories (regulators, pipes, stoves) cleanly",
                "Audit-ready PDF and Excel exports for CA filing and monthly reconciliations",
                "Runs seamlessly on existing Windows office PCs and staff Android phones"
              ].map((benefit) => (
                <div key={benefit} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#E7651A] shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── Visible Product FAQs matching FAQPage JSON-LD ─── */}
      {(productId === 'compactdaq' || productId === 'compactrio' || productId === 'pxi' || productId === 'cellpulse-eol' || productId === 'ai-vision-tester' || productId === 'ecu-functional-tester' || productId === 'end-of-line-tester' || productId === 'radio-frequency-tester' || productId === 'vehicle-test-bench') && (
        <div className={paddedWrapperClass}>
          <div className="bg-white p-5 sm:p-6 border border-slate-300 shadow-sm space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#0B2340] uppercase tracking-tight">
              Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              {(productId === 'compactdaq'
                ? [
                    {
                      q: 'What measurements does NI CompactDAQ support?',
                      a: 'CompactDAQ supports voltage, current, thermocouple, RTD, strain gauge, accelerometer (IEPE), and digital I/O via hot-swappable C-Series modules.',
                    },
                    {
                      q: 'Does VEST Innovations integrate CompactDAQ with LabVIEW and Python?',
                      a: 'Yes, we engineer custom LabVIEW, FlexLogger, Python, and .NET acquisition pipelines synchronized across USB, Ethernet, and TSN CompactDAQ chassis.',
                    },
                  ]
                : productId === 'compactrio'
                ? [
                    {
                      q: 'When should I choose CompactRIO over CompactDAQ?',
                      a: 'Choose CompactRIO when you require standalone embedded execution on NI Linux Real-Time, hardware-timed FPGA logic, or deterministic closed-loop control without a host PC.',
                    },
                    {
                      q: 'Does VEST Innovations program both LabVIEW Real-Time and FPGA targets?',
                      a: 'Yes, our engineers build full LabVIEW Real-Time and Xilinx FPGA bitfiles, deterministic PID loops, and industrial protocol interfaces on CompactRIO.',
                    },
                  ]
                : productId === 'cellpulse-eol'
                ? [
                    {
                      q: 'Which battery cell form factors does CellPulse EOL validate?',
                      a: 'CellPulse EOL supports quick-change pneumatic and servo fixtures for cylindrical (18650, 21700, 4680), prismatic, and pouch cells.',
                    },
                    {
                      q: 'How does CellPulse EOL synchronize test results with factory MES?',
                      a: 'Integrated barcode/2D QR scanning pairs each cell serial ID with OCV, AC-IR/DC-IR, insulation resistance, and Pass/Bin grade records for direct SQL, CSV, or REST MES traceability.',
                    },
                  ]
                : productId === 'ai-vision-tester'
                ? [
                    {
                      q: 'What assembly defects can the AI Vision PCB Tester detect on populated boards?',
                      a: 'Inspection recipes screen for missing or skewed components, polarity and pin-1 orientation errors, lifted leads, solder bridging, marking checks, and connector seating.',
                    },
                    {
                      q: 'How is illumination calibrated against factory ambient light?',
                      a: 'An enclosed aluminum-and-acrylic inspection hood with programmable ring lighting blocks overhead factory glare so inference scoring stays repeatable across shifts.',
                    },
                  ]
                : productId === 'ecu-functional-tester'
                ? [
                    {
                      q: 'Which sealed control modules can the ECU Functional Tester validate?',
                      a: 'The platform scales across EV Battery Management Systems (BMS), Vehicle Control Units (VCU), Motor Control Units (MCU), DC-DC converters, and engine ECUs.',
                    },
                    {
                      q: 'Does the station verify diagnostic bus traffic and hardware fault limits?',
                      a: 'Yes. Programmable NI DAQ and PXI channels stimulate analog, PWM, and sensor lines while NI-XNET verifies CAN, CAN-FD, LIN, and fault protection cut-offs.',
                    },
                  ]
                : productId === 'end-of-line-tester'
                ? [
                    {
                      q: 'Can electrical probing and bootloader firmware flashing run in one clamping cycle?',
                      a: 'Yes. After unpowered short screening, the EOL station flashes production firmware over JTAG, SWD, or CAN and executes functional verification before releasing the fixture.',
                    },
                    {
                      q: 'How are operator safety and First Pass Yield traceability enforced?',
                      a: 'Dual-hand push buttons or light curtains guard pneumatic bed-of-nails probing, while SQL/CSV/REST MES hooks allow pass barcode printing only after full test completion.',
                    },
                  ]
                : productId === 'radio-frequency-tester'
                ? [
                    {
                      q: 'Why use an RF-shielded test box for wireless factory testing?',
                      a: 'Machined enclosures with conductive gaskets, RF absorber lining, and filtered DC/data feedthroughs block ambient plant wireless noise for consistent measurements.',
                    },
                    {
                      q: 'Which connected devices can be validated inside the RF chamber?',
                      a: 'Custom nests support automotive Telematics Control Units (TCUs), BLE/Wi-Fi IoT modules, RF key fobs, and multi-antenna gateways via coaxial or near-field coupling.',
                    },
                  ]
                : productId === 'vehicle-test-bench'
                ? [
                    {
                      q: 'How does a Vehicle Test Bench differ from a factory End-of-Line station?',
                      a: 'Instead of sealed single-unit production screening, a Vehicle Test Bench mounts multiple interconnected ECUs, OEM harnesses, DIN breakouts, and loads openly for R&D debugging and regression.',
                    },
                    {
                      q: 'Can engineers inject harness faults and probe signals without cutting wires?',
                      a: 'Yes. Front-mounted DIN breakout blocks and fault-insertion switches let teams probe lines with oscilloscopes or introduce open/short faults non-destructively.',
                    },
                  ]
                : [
                    {
                      q: 'What applications are best suited for PXI test systems?',
                      a: 'PXI excels at high-channel, high-speed production ATE, Hardware-in-the-Loop (HIL) simulation, RF characterization, and mixed-signal electronics validation.',
                    },
                    {
                      q: 'Can VEST Innovations combine NI PXI cards with third-party instruments?',
                      a: 'Yes, we unify PXIe modules with Keysight, Tektronix, Chroma, and Rohde & Schwarz instruments under modular LabVIEW and NI TestStand frameworks.',
                    },
                  ]
              ).map((faq, idx) => (
                <div key={idx} className="border-t border-slate-200 pt-3 first:border-t-0 first:pt-0">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-1">
                    {faq.q}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  const { t } = useTranslation();
  const product = getProductData(params.id);
  const localizedTitle = t(`products.items.${product.id}.title`, product.title);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  useEffect(() => {
    trackProductInteraction({
      action: 'view_product',
      productId: product.id,
      productName: product.title,
      category: product.category,
    });
  }, [product.id, product.title, product.category]);
  const containerRef = useRef<HTMLDivElement>(null);
  const rightColumnRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  
  const [layout, setLayout] = useState({
    dockTop: 0,
    maxScroll: 0,
    viewportHeight: 0,
    phase1End: 0.1,
    containerHeight: "300vh"
  });

  useEffect(() => {
    const measure = () => {
      if (!rightColumnRef.current || !descRef.current) return;
      const vh = window.innerHeight;
      const descHeight = descRef.current.offsetHeight;
      const rightColHeight = rightColumnRef.current.offsetHeight;
      if (rightColHeight === 0) return;

      const gap = 24;
      const dock = descHeight + gap;

      const maxScrollY = rightColHeight - vh;
      const validMaxScroll = maxScrollY > 0 ? maxScrollY : 0;

      // Phase 1: Completes quickly in 350px of scroll so hero settles automatically into view
      const phase1Scroll = 350;
      const totalScrollDistance = validMaxScroll + phase1Scroll;
      const p1End = totalScrollDistance > 0 ? Math.min(phase1Scroll / totalScrollDistance, 0.25) : 0.1;
      const containerH = totalScrollDistance + vh;

      setLayout({
        dockTop: dock,
        maxScroll: validMaxScroll,
        viewportHeight: vh,
        phase1End: p1End,
        containerHeight: containerH > vh * 1.5 ? `${containerH}px` : "200vh"
      });
    };

    measure();
    const t1 = setTimeout(measure, 150);
    const t2 = setTimeout(measure, 500);
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (observer && rightColumnRef.current) observer.observe(rightColumnRef.current);
    if (observer && descRef.current) observer.observe(descRef.current);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [product.id, product.lead]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [showOverlays, setShowOverlays] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOverlays(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const p1 = layout.phase1End;

  const imageWidth = useTransform(scrollYProgress, [0, p1], ["100%", "55%"]);
  const imageHeight = useTransform(scrollYProgress, [0, p1], ["100vh", "58vh"]);
  
  const imageTop = useTransform(
    scrollYProgress, 
    [0, p1, 1], 
    ["0px", `${layout.dockTop}px`, `${layout.dockTop - layout.maxScroll}px`]
  );

  const rightColumnY = useTransform(
    scrollYProgress,
    [0, p1, 1],
    ["0px", "0px", `-${layout.maxScroll}px`]
  );

  const imagePaddingRight = useTransform(scrollYProgress, [0, p1], ["0rem", "2.5rem"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, p1], [1, 0], { clamp: true });

  const specsMetaGrid = (
    <>
      <div className="font-bold text-slate-500 col-span-1">{t('products.meta.maker')}</div>
      <div className="font-semibold text-slate-900 col-span-2">{product.maker}</div>

      <div className="font-bold text-slate-500 col-span-1">{t('products.meta.type')}</div>
      <div className="font-semibold text-slate-900 col-span-2">{product.type}</div>

      <div className="font-bold text-slate-500 col-span-1">{t('products.meta.category')}</div>
      <div className="font-semibold text-slate-900 col-span-2">{product.category}</div>

      <div className="font-bold text-slate-500 col-span-1">{t('products.meta.status')}</div>
      <div className="font-semibold text-slate-900 col-span-2 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-green-500" />
        {product.status === 'Available' ? t('products.meta.available') : product.status}
      </div>
    </>
  );

  const overviewAndCoreFeatures = (
    <>
      <p className="text-base sm:text-lg md:text-xl leading-relaxed whitespace-pre-wrap font-medium text-slate-800">
        {product.lead}
      </p>

      {/* Core Features / Table */}
      <div className="flex flex-col w-full mt-8 md:mt-10 pr-0 pl-0">
        {product.isTable ? (
          <div className="w-full">
            <h3 className="text-xl md:text-2xl font-bold mb-6 text-slate-900">{t('products.specifications')}</h3>
            <table className="w-full text-sm text-left">
              <tbody>
                {product.tableData?.map((row, i) => (
                  <tr key={i} className="border-b border-slate-300 last:border-0">
                    <th className="py-4 font-semibold text-slate-800 w-[40%] pr-4 align-top">{row.label}</th>
                    <td className="py-4 align-top">
                      <span className="inline-block px-3 py-1.5 border border-slate-300 rounded text-slate-700 bg-white text-[13px] font-medium">
                        {row.value}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-8 pt-8 border-t border-slate-300">
              <h4 className="font-bold text-slate-900 mb-4">User Documentation</h4>
              <div className="flex flex-wrap gap-3">
                {product.userDocs?.map((doc, i) => (
                  <div key={i} className="px-3 py-1.5 border border-slate-300 rounded text-slate-700 bg-white text-[13px] flex items-center gap-1.5">
                    <span className="font-bold text-slate-900">{doc.label}:</span> {doc.value}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full">
            <h3 className="text-xl md:text-2xl font-bold mb-6 text-slate-900">{t('products.keyFeatures')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {product.features?.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-[18px] h-[18px] text-slate-900 flex-shrink-0 mt-0.5" strokeWidth={3} />
                  <span className="text-sm font-semibold text-slate-800 leading-tight pt-[1px]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );

  return (
    <div className="bg-[#f2f2f2] text-slate-900 font-sans selection:bg-blue-200">
      <div className="fixed top-0 left-0 w-full z-[60]">
        <Navbar />
      </div>

      {/* ─── MOBILE VIEW (< 768px): Clean Stacked Layout, Zero Overlap ─── */}
      <div className="block md:hidden pt-24 pb-14 px-5 sm:px-8 space-y-7">
        <div>
          <Link href="/products" className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-slate-900 uppercase mb-5 hover:opacity-50 transition-opacity">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            {t('products.backToProducts')}
          </Link>

          <div role="heading" aria-level={1} className="text-[2.1rem] sm:text-5xl font-sans font-bold tracking-tight uppercase leading-[1.02] text-slate-900 break-words">
            {localizedTitle}
          </div>
        </div>

        {/* Mobile Hero Visual */}
        <div className="relative w-full aspect-[16/10] sm:aspect-video overflow-hidden bg-white border border-slate-200 flex items-center justify-center">
          <div className="w-full h-full flex items-center justify-center">
            {product.imageMock}
          </div>
        </div>

        {/* Mobile CTA */}
        <div>
          <button
            type="button"
            onClick={() => setIsConsultationOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-5 py-3 bg-transparent hover:bg-transparent border-1.5 border-[#0B2340] hover:border-[#E7651A] text-[#0B2340] hover:text-[#E7651A] text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.07em] sm:tracking-[0.1em] whitespace-nowrap rounded-none transition-all active:scale-95 group shadow-none cursor-pointer"
          >
            <span>{product.secondaryCta.label}</span>
            <ArrowUpRight size={14} className="text-[#0B2340] group-hover:text-[#E7651A] transition-all shrink-0" />
          </button>
        </div>

        {/* Mobile Specs Metadata */}
        <div className="grid grid-cols-3 gap-y-2.5 text-sm border-y border-slate-300 py-4">
          {specsMetaGrid}
        </div>

        {/* Mobile Lead & Core Features */}
        <div>{overviewAndCoreFeatures}</div>

        {/* Mobile In-Depth Product Sections */}
        <ProductInDepthSpecs productId={product.id} isMobile />
      </div>

      {/* ─── DESKTOP VIEW (>= 768px): Original Sticky Scroll Experience Untouched ─── */}
      <div ref={containerRef} style={{ height: layout.containerHeight }} className="hidden md:block relative">
        <div className="sticky top-0 left-0 w-full h-screen bg-[#f2f2f2] overflow-hidden">

          {/* ─── LEFT COLUMN (Sticky Sidebar) ─── */}
          <div className="absolute top-0 left-0 w-full md:w-[45%] h-screen px-8 md:px-16 pt-[15vh] pb-12 flex flex-col justify-between z-10 pointer-events-none">
            <div className="pointer-events-auto">
              <Link href="/products" className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-slate-900 uppercase mb-8 hover:opacity-50 transition-opacity">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                {t('products.backToProducts')}
              </Link>
              
              <h1 className="text-5xl md:text-7xl font-sans font-bold tracking-tighter uppercase mb-6 leading-none text-slate-900 break-words mt-4">
                {localizedTitle}
              </h1>
              
              {/* CTAs */}
              <div className="flex flex-wrap gap-4 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => setIsConsultationOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-transparent hover:bg-transparent border-1.5 border-[#0B2340] hover:border-[#E7651A] text-[#0B2340] hover:text-[#E7651A] text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] rounded-none transition-all active:scale-95 group shadow-none cursor-pointer"
                >
                  <span>{product.secondaryCta.label}</span>
                  <ArrowUpRight size={17} className="text-[#0B2340] group-hover:text-[#E7651A] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-y-3 text-sm md:text-base pb-4 pointer-events-auto border-t border-slate-300 pt-6">
              {specsMetaGrid}
            </div>
          </div>

          {/* ─── RIGHT COLUMN (Scrolls Up in Phase 2) ─── */}
          <motion.div
            ref={rightColumnRef}
            style={{ y: rightColumnY }}
            className="absolute top-0 right-0 w-full md:w-[55%] flex flex-col z-10 pointer-events-auto bg-[#f2f2f2]"
          >
            {/* Top Overview & Core Features (dockTarget is directly below this) */}
            <div ref={descRef} className="pt-[calc(15vh+4rem)] pl-0 pr-8 md:pr-12">
              {overviewAndCoreFeatures}
            </div>

            {/* ─── DOCKED HERO PLACEHOLDER (Image docks precisely into this slot) ─── */}
            <div style={{ height: '58vh', marginTop: '1.5rem', marginBottom: '2.5rem' }} className="w-full pointer-events-none" />

            <ProductInDepthSpecs productId={product.id} />

          </motion.div>

          {/* ─── THE HERO MOCK (Shrinks automatically on initial scroll then moves up) ─── */}
          <motion.div
            style={{
              width: imageWidth,
              height: imageHeight,
              top: imageTop,
              right: 0,
              paddingRight: imagePaddingRight,
            }}
            className="absolute origin-top-right overflow-hidden shadow-none z-20 pointer-events-none"
          >
            <div className="relative w-full h-full overflow-hidden bg-white border border-slate-200 flex items-center justify-center">
              <div className="absolute inset-0 z-10 flex items-center justify-center">
                {product.imageMock}
              </div>

              {/* Overlays */}
              <AnimatePresence>
                {showOverlays && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    style={{ opacity: overlayOpacity }}
                    className="absolute bottom-6 left-0 right-0 text-center z-40"
                  >
                    <p className="text-slate-500 font-bold tracking-widest text-sm drop-shadow-sm bg-white/80 px-4 py-1 inline-block rounded-full border border-slate-200">
                      {product.imageSubtitle}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Spacer before footer (Desktop only) */}
      <div className="hidden md:block w-full h-32 md:h-48 bg-[#f2f2f2] pointer-events-none" />

      <Footer />

      <ProductConsultationModal
        open={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        product={{
          id: product.id,
          title: localizedTitle,
          type: product.type,
          category: product.category,
          lead: product.lead,
          features: product.features,
          ctaLabel: product.secondaryCta.label,
        }}
      />
    </div>
  );
}
