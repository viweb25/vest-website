import { blogContent } from '@/data/blogContent';
import { SERVICES_DATA } from '@/data/servicesData';

export interface SitemapRouteItem {
  title: string;
  href: string;
  description: string;
  priority?: number;
  changeFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly';
}

export interface SitemapCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SitemapRouteItem[];
}

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const isLocalhostUrl =
  !configuredSiteUrl ||
  /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(configuredSiteUrl);

export const SITE_URL = (
  isLocalhostUrl ? 'https://vestinnovations.com' : configuredSiteUrl
).replace(/\/+$/, '');

const HOME_PAGES: SitemapRouteItem[] = [
  {
    title: 'Home — VEST Innovations',
    href: '/',
    description:
      'Precision engineering, LabVIEW automated test systems, industrial automation, and digital platforms.',
    priority: 1.0,
    changeFrequency: 'weekly',
  },
  {
    title: 'HTML Sitemap Directory',
    href: '/sitemap',
    description:
      'Structured corporate directory of all public VEST pages, systems, products, projects, and resources.',
    priority: 0.5,
    changeFrequency: 'weekly',
  },
];

const SYSTEMS_PAGES: SitemapRouteItem[] = [
  {
    title: 'Systems & Industrial Automation',
    href: '/services/systems',
    description:
      'PLC programming, HMI/SCADA dashboards, LabVIEW + AI intelligent automation, and plant integration.',
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  {
    title: 'PLC Programming & Industrial Automation',
    href: '/services/systems/plc-automation',
    description:
      'IEC 61131-3 PLC logic, HMI/SCADA dashboards, control cabinets, and PLC-to-LabVIEW integration across Siemens, Allen-Bradley, Schneider, Omron, and Mitsubishi.',
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  {
    title: 'LabVIEW Engineering',
    href: '/services/labview-engineering',
    description:
      'Certified LabVIEW architecture, DAQ integration, real-time/FPGA control, and automated test stands.',
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  ...Object.values(SERVICES_DATA).map((service) => ({
    title: `${service.hero.title} ${service.hero.titleAccent}`.trim(),
    href: `/services/${service.slug}`,
    description: service.meta.description,
    priority: 0.85,
    changeFrequency: 'monthly' as const,
  })),
];

const TECHNOLOGY_AND_SERVICES_PAGES: SitemapRouteItem[] = [
  {
    title: 'Services Overview',
    href: '/services',
    description:
      'End-to-end engineering, industrial automation, and digital delivery capabilities.',
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  {
    title: 'Technology Solutions',
    href: '/services/technology',
    description:
      'Modern web engineering, enterprise software, mobile apps, cloud architecture, and applied AI.',
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  {
    title: 'Website Development',
    href: '/services/technology/website-development',
    description:
      'Fast, responsive corporate websites and interactive web platforms engineered for scale.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    title: 'Software Development',
    href: '/services/technology/software-development',
    description:
      'Custom enterprise software engineering, APIs, databases, and operational dashboards.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'Mobile App Development',
    href: '/services/technology/mobile-app-development',
    description:
      'Native and cross-platform iOS & Android applications connected to cloud backends.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    title: 'Cloud & AI',
    href: '/services/technology/cloud-ai',
    description:
      'Scalable cloud infrastructure, telemetry pipelines, and machine learning intelligence.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'Digital Marketing',
    href: '/services/technology/digital-marketing',
    description:
      'Technical SEO, search analytics, and digital growth strategies for industrial brands.',
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  {
    title: 'Engineering Services',
    href: '/services/engineering',
    description:
      'Structural detailing, civil infrastructure design, and manufacturing documentation services.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'Structural Engineering',
    href: '/services/structural-engineering',
    description:
      '3D structural steel modeling, connection detailing, and fabrication shop drawings.',
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  {
    title: 'Civil Engineering',
    href: '/services/civil-engineering',
    description:
      'Civil infrastructure engineering, grading layouts, and technical CAD deliverables.',
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  {
    title: 'Miscellaneous Steel Detailing',
    href: '/services/miscellaneous-steel-detailing',
    description:
      'Fabrication drawings and shop packages for industrial stairs, platforms, handrails, and supports.',
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  {
    title: 'BOM & Material Documentation',
    href: '/services/bom-material-documentation',
    description:
      'Accurate bills of materials, structural take-offs, and procurement-ready schedules.',
    priority: 0.75,
    changeFrequency: 'monthly',
  },
];

const PRODUCTS_PAGES: SitemapRouteItem[] = [
  {
    title: 'All Products & Platforms',
    href: '/products',
    description:
      'Modular National Instruments test hardware platforms and VEST enterprise software products.',
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  {
    title: 'CompactDAQ',
    href: '/products/compactdaq',
    description:
      'Portable, modular USB & Ethernet data acquisition systems for precision sensor validation.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'CompactRIO',
    href: '/products/compactrio',
    description:
      'Real-time embedded controller with user-programmable FPGA for rugged control and IIoT.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'PXI',
    href: '/products/pxi',
    description:
      'High-throughput modular PXI Express instrumentation chassis with sub-nanosecond sync.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'LabVIEW+ Suite',
    href: '/products/labview-suite',
    description:
      'Unified automated test software combining LabVIEW, TestStand, DIAdem, and drivers.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'NI TestStand',
    href: '/products/teststand',
    description:
      'Automated test management and execution platform for test sequencing, hardware integration, limit evaluation, and reporting.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'CellPulse EOL',
    href: '/products/cellpulse-eol',
    description:
      'Turnkey EV battery cell end-of-line validation bench for high-speed OCV, 4-wire Kelvin AC-IR/DC-IR, insulation screening, and grade binning.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'AI Vision PCB Tester',
    href: '/products/ai-vision-tester',
    description:
      'Automated optical and AI machine-vision PCBA inspection system for inline defect screening and serialized traceability.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'ECU Functional Tester',
    href: '/products/ecu-functional-tester',
    description:
      'Black-box automotive and EV ECU functional test rack for BMS, VCU, MCU, and DC-DC validation over CAN, CAN-FD, and LIN.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'End-of-Line (EOL) Tester',
    href: '/products/end-of-line-tester',
    description:
      'Pneumatic spring-pin bed-of-nails EOL test station combining electrical probing, bootloader flashing, and MES traceability.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'Radio Frequency (RF) Tester',
    href: '/products/radio-frequency-tester',
    description:
      'Shielded RF chamber ATE system for repeatable wireless, IoT, and automotive telematics production validation.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'Vehicle Test Bench',
    href: '/products/vehicle-test-bench',
    description:
      'Modular aluminum integration bench uniting OEM vehicle harnesses, ECUs, DIN breakout panels, and programmable loads.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'VEST ERP',
    href: '/products/erp',
    description:
      'Modular business management SaaS spanning CRM, sales, inventory, finance, and service.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    title: 'RepairSync',
    href: '/products/repairsync',
    description:
      'All-in-one mobile phone repair shop SaaS for ticket tracking, WhatsApp status updates, billing, payroll, and parts stock.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'LPGConnect',
    href: '/products/lpgconnect',
    description:
      'Android & Windows app for LPG agencies to manage cylinder stock, vehicle loads, empty returns, WhatsApp PDF billing, and customer balances.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'n8n Auto Posting',
    href: '/products/auto-posting',
    description:
      'Automated social content workflow and multi-channel publishing system.',
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  {
    title: 'Puro Firing Box',
    href: '/products/puro',
    description:
      'Precision industrial firing controller built for demanding automated test setups.',
    priority: 0.75,
    changeFrequency: 'monthly',
  },
];

const PROJECTS_PAGES: SitemapRouteItem[] = [
  {
    title: 'Projects Portfolio',
    href: '/projects',
    description:
      'Showcase of delivered automated test stations, HIL benches, PLC systems, and digital builds.',
    priority: 0.85,
    changeFrequency: 'weekly',
  },
  {
    title: 'Automated Functional Test Station',
    href: '/projects/1',
    description:
      'LabVIEW test executive controlling instruments and DAQ hardware with SQL traceability.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    title: 'Hardware-in-the-Loop Test Bench',
    href: '/projects/2',
    description:
      'Real-time automotive & aerospace HIL validation bench with cRIO/PXI and CAN.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    title: 'Machine Automation with HMI',
    href: '/projects/3',
    description:
      'PLC sequence control, safety interlocks, and operator diagnostics HMI interface.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    title: 'Production Monitoring & Data Logging',
    href: '/projects/4',
    description:
      'PLC-to-PC SCADA integration, Modbus data logging, and real-time KPI dashboards.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    title: 'Predictive Maintenance Analytics',
    href: '/projects/5',
    description:
      'DAQ condition monitoring with Python anomaly-detection models and cloud alerting.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    title: 'Machine Vision Inspection',
    href: '/projects/6',
    description:
      'Automated industrial camera inspection with AI defect detection and audit logging.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    title: 'Structural Steel Detailing Package',
    href: '/projects/7',
    description:
      '3D structural steel models, connection engineering, and shop fabrication drawings.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    title: 'Miscellaneous Steel & BOM Documentation',
    href: '/projects/8',
    description:
      'Detailed drawings and material take-off schedules for industrial steel builds.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    title: 'Industrial Field Telemetry App',
    href: '/projects/9',
    description:
      'Digital asset tracking, inspection records, and mobile dashboards powered by VEST Innovations.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    title: 'Modular ERP Platform',
    href: '/projects/10',
    description:
      'Unified enterprise platform across sales, inventory, finance, and service.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
];

const ABOUT_VEST_PAGES: SitemapRouteItem[] = [
  {
    title: 'About Us',
    href: '/about',
    description:
      'VEST Innovations mission, leadership, global offices, and engineering philosophy.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'Industries We Serve',
    href: '/industries',
    description:
      'Aerospace, defense, automotive, EV, semiconductor, energy, and manufacturing solutions.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    title: 'Careers at VEST',
    href: '/careers',
    description:
      'Engineering and technology career opportunities across LabVIEW, PLC, software, and AI.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    title: 'Privacy Policy',
    href: '/privacy-policy',
    description:
      'How VEST Innovations collects, processes, and safeguards technical inquiry and business contact data.',
    priority: 0.4,
    changeFrequency: 'yearly',
  },
  {
    title: 'Cookie Policy',
    href: '/cookies',
    description:
      'Cookie preferences and session storage details for vestinnovations.com.',
    priority: 0.3,
    changeFrequency: 'yearly',
  },
  {
    title: 'Terms & Conditions',
    href: '/terms-and-conditions',
    description:
      'Legal terms governing website usage, technical enquiries, IP ownership, and delivery.',
    priority: 0.4,
    changeFrequency: 'yearly',
  },
  {
    title: 'Return & Refund Policy',
    href: '/return-policy',
    description:
      'Hardware RMA rules, SaaS subscription cancellations, milestone refunds, and settlement timelines.',
    priority: 0.4,
    changeFrequency: 'yearly',
  },
];

const RESOURCES_AND_BLOG_PAGES: SitemapRouteItem[] = [
  {
    title: 'Engineering Blog & Insights',
    href: '/blogs',
    description:
      'In-depth engineering articles on LabVIEW, accelerated computing, and automated testing.',
    priority: 0.85,
    changeFrequency: 'weekly',
  },
  ...Object.entries(blogContent).map(([slug, post]) => ({
    title: post.title,
    href: `/blogs/${slug}`,
    description: post.metaDescription,
    priority: 0.75,
    changeFrequency: 'monthly' as const,
  })),
];

const CONTACT_AND_SUPPORT_PAGES: SitemapRouteItem[] = [
  {
    title: 'Contact Us',
    href: '/contact',
    description:
      'Reach VEST Innovations engineering teams across India, USA, Canada, and Mexico.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'Book a Demo & Consultation',
    href: '/pricing',
    description:
      'Schedule a live demonstration of LabVIEW automation systems and enterprise software.',
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    title: 'Schedule Technical Session',
    href: '/book',
    description:
      'Book a 1-on-1 engineering scoping call tailored to your hardware and test needs.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    title: 'Frequently Asked Questions',
    href: '/faq',
    description:
      'Technical FAQ covering LabVIEW frameworks, NI hardware, PLC integration, and SLA.',
    priority: 0.75,
    changeFrequency: 'monthly',
  },
];

export const SITEMAP_CATEGORIES: SitemapCategory[] = [
  {
    id: 'home',
    title: 'Home',
    subtitle: 'Primary entry point and corporate site overview.',
    items: HOME_PAGES,
  },
  {
    id: 'systems',
    title: 'Systems',
    subtitle: 'LabVIEW engineering, automated test stands, HIL validation, and industrial automation.',
    items: SYSTEMS_PAGES,
  },
  {
    id: 'technology-services',
    title: 'Technology & Services',
    subtitle: 'Full-stack software, web, mobile, cloud/AI, and structural engineering services.',
    items: TECHNOLOGY_AND_SERVICES_PAGES,
  },
  {
    id: 'products',
    title: 'Products',
    subtitle: 'NI modular instrumentation platforms and proprietary VEST business software.',
    items: PRODUCTS_PAGES,
  },
  {
    id: 'projects',
    title: 'Projects',
    subtitle: 'Delivered functional test stations, PLC cells, vision systems, and software builds.',
    items: PROJECTS_PAGES,
  },
  {
    id: 'about',
    title: 'About VEST',
    subtitle: 'Company overview, target industries, careers, and governance.',
    items: ABOUT_VEST_PAGES,
  },
  {
    id: 'resources-blog',
    title: 'Resources & Blog',
    subtitle: 'Engineering research, thought leadership, and LabVIEW perspectives.',
    items: RESOURCES_AND_BLOG_PAGES,
  },
  {
    id: 'contact-support',
    title: 'Contact & Support',
    subtitle: 'Direct enquiries, technical consultations, live demos, and technical FAQs.',
    items: CONTACT_AND_SUPPORT_PAGES,
  },
];

export function getAllSitemapEntries(): SitemapRouteItem[] {
  const seen = new Set<string>();
  const entries: SitemapRouteItem[] = [];

  for (const category of SITEMAP_CATEGORIES) {
    for (const item of category.items) {
      if (!seen.has(item.href)) {
        seen.add(item.href);
        entries.push(item);
      }
    }
  }

  return entries;
}
