import type { CSSProperties } from 'react';
import type { ScrollExperienceContent } from '@/components/services/DimensionalWorkflowHero';

export const LABVIEW_APP_HERO_STYLE: CSSProperties = {
  '--color-background': '#ffffff',
  '--color-foreground': '#0B2340',
  '--color-card': '#ffffff',
  '--color-card-foreground': '#0B2340',
  '--color-muted-foreground': '#536578',
  '--color-border': '#cbd5e1',
  '--color-primary': '#E7651A',
  '--color-primary-foreground': '#ffffff',
  '--color-hero-accent': '#E7651A',
  '--color-hero-action': '#0B2340',
  '--color-hero-action-ink': '#ffffff',
  '--color-hero-action-hover': '#E7651A',
  '--workflow-panel-background': '#ffffff',
  '--workflow-panel-foreground': '#0B2340',
  '--workflow-panel-muted': '#536578',
  '--workflow-panel-border': '#94a3b8',
  '--workflow-canvas-background': '#f8fafc',
  '--workflow-shadow-color': '#cbd5e1',
  '--workflow-signal-color': '#E7651A',
  '--workflow-code-purple': '#7c3aed',
  '--workflow-code-blue': '#0284c7',
  '--workflow-code-gold': '#d97706',
} as CSSProperties;

export const LABVIEW_APP_DEV_HERO_CONTENT: ScrollExperienceContent = {
  ariaLabel: 'LabVIEW Application Development interactive architecture overview',
  skip: {
    label: 'Skip to LabVIEW Capabilities',
    target: '#service-content-tabs',
  },
  intro: {
    title: {
      lines: ['Enterprise LabVIEW', 'Built to Scale.'],
      emphasis: 'Built to Scale.',
    },
    description: [
      'Scalable, modular LabVIEW test and measurement software engineered with DQMH, Actor Framework, and Hardware Abstraction Layers for 24/7 production.',
    ],
    cta: 'Explore Architecture',
  },
  chapters: [
    {
      kind: 'workflow',
      name: '01 · LabVIEW Dataflow & DAQ',
      tag: 'NI-DAQMX & GRAPHICAL G-DATAFLOW',
      title: ['Graphical Dataflow', '& DAQ Control'],
      description:
        'Decouple operator Front Panel VIs, hardware-timed NI-DAQmx capture, and TDMS logging loops with deterministic LabVIEW queues.',
      color: '#E7651A',
      status: 'Deterministic Loop',
      panelLabel: 'Threads: Isolated',
      footerLabel: 'DQMH / Producer-Consumer · Zero-Copy FIFOs',
      steps: [
        {
          title: 'Front Panel VI',
          body: 'Non-blocking Event Structures & custom LabVIEW UI controls for real-time operator telemetry.',
        },
        {
          title: 'Producer Queue',
          body: 'DQMH & Queued Message Handlers route measurement commands with typed Error Clusters.',
        },
        {
          title: 'NI-DAQmx Task',
          body: 'Hardware-timed analog, digital & counter acquisition on NI PXIe, CompactDAQ & cRIO.',
        },
        {
          title: 'TDMS & SQL Log',
          body: 'Lossless high-speed binary waveform streaming paired with automated Pass/Fail traceability.',
        },
      ],
      diagram: {
        gradient: ['#0B2340', '#E7651A', '#059669'],
        note: 'LABVIEW G-DATAFLOW · PARALLEL QUEUED LOOPS & DETERMINISTIC ACQUISITION',
        nodes: [
          {
            icon: 'monitor',
            label: 'Front Panel VI',
            caption: 'EVENT STRUCTURE',
            x: 7,
            y: 35,
            step: 0,
            color: '#0B2340',
          },
          {
            icon: 'workflow',
            label: 'DQMH Queue',
            caption: 'BLOCK DIAGRAM',
            x: 36,
            y: 35,
            step: 1,
            color: '#E7651A',
          },
          {
            icon: 'activity',
            label: 'NI-DAQmx Task',
            caption: 'PXIe / cDAQ / cRIO',
            x: 68,
            y: 12,
            step: 2,
            color: '#0284c7',
          },
          {
            icon: 'database',
            label: 'TDMS Stream',
            caption: 'WAVEFORM + SQL',
            x: 68,
            y: 57,
            step: 3,
            color: '#059669',
          },
        ],
        edges: [
          { from: 0, to: 1, out: 'right', in: 'left' },
          { from: 1, to: 2, out: 'right', in: 'left' },
          { from: 1, to: 3, out: 'right', in: 'left' },
        ],
      },
    },
    {
      kind: 'workflow',
      name: '02 · NI & VISA Hardware',
      tag: 'LVOOP HARDWARE ABSTRACTION (HAL)',
      title: ['Zero Vendor', 'Lock-In HAL'],
      description:
        'Abstract NI PXIe chassis, cRIO FPGA modules, PLCs, and third-party VISA instruments behind Object-Oriented LabVIEW classes.',
      color: '#0284c7',
      status: 'LVOOP HAL Active',
      panelLabel: 'Sim & Bench Ready',
      footerLabel: 'LVOOP Dynamic Dispatch · SCPI / VISA / FPGA',
      steps: [
        {
          title: 'Sequencer VI',
          body: 'Executes hardware-agnostic TestStand & LabVIEW test steps without rigid driver coupling.',
        },
        {
          title: 'LVOOP Parent Class',
          body: 'Dynamic dispatch overrides switch between simulated rigs and live instruments instantly.',
        },
        {
          title: 'NI & Bench I/O',
          body: 'CompactDAQ, cRIO FPGA, Modbus/OPC-UA PLCs, CAN/LIN & Keysight/Tektronix VISA.',
        },
      ],
      diagram: {
        gradient: ['#0B2340', '#0284c7', '#E7651A'],
        note: 'OBJECT-ORIENTED LABVIEW (LVOOP) · SEAMLESS BENCH-TO-SIMULATION SWAPPING',
        nodes: [
          {
            icon: 'layers',
            label: 'Sequencer VI',
            caption: 'ABSTRACT API',
            x: 8,
            y: 35,
            step: 0,
            color: '#0B2340',
          },
          {
            icon: 'cpu',
            label: 'LVOOP HAL',
            caption: 'DYNAMIC DISPATCH',
            x: 38,
            y: 35,
            step: 1,
            color: '#0284c7',
          },
          {
            icon: 'gauge',
            label: 'PXIe / cRIO / VISA',
            caption: 'INSTRUMENT TARGETS',
            x: 68,
            y: 35,
            step: 2,
            color: '#E7651A',
          },
        ],
        edges: [
          { from: 0, to: 1, out: 'right', in: 'left' },
          { from: 1, to: 2, out: 'right', in: 'left' },
        ],
      },
    },
    {
      kind: 'build',
      name: '03 · Project & Deploy',
      tag: 'VI ANALYZER & APPLICATION BUILDER',
      title: ['Validated VI', 'Deployment'],
      description:
        'Full uncompiled .lvproj source code, VI Analyzer & DETT audit reports, standalone .exe installers, and FAT/SAT commissioning.',
      color: '#059669',
      status: '100% Source IP',
      panelLabel: 'FAT -> SAT Ready',
      footer: 'VEST INNOVATIONS · LABVIEW ENGINEERING & SOURCE OWNERSHIP',
      steps: [
        {
          title: 'Main_Operator_UI.vi',
          body: 'Modular .lvproj project hierarchy, Git CI/CD tags & VI Package dependencies.',
        },
        {
          title: 'VEST_DAQ_Engine.vi',
          body: 'Block Diagram verified with VI Analyzer & DETT zero-leak memory profiling.',
        },
        {
          title: 'BuildSpec_Station.exe',
          body: 'Compiled Windows/RT installer delivered with full uncompiled .lvproj source.',
        },
      ],
      finishedSite: {
        src: '/Dense LabVIEW Data Acquisition Diagram.png',
        alt: 'Dense LabVIEW Block Diagram Data Acquisition Architecture',
        label: 'Compiled .EXE + Full Uncompiled .LVPROJ',
        width: 1200,
        height: 750,
      },
    },
  ],
  finale: {
    eyebrow: 'VEST INNOVATIONS · CHENNAI & MEXICO',
    title: {
      lines: ['Ready for Deterministic', 'LabVIEW Architecture?'],
      emphasis: 'LabVIEW Architecture?',
    },
    cta: {
      label: 'Discuss Your LabVIEW Project',
      href: '/book?service=labview-application-development',
    },
  },
  navLabel: 'LabVIEW architecture walkthrough chapters',
  footer: {
    disclaimer: 'INTERACTIVE LABVIEW ARCHITECTURE WALKTHROUGH · VEST INNOVATIONS',
    scrollHint: 'SCROLL TO EXPLORE',
  },
};

export const LABVIEW_ENGINEERING_HERO_CONTENT: ScrollExperienceContent = {
  ...LABVIEW_APP_DEV_HERO_CONTENT,
  skip: {
    label: 'Skip to Core Engineering Capabilities',
    target: '#proven-competencies',
  },
  intro: {
    title: {
      lines: ['LabVIEW Application', 'Development.'],
      emphasis: 'Development.',
    },
    description: [
      'Design, develop, and deploy high-performance LabVIEW applications for test, measurement, and automation — from concept to production-ready systems.',
    ],
    cta: 'Explore Architecture',
  },
};
