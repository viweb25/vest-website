export type ProjectDiscipline =
  | 'LabVIEW & Test Automation'
  | 'PLC & Automation'
  | 'AI & Computer Vision'
  | 'Engineering'
  | 'Software & Technology';

export interface VestProjectItem {
  id: string;
  number: string;
  title: string;
  discipline: ProjectDiscipline;
  category: string;
  src: string;
  alt: string;
  summary: string;
  outcome: string;
  technology: string[];
  href: string;
}

export const PROJECT_DISCIPLINES: Array<'All' | ProjectDiscipline> = [
  'All',
  'LabVIEW & Test Automation',
  'PLC & Automation',
  'AI & Computer Vision',
  'Engineering',
  'Software & Technology',
];

export const PROJECTS_DATA: VestProjectItem[] = [
  {
    id: '1',
    number: '01',
    title: 'Automated Functional Test Station',
    discipline: 'LabVIEW & Test Automation',
    category: 'Electronics · Manufacturing',
    src: '/Automated Test System and LabVIEW Workstation.png',
    alt: 'Automated functional test station built with LabVIEW, DAQ hardware, and SQL database traceability',
    summary:
      'LabVIEW test executive controlling instruments and DAQ hardware with configurable sequences, limits, and SQL traceability.',
    outcome: 'Repeatable test execution with full batch traceability.',
    technology: ['LabVIEW', 'DAQ', 'SQL', 'Instrument Control'],
    href: '/projects/1',
  },
  {
    id: '2',
    number: '02',
    title: 'Hardware-in-the-Loop Test Bench',
    discipline: 'LabVIEW & Test Automation',
    category: 'Automotive · Aerospace',
    src: '/Automotive Powertrain Test Facility.png',
    alt: 'Real-time hardware-in-the-loop (HIL) validation bench using CompactRIO, PXI, and CAN bus',
    summary:
      'Real-time HIL validation setup using cRIO/PXI signal simulation, CAN communication, and automated verification reporting.',
    outcome: 'Earlier detection of embedded control faults before field use.',
    technology: ['LabVIEW', 'cRIO / PXI', 'CAN', 'Test Automation'],
    href: '/projects/2',
  },
  {
    id: '3',
    number: '03',
    title: 'Machine Automation with HMI',
    discipline: 'PLC & Automation',
    category: 'Manufacturing',
    src: '/Industrial Automation Control Station.png',
    alt: 'Industrial PLC sequence automation and operator HMI diagnostics station',
    summary:
      'PLC sequence control, safety interlocks, and alarm management paired with an intuitive HMI for operators and maintenance.',
    outcome: 'Consistent machine operation and faster fault diagnostics.',
    technology: ['PLC', 'HMI', 'Safety Interlocks', 'Industrial Networking'],
    href: '/projects/3',
  },
  {
    id: '4',
    number: '04',
    title: 'Production Monitoring & Data Logging',
    discipline: 'PLC & Automation',
    category: 'Industrial Automation',
    src: '/Data Logging Pipeline.png',
    alt: 'PLC-to-PC SCADA production monitoring and Modbus telemetry logging dashboard',
    summary:
      'PLC-to-PC SCADA integration with Modbus telemetry logging, live KPI dashboards, and plant-floor production visibility.',
    outcome: 'Live production visibility with an auditable historical record.',
    technology: ['PLC', 'SCADA', 'Modbus', 'SQL'],
    href: '/projects/4',
  },
  {
    id: '5',
    number: '05',
    title: 'Predictive Maintenance Analytics',
    discipline: 'AI & Computer Vision',
    category: 'Energy · Manufacturing',
    src: '/Industrial LabVIEW CompactRIO Dashboard.png',
    alt: 'DAQ condition monitoring and Python anomaly detection predictive maintenance analytics',
    summary:
      'Continuous DAQ condition monitoring combined with Python anomaly-detection models and centralized cloud alerting.',
    outcome: 'Earlier warning of developing faults to reduce unplanned downtime.',
    technology: ['LabVIEW', 'Python', 'Machine Learning', 'Cloud'],
    href: '/projects/5',
  },
  {
    id: '6',
    number: '06',
    title: 'Machine Vision Inspection',
    discipline: 'AI & Computer Vision',
    category: 'Manufacturing · Electronics',
    src: '/AI Machine Vision Inspection System.png',
    alt: 'Industrial camera machine vision inspection system with automated AI defect logging',
    summary:
      'Industrial camera-based visual inspection using computer vision models with automated pass/fail result logging.',
    outcome: 'Consistent inline quality checks with full audit records.',
    technology: ['Computer Vision', 'Python', 'Industrial Cameras', 'SQL'],
    href: '/projects/6',
  },
  {
    id: '7',
    number: '07',
    title: 'Structural Steel Detailing Package',
    discipline: 'Engineering',
    category: 'Construction · Steel Fabrication',
    src: '/Steel Fabrication Engineering Workspace.png',
    alt: 'Coordinated 3D structural steel modeling and fabrication shop drawing engineering package',
    summary:
      'Coordinated 3D structural modeling, connection details, and fabrication-ready shop and erection drawings.',
    outcome: 'Accurate, fabrication-ready structural documentation.',
    technology: ['Steel Detailing', '3D Modelling', 'BOM'],
    href: '/projects/7',
  },
  {
    id: '8',
    number: '08',
    title: 'Miscellaneous Steel & BOM Documentation',
    discipline: 'Engineering',
    category: 'Industrial · Infrastructure',
    src: '/Engineering Blueprint Workshop.png',
    alt: 'Miscellaneous steel fabrication drawings and bill of materials procurement documentation',
    summary:
      'Detailed fabrication drawings, material take-offs, and BOM schedules for stairs, platforms, handrails, and supports.',
    outcome: 'Clear procurement schedules and precise shop fabrication.',
    technology: ['Steel Detailing', 'BOM', 'Material Take-off'],
    href: '/projects/8',
  },
  {
    id: '9',
    number: '09',
    title: 'Industrial Field Telemetry App',
    discipline: 'Software & Technology',
    category: 'Industrial Operations',
    src: '/Modern Mobile Analytics Dashboard Trio.png',
    alt: 'Cross-platform industrial field telemetry mobile and cloud dashboard application',
    summary:
      'Cross-platform mobile and cloud application for equipment tracking, calibration logs, and live field service dashboards.',
    outcome: 'One searchable digital record for every field inspection.',
    technology: ['Mobile', 'Cloud', 'APIs', 'PostgreSQL'],
    href: '/projects/9',
  },
  {
    id: '10',
    number: '10',
    title: 'Modular ERP Platform',
    discipline: 'Software & Technology',
    category: 'Business Management',
    src: '/VEST ERP Dashboard Overview.png',
    alt: 'VEST ERP modular enterprise SaaS platform across sales, inventory, finance, and service',
    summary:
      'Unified enterprise SaaS across CRM, sales, inventory, finance, and service workflows powered by VEST ERP.',
    outcome: 'One source of truth across engineering and business teams.',
    technology: ['React', 'FastAPI', 'PostgreSQL', 'Cloud'],
    href: '/projects/10',
  },
];
