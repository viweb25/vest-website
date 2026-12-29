import type { Metadata } from "next";
import ProductDetailsClient from "./ProductDetailsClient";
import { createPageMetadata } from "@/lib/seo";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildProductSchema,
} from "@/components/seo/JsonLd";

interface ProductSeoEntry {
  title: string;
  description: string;
  name: string;
  image: string;
  category: string;
  keywords?: string[];
  faqs?: Array<{ question: string; answer: string }>;
}

const PRODUCT_META: Record<string, ProductSeoEntry> = {
  compactdaq: {
    title: "NI CompactDAQ Integration India",
    name: "CompactDAQ Modular Data Acquisition System",
    image: "/CompactDAQ and LabVIEW Monitoring Setup.png",
    category: "Modular Data Acquisition Hardware",
    description:
      "CompactDAQ integration and USB/Ethernet/TSN data acquisition systems engineered by VEST Innovations with C-Series I/O modules for sensor and electrical validation.",
    keywords: [
      "CompactDAQ Integration",
      "NI CompactDAQ India",
      "CompactDAQ LabVIEW",
      "C-Series DAQ integration",
      "VEST Innovations CompactDAQ",
    ],
    faqs: [
      {
        question: "What measurements does NI CompactDAQ support?",
        answer:
          "CompactDAQ supports voltage, current, thermocouple, RTD, strain gauge, accelerometer (IEPE), and digital I/O via hot-swappable C-Series modules.",
      },
      {
        question: "Does VEST Innovations integrate CompactDAQ with LabVIEW and Python?",
        answer:
          "Yes, we engineer custom LabVIEW, FlexLogger, Python, and .NET acquisition pipelines synchronized across USB, Ethernet, and TSN CompactDAQ chassis.",
      },
    ],
  },
  compactrio: {
    title: "CompactRIO FPGA & RT Systems India",
    name: "CompactRIO Embedded Controller & FPGA",
    image: "/CompactRIO with LabVIEW Real-Time Control.png",
    category: "Embedded Real-Time Control",
    description:
      "NI CompactRIO Linux Real-Time and FPGA embedded control systems engineered by VEST Innovations for industrial IoT, monitoring, and closed-loop control.",
    faqs: [
      {
        question: "When should I choose CompactRIO over CompactDAQ?",
        answer:
          "Choose CompactRIO when you require standalone embedded execution on NI Linux Real-Time, hardware-timed FPGA logic, or deterministic closed-loop control without a host PC.",
      },
      {
        question: "Does VEST Innovations program both LabVIEW Real-Time and FPGA targets?",
        answer:
          "Yes, our engineers build full LabVIEW Real-Time and Xilinx FPGA bitfiles, deterministic PID loops, and industrial protocol interfaces on CompactRIO.",
      },
    ],
  },
  pxi: {
    title: "PXI Test System Development India",
    name: "PXI High-Speed Automated Test Chassis",
    image: "/PXI Test System LabVIEW Dashboard.png",
    category: "Automated Test & Validation Chassis",
    description:
      "PXI automated test systems designed by VEST Innovations with sub-nanosecond synchronization, modular instruments, and LabVIEW/TestStand sequencing.",
    faqs: [
      {
        question: "What applications are best suited for PXI test systems?",
        answer:
          "PXI excels at high-channel, high-speed production ATE, Hardware-in-the-Loop (HIL) simulation, RF characterization, and mixed-signal electronics validation.",
      },
      {
        question: "Can VEST Innovations combine NI PXI cards with third-party instruments?",
        answer:
          "Yes, we unify PXIe modules with Keysight, Tektronix, Chroma, and Rohde & Schwarz instruments under modular LabVIEW and NI TestStand frameworks.",
      },
    ],
  },
  "labview-suite": {
    title: "LabVIEW+ Suite Test Software",
    name: "LabVIEW+ Suite",
    image: "/Lab Monitor_ Reflective Lab Workspace.png",
    category: "Test & Measurement Software",
    description:
      "Unified LabVIEW, TestStand, and DIAdem workflows engineered by VEST Innovations for automated sequencing, driver abstraction, and TDMS analytics.",
  },
  teststand: {
    title: "LabVIEW TestStand Development India",
    name: "NI TestStand",
    image: "/NI TestStand Laptop Workstation.png",
    category: "Automated Test Management Software",
    description:
      "LabVIEW TestStand development and NI TestStand automated test management by VEST Innovations for parallel sequences, limit checks, LVC/panel tests, and SQL/ATML reporting.",
    keywords: [
      "LabVIEW TestStand Development",
      "NI TestStand",
      "TestStand automated test management",
      "TestStand sequence development",
      "LabVIEW TestStand integration",
      "LVC and electrical panel testing",
      "VEST Innovations TestStand",
    ],
  },
  repairsync: {
    title: "RepairSync Mobile Repair Shop App",
    name: "RepairSync",
    image: "/repair.png",
    category: "Repair Shop Management SaaS",
    description:
      "All-in-one phone repair shop software by VEST Innovations: ticket pipeline tracking, WhatsApp status alerts, itemized billing, payroll & spare-parts stock.",
    keywords: [
      "RepairSync",
      "phone repair shop software",
      "repair ticket tracking",
      "mobile repair billing software",
      "WhatsApp repair status updates",
      "VEST Innovations RepairSync",
    ],
  },
  lpgconnect: {
    title: "LPGConnect — Inventory, Sales & Billing for LPG Agencies",
    name: "LPGConnect",
    image: "/WhatsApp Image 2026-12-03 at 11.57.19 PM.jpeg",
    category: "LPG Agency Operations & Billing Software",
    description:
      "Android and Windows app for LPG agency owners and delivery staff to track cylinder locations, empty returns, accessory billing, WhatsApp PDF invoices, cash/UPI collections, and customer balances.",
    keywords: [
      "LPGConnect",
      "LPG agency software",
      "gas cylinder inventory software",
      "LPG billing app Android Windows",
      "empty cylinder tracking software",
      "WhatsApp LPG invoice billing",
      "VEST Innovations LPGConnect",
    ],
  },
  erp: {
    title: "VEST ERP Business Management",
    name: "VEST ERP",
    image: "/erp.png",
    category: "Enterprise Business Software",
    description:
      "Modular ERP software by VEST Innovations uniting CRM, sales, procurement, inventory, GST finance, HR, payroll, projects, and live dashboards.",
    keywords: [
      "VEST ERP",
      "ERP software Chennai India",
      "modular enterprise resource planning",
      "CRM inventory finance payroll software",
      "custom manufacturing ERP India",
      "VEST Innovations ERP",
    ],
  },
  "auto-posting": {
    title: "n8n Workflow Auto Posting",
    name: "n8n Auto Posting",
    image: "/n8n.png",
    category: "Workflow Automation Software",
    description:
      "Automated multi-channel publishing and campaign workflow platform engineered by VEST Innovations.",
  },
  puro: {
    title: "Puro Firing Box Industrial Control",
    name: "Puro Firing Box",
    image: "/Firing Box Installation.png",
    category: "Industrial Control Hardware",
    description:
      "Precision industrial firing control hardware engineered by VEST Innovations for repeatable automated test sequences.",
  },
  "cellpulse-eol": {
    title: "CellPulse EOL Battery Cell Test Bench",
    name: "CellPulse EOL Automated Battery Cell Validation Bench",
    image: "/CellPulse EOL Battery Validation Bench.jpg",
    category: "Battery & EV Automated Test Equipment",
    description:
      "CellPulse EOL by VEST Innovations is a turnkey battery cell end-of-line automated validation system for high-speed OCV, 4-wire Kelvin AC-IR/DC-IR, insulation leakage, and traceability.",
    keywords: [
      "CellPulse EOL",
      "Battery Cell End-of-Line Validation",
      "EV Battery Cell ATE",
      "OCV IR Battery Cell Testing",
      "LabVIEW Battery Cell Sorting System",
      "VEST Innovations CellPulse",
    ],
    faqs: [
      {
        question: "Which battery cell form factors does CellPulse EOL validate?",
        answer:
          "CellPulse EOL supports quick-change pneumatic and servo fixtures for cylindrical (18650, 21700, 4680), prismatic, and pouch cells.",
      },
      {
        question: "How does CellPulse EOL synchronize test results with factory MES?",
        answer:
          "Integrated barcode/2D QR scanning pairs each cell serial ID with OCV, AC-IR/DC-IR, insulation resistance, and Pass/Bin grade records for direct SQL, CSV, or REST MES traceability.",
      },
    ],
  },
  "ai-vision-tester": {
    title: "AI Vision PCB Inspection System",
    name: "AI Vision PCB Tester",
    image: "/ai-vision-pcb-inspection-station.jpg",
    category: "AI Machine Vision Automated Test Equipment",
    description:
      "AI Vision PCB Tester by VEST Innovations uses industrial cameras, structured LED lighting, and LabVIEW vision pipelines for inline PCBA defect screening.",
    keywords: [
      "AI Vision PCB Tester",
      "AI Vision Inspection India",
      "PCBA Defect Detection ATE",
      "LabVIEW Machine Vision Inspection",
      "Inline SMT Optical Tester",
      "VEST Innovations Vision ATE",
    ],
    faqs: [
      {
        question: "What assembly defects can the AI Vision PCB Tester detect on populated boards?",
        answer:
          "Inspection recipes screen for missing or skewed components, polarity and pin-1 orientation errors, lifted leads, solder bridging, marking checks, and connector seating.",
      },
      {
        question: "How is illumination calibrated against factory ambient light?",
        answer:
          "An enclosed aluminum-and-acrylic inspection hood with programmable ring lighting blocks overhead factory glare so inference scoring stays repeatable across shifts.",
      },
    ],
  },
  "ecu-functional-tester": {
    title: "ECU Functional Tester Automotive & EV",
    name: "ECU Functional Tester",
    image: "/automotive-ecu-functional-tester-rack.jpg",
    category: "Automotive & EV Control Unit ATE",
    description:
      "ECU Functional Tester by VEST Innovations validates sealed BMS, VCU, MCU, and DC-DC controllers using real-time I/O simulation, CAN/LIN, and NI TestStand.",
    keywords: [
      "ECU Functional Tester",
      "Automotive ECU ATE India",
      "BMS VCU MCU Functional Validation",
      "CAN CAN-FD ECU Test Rack",
      "LabVIEW TestStand ECU Tester",
      "VEST Innovations ECU ATE",
    ],
    faqs: [
      {
        question: "Which sealed control modules can the ECU Functional Tester validate?",
        answer:
          "The platform scales across EV Battery Management Systems (BMS), Vehicle Control Units (VCU), Motor Control Units (MCU), DC-DC converters, and engine ECUs.",
      },
      {
        question: "Does the station verify diagnostic bus traffic and hardware fault limits?",
        answer:
          "Yes. Programmable NI DAQ and PXI channels stimulate analog, PWM, and sensor lines while NI-XNET verifies CAN, CAN-FD, LIN, and fault protection cut-offs.",
      },
    ],
  },
  "end-of-line-tester": {
    title: "End-of-Line (EOL) PCBA Test System",
    name: "End-of-Line (EOL) Tester",
    image: "/pcba-end-of-line-eol-test-station.jpg",
    category: "Production End-of-Line Automated Test Equipment",
    description:
      "End-of-Line (EOL) Tester by VEST Innovations executes pneumatic spring-pin probing, firmware flashing, electrical limit checks, and MES serial traceability.",
    keywords: [
      "End-of-Line Tester",
      "PCBA EOL Test System India",
      "Spring-Pin Bed-of-Nails ATE",
      "Bootloader Firmware Flashing Station",
      "NI TestStand EOL Traceability",
      "VEST Innovations EOL Tester",
    ],
    faqs: [
      {
        question: "Can electrical probing and bootloader firmware flashing run in one clamping cycle?",
        answer:
          "Yes. After unpowered short screening, the EOL station flashes production firmware over JTAG, SWD, or CAN and executes functional verification before releasing the fixture.",
      },
      {
        question: "How are operator safety and First Pass Yield traceability enforced?",
        answer:
          "Dual-hand push buttons or light curtains guard pneumatic bed-of-nails probing, while SQL/CSV/REST MES hooks allow pass barcode printing only after full test completion.",
      },
    ],
  },
  "radio-frequency-tester": {
    title: "Radio Frequency (RF) Test Chamber",
    name: "Radio Frequency (RF) Tester",
    image: "/shielded-rf-test-chamber-ate.jpg",
    category: "RF & Wireless Automated Test Equipment",
    description:
      "Radio Frequency (RF) Tester by VEST Innovations combines shielded RF enclosures, SMA coupling, and automated PXI/LabVIEW sweeps for wireless and TCU modules.",
    keywords: [
      "Radio Frequency Tester",
      "Shielded RF Test Chamber ATE",
      "Wireless Module Production Tester",
      "Automotive Telematics RF Validation",
      "PXI RF LabVIEW Automation",
      "VEST Innovations RF ATE",
    ],
    faqs: [
      {
        question: "Why use an RF-shielded test box for wireless factory testing?",
        answer:
          "Machined enclosures with conductive gaskets, RF absorber lining, and filtered DC/data feedthroughs block ambient plant wireless noise for consistent measurements.",
      },
      {
        question: "Which connected devices can be validated inside the RF chamber?",
        answer:
          "Custom nests support automotive Telematics Control Units (TCUs), BLE/Wi-Fi IoT modules, RF key fobs, and multi-antenna gateways via coaxial or near-field coupling.",
      },
    ],
  },
  "vehicle-test-bench": {
    title: "Vehicle Subsystem & HIL Test Bench",
    name: "Vehicle Test Bench",
    image: "/automotive-vehicle-subsystem-test-bench.jpg",
    category: "Automotive Subsystem & HIL Test Equipment",
    description:
      "Vehicle Test Bench by VEST Innovations integrates OEM harnesses, DIN signal breakouts, DC loads, and CAN/LIN taps for automotive and EV lab validation.",
    keywords: [
      "Vehicle Test Bench",
      "Automotive Subsystem Integration Bench",
      "EV Powertrain HIL Test Rig",
      "Wiring Harness Breakout Bench",
      "CompactDAQ LabVIEW Vehicle Bench",
      "VEST Innovations Test Bench",
    ],
    faqs: [
      {
        question: "How does a Vehicle Test Bench differ from a factory End-of-Line station?",
        answer:
          "Instead of sealed single-unit production screening, a Vehicle Test Bench mounts multiple interconnected ECUs, OEM harnesses, DIN breakouts, and loads openly for R&D debugging and regression.",
      },
      {
        question: "Can engineers inject harness faults and probe signals without cutting wires?",
        answer:
          "Yes. Front-mounted DIN breakout blocks and fault-insertion switches let teams probe lines with oscilloscopes or introduce open/short faults non-destructively.",
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(PRODUCT_META).map((id) => ({ id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const item = PRODUCT_META[params.id] ?? {
    title: "Product Specifications",
    description:
      "Explore industrial hardware, LabVIEW systems, and software products engineered by VEST Innovations.",
  };

  return createPageMetadata({
    title: item.title,
    description: item.description,
    path: `/products/${params.id}`,
    image: PRODUCT_META[params.id]?.image,
    keywords: PRODUCT_META[params.id]?.keywords,
  });
}

export default function ProductDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const item = PRODUCT_META[params.id];
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: item?.name ?? params.id, path: `/products/${params.id}` },
  ]);

  const schemas: Array<Record<string, unknown>> = [breadcrumbSchema];

  if (item) {
    schemas.push(
      buildProductSchema({
        name: item.name,
        description: item.description,
        path: `/products/${params.id}`,
        image: item.image,
        category: item.category,
      })
    );

    if (item.faqs && item.faqs.length > 0) {
      schemas.push(buildFaqSchema(item.faqs));
    }
  }

  return (
    <>
      <JsonLd data={schemas} />
      <ProductDetailsClient params={params} />
    </>
  );
}
