'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Monitor,
  CodeXml,
  Smartphone,
  Building2,
  TrendingUp,
  Users,
  Settings,
  ShoppingCart,
  Database,
  AppWindow,
  Cloud,
  Code,
  Factory,
  Cpu,
  Network,
  LayoutDashboard,
  Bot,
  Tablet,
  Layers,
  Briefcase,
  MapPin,
  UserCircle,
  CloudCog,
  BarChart3,
  Brain,
  Eye,
  LineChart,
  Megaphone,
  Search,
  PenTool,
  Share2,
  Mail,
  BarChart,
  Target,
  PieChart,
  Presentation,
  ArrowUpRight,
} from 'lucide-react';

const SUITES = [
  {
    id: 'website-development',
    code: '01',
    eyebrow: 'WEBSITE DEVELOPMENT',
    title: 'Websites that drive business.',
    description:
      'Modern, high-performance websites tailored for your business needs. We design, develop, and deploy scalable web solutions that look great and deliver real results.',
    image: '/web.png',
    icon: Monitor,
    stats: [
      { value: '100+', label: 'Projects' },
      { value: '4.9 ★', label: 'Rating' },
      { value: '98%', label: 'Retention' },
      { value: '30+', label: 'Industries' },
    ],
    items: [
      { name: 'Corporate Websites', desc: 'Professional websites for your brand', icon: Monitor },
      { name: 'Responsive Design', desc: 'Perfect on all devices', icon: Smartphone },
      { name: 'Engineering Websites', desc: 'Industry-focused web solutions', icon: Building2 },
      { name: 'SEO', desc: 'Higher visibility, more customers', icon: TrendingUp },
      { name: 'B2B Websites', desc: 'Scalable platforms for business growth', icon: Users },
      { name: 'API Integration', desc: 'Seamless third-party integration', icon: Settings },
      { name: 'E-Commerce', desc: 'Feature-rich online stores', icon: ShoppingCart },
      { name: 'CMS', desc: 'Easy content management', icon: Database },
      { name: 'Web Applications', desc: 'Custom web applications for your needs', icon: AppWindow },
      { name: 'Cloud Deployment', desc: 'Secure, scalable and reliable', icon: Cloud },
    ],
  },
  {
    id: 'software-development',
    code: '02',
    eyebrow: 'SOFTWARE DEVELOPMENT',
    title: 'Software that powers industry.',
    description:
      'Custom desktop and enterprise applications built for mission-critical operations. We deliver robust software architectures that streamline complex workflows.',
    image: '/software.png',
    icon: CodeXml,
    stats: [
      { value: '250+', label: 'Apps Built' },
      { value: '100%', label: 'Security' },
      { value: '24/7', label: 'Uptime' },
      { value: '15+ Yrs', label: 'Experience' },
    ],
    items: [
      { name: 'Custom Software', desc: 'Tailored to your specific workflows', icon: Code },
      { name: 'Desktop Applications', desc: 'High-performance native apps', icon: Monitor },
      { name: 'Enterprise Apps', desc: 'Scale across your organization', icon: Building2 },
      { name: 'Industrial Software', desc: 'Reliable control and monitoring', icon: Factory },
      { name: 'Engineering Software', desc: 'Complex mathematical modeling', icon: Cpu },
      { name: 'Database Apps', desc: 'Secure and structured data', icon: Database },
      { name: 'API Development', desc: 'Connect your digital ecosystem', icon: Network },
      { name: 'Dashboard Dev', desc: 'Real-time observability', icon: LayoutDashboard },
      { name: 'Business Automation', desc: 'Eliminate manual processes', icon: Bot },
    ],
  },
  {
    id: 'mobile-app-development',
    code: '03',
    eyebrow: 'MOBILE APP DEVELOPMENT',
    title: 'Apps that connect users.',
    description:
      'Native and cross-platform mobile applications for business and industrial use cases, providing real-time data access and control right from your pocket.',
    image: '/Mobile.png',
    icon: Smartphone,
    stats: [
      { value: '1M+', label: 'Downloads' },
      { value: '4.8 ★', label: 'Store Score' },
      { value: '99%', label: 'Crash-Free' },
      { value: 'iOS / Android', label: 'Platforms' },
    ],
    items: [
      { name: 'Android Apps', desc: 'Native performance for Android', icon: Smartphone },
      { name: 'iOS Applications', desc: 'Premium experience for Apple', icon: Tablet },
      { name: 'Cross-Platform', desc: 'Write once, deploy everywhere', icon: Layers },
      { name: 'Industrial Mobile', desc: 'Rugged device compatibility', icon: Factory },
      { name: 'Business Apps', desc: 'Internal tooling on the go', icon: Briefcase },
      { name: 'Field Service', desc: 'Offline-first capabilities', icon: MapPin },
      { name: 'Customer Portals', desc: 'Direct engagement channels', icon: UserCircle },
    ],
  },
  {
    id: 'cloud-ai',
    code: '04',
    eyebrow: 'CLOUD & AI',
    title: 'Intelligence at global scale.',
    description:
      'Leverage distributed computing and machine learning. We integrate predictive analytics, computer vision, and AI automation directly into your infrastructure.',
    image: '/CLOUD.png',
    icon: Cloud,
    stats: [
      { value: '50TB+', label: 'Daily Data' },
      { value: '<10ms', label: 'Latency' },
      { value: 'AWS / GCP', label: 'Multi-Cloud' },
      { value: '99.99%', label: 'Availability' },
    ],
    items: [
      { name: 'Cloud Applications', desc: 'Serverless and microservices', icon: Cloud },
      { name: 'Cloud APIs', desc: 'Scalable backend endpoints', icon: CloudCog },
      { name: 'Database Systems', desc: 'Distributed data storage', icon: Database },
      { name: 'Data Analytics', desc: 'Actionable business insights', icon: BarChart3 },
      { name: 'AI Applications', desc: 'Intelligent decision making', icon: Brain },
      { name: 'Machine Learning', desc: 'Custom trained models', icon: Network },
      { name: 'Computer Vision', desc: 'Automated inspection & QA', icon: Eye },
      { name: 'Predictive Analytics', desc: 'Forecast trends and failures', icon: LineChart },
      { name: 'AI Automation', desc: 'Smart workflow triggers', icon: Bot },
      { name: 'Cloud Dashboards', desc: 'Global fleet monitoring', icon: LayoutDashboard },
    ],
  },
  {
    id: 'digital-marketing',
    code: '05',
    eyebrow: 'DIGITAL MARKETING',
    title: 'Marketing that drives growth.',
    description:
      'Data-driven marketing strategies tailored to elevate your brand presence. We combine creative campaigns with advanced analytics to deliver measurable ROI.',
    image: '/marketing.png',
    icon: Megaphone,
    stats: [
      { value: '500+', label: 'Campaigns' },
      { value: '300%', label: 'Avg ROI Lift' },
      { value: '50M+', label: 'Reach' },
      { value: '95%', label: 'Success Rate' },
    ],
    items: [
      { name: 'SEO Optimization', desc: 'Dominate search engine rankings', icon: Search },
      { name: 'Content Marketing', desc: 'Engaging, high-value content', icon: PenTool },
      { name: 'Social Media', desc: 'Strategic brand building', icon: Share2 },
      { name: 'Email Campaigns', desc: 'Targeted lead nurturing', icon: Mail },
      { name: 'Performance Analytics', desc: 'Data-driven insights', icon: BarChart },
      { name: 'PPC Advertising', desc: 'High-conversion paid ads', icon: Target },
      { name: 'Market Research', desc: 'Understand your audience', icon: PieChart },
      { name: 'Growth Hacking', desc: 'Rapid scalable marketing', icon: TrendingUp },
      { name: 'Brand Strategy', desc: 'Positioning and messaging', icon: Presentation },
      { name: 'Digital PR', desc: 'Boost brand authority', icon: Megaphone },
    ],
  },
];

export default function TechnologySuitesSection() {
  return (
    <section className="w-full bg-[#F8FAFC] border-t border-slate-200/80 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 xl:px-12">
        {/* Section Heading & Quick Jump Navigation */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
          <div>
            <p className="text-[11px] font-extrabold tracking-[0.22em] uppercase text-[#E7651A] mb-3">
              COMPLETE TECHNOLOGY PORTFOLIO
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-[#0B2340] leading-[1.1]">
              Five Pillars. One Engineering Partner.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SUITES.map((suite) => (
              <a
                key={suite.id}
                href={`#${suite.id}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-slate-200/90 text-xs font-bold text-[#0B2340] hover:border-[#E7651A] hover:text-[#E7651A] transition-colors shadow-xs"
              >
                <span className="font-mono text-[11px] text-[#E7651A]">{suite.code}</span>
                <span>{suite.eyebrow.replace(' DEVELOPMENT', '')}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Stacked Editorial Showcase Cards */}
        <div className="flex flex-col gap-10 md:gap-12">
          {SUITES.map((suite, idx) => {
            const HeaderIcon = suite.icon;
            const visualFirst = idx % 2 === 0;

            return (
              <motion.article
                key={suite.id}
                id={suite.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="scroll-mt-28 rounded-3xl bg-white border border-slate-200/80 shadow-[0_10px_35px_rgba(11,35,64,0.04)] overflow-hidden"
              >
                {/* Card Top Header */}
                <div className="p-6 sm:p-8 lg:px-10 lg:pt-9 lg:pb-7 border-b border-slate-100 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                  <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2.5 mb-3">
                      <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-md bg-[#E7651A]/10 text-[#E7651A] font-mono text-xs font-extrabold">
                        {suite.code}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0B2340]/70">
                        <HeaderIcon size={14} className="text-[#E7651A]" />
                        {suite.eyebrow}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B2340] mb-2.5">
                      {suite.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {suite.description}
                    </p>
                  </div>

                  {/* Inline Metric Chips */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
                    {suite.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl bg-slate-50 border border-slate-200/70 px-4 py-3 text-left"
                      >
                        <div className="text-lg sm:text-xl font-black text-[#0B2340] tracking-tight leading-none">
                          {stat.value}
                        </div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-1.5">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Split Showcase Body */}
                <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#F4F7FB] border border-slate-200/60 p-6 h-full ${
                      visualFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center justify-center min-h-[220px] sm:min-h-[260px]">
                      <img
                        src={suite.image}
                        alt={`${suite.eyebrow} Showcase`}
                        className="w-full h-auto max-h-[280px] object-contain drop-shadow-lg mix-blend-multiply"
                      />
                    </div>

                    <div className="pt-5 mt-5 border-t border-slate-200/70 flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold text-slate-500">
                        Custom architecture &amp; delivery
                      </span>
                      <Link
                        href={`/contact?topic=${encodeURIComponent(suite.eyebrow)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B2340] hover:text-[#E7651A] transition-colors group"
                      >
                        <span>Discuss Project</span>
                        <ArrowUpRight
                          size={15}
                          className="text-[#E7651A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </div>
                  </div>

                  {/* Capabilities Tile Grid */}
                  <div
                    className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 ${
                      visualFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {suite.items.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <div
                          key={item.name}
                          className="flex items-start gap-3.5 rounded-2xl border border-slate-200/70 bg-slate-50/60 hover:bg-white hover:border-[#E7651A]/40 p-4 transition-all"
                        >
                          <div className="w-9 h-9 rounded-xl bg-[#E7651A]/10 flex items-center justify-center shrink-0 mt-0.5">
                            <ItemIcon size={18} strokeWidth={2} className="text-[#E7651A]" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-[14px] font-bold text-[#0B2340] leading-snug">
                              {item.name}
                            </h4>
                            <p className="text-[12px] text-slate-500 leading-snug mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
