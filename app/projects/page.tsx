"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, Layers } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Future from '@/components/about/Future';

import HelixRibbonHero, {
  type HelixProject,
} from "@/components/projects/HelixRibbonHero";
import { PROJECT_DISCIPLINES, PROJECTS_DATA } from "@/data/projectsData";
import { cn } from "@/lib/utils";

const HELIX_PROJECTS: HelixProject[] = [
  {
    src: "/VEST ERP Dashboard Overview.png",
    title: "VEST ERP Platform",
    subtitle: "Enterprise SaaS & ERP",
    href: "/projects/10",
    alt: "VEST ERP modular enterprise dashboard and mobile analytics interface",
  },
  {
    src: "/Timberpark Renovation Website Mockup.png",
    title: "Timberpark Renovations",
    subtitle: "Web Design & Development",
    href: "/services/technology/website-development",
    alt: "Timberpark Renovation responsive desktop and mobile website mockup by VEST Innovations",
  },
  {
    src: "/VEST Global Cargo Hero Showcase.png",
    title: "VEST Global Cargo",
    subtitle: "Logistics Web Platform",
    href: "/services/technology/website-development",
    alt: "VEST Global Cargo logistics and freight transport responsive website showcase",
  },
  {
    src: "/RK Builders Construction Hero Mockup.png",
    title: "RK Builders & Infrastructure",
    subtitle: "Construction Web Portal",
    href: "/services/technology/website-development",
    alt: "RK Builders residential and commercial construction website mockup",
  },
  {
    src: "/VEST Living Furniture Showcase.png",
    title: "VEST Living Storefront",
    subtitle: "eCommerce Platform",
    href: "/services/technology/website-development",
    alt: "VEST Living luxury furniture eCommerce web and mobile store mockup",
  },
  {
    src: "/VEST Travels_ Hidden Wonders.png",
    title: "VEST Travels Portal",
    subtitle: "Travel & Booking Web App",
    href: "/services/technology/website-development",
    alt: "VEST Travels Discover the World's Hidden Wonders responsive travel platform",
  },
  {
    src: "/VEST Fresh Grocery Website Mockup.png",
    title: "VEST Fresh Grocery",
    subtitle: "Mobile & Web Commerce",
    href: "/services/technology/mobile-app-development",
    alt: "VEST Fresh online grocery web and mobile application mockup",
  },
  ...PROJECTS_DATA.slice(0, 5).map((p) => ({
    src: p.src,
    title: p.title,
    subtitle: p.discipline,
    href: p.href,
    alt: p.alt,
  })),
];

export default function ProjectsPage() {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>("All");

  const filteredProjects = useMemo(() => {
    if (selectedDiscipline === "All") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.discipline === selectedDiscipline);
  }, [selectedDiscipline]);

  return (
    <div className="min-h-screen bg-white text-[var(--ink)] selection:bg-[#E7651A] selection:text-white">
      <Navbar />

      <main>
        {/* 3D Helix Ribbon Showcase using VEST official colors (#FFFFFF, #0B2340, #E7651A, #F4F6F8) */}
        <HelixRibbonHero
          greeting="FROM THOUGHT TO TECH"
          name="Projects"
          portrait="/images/logo.png"
          portraitAlt="VEST Innovations Automated Test System and LabVIEW Engineering Workstation"
          projects={HELIX_PROJECTS}
          count="( 10 case studies )"
          bio="VEST Innovations delivers turnkey LabVIEW ATE benches, HIL validation rigs, PLC/SCADA automation, AI machine vision, structural steel detailing, and enterprise ERP platforms."
          scrollHint="Scroll to explore"
          background="#FFFFFF"
          foreground="#0B2340"
          accent="#E7651A"
          surface="#F4F6F8"
          showInternalNav={false}
          screens={4.4}
        />
        <div className="h-4 md:h-10 bg-white" aria-hidden="true" />

        {/* Complete Crawl-Friendly & Filterable Case Studies Directory */}
        {/* <section
          id="case-studies"
          aria-labelledby="all-projects-heading"
          className="relative bg-[#F4F6F8] border-t border-slate-200/80 py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7651A]/10 border border-[#E7651A]/20 mb-4">
                  <Layers className="w-3.5 h-3.5 text-[#E7651A]" />
                  <span className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[#E7651A]">
                    Engineering Portfolio
                  </span>
                </div>
                <h2
                  id="all-projects-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B2340]"
                >
                  All Case Studies &amp; Deployments
                </h2>
                <p className="mt-3 text-base sm:text-lg text-[#536578] leading-relaxed">
                  Explore real-world production deployments engineered across
                  India, Mexico, and global manufacturing facilities.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B2340] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E7651A] transition-colors"
                >
                  Book Engineering Review
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

           
            <div
              className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-10"
              role="group"
              aria-label="Filter projects by discipline"
            >
              {PROJECT_DISCIPLINES.map((discipline) => {
                const isActive = selectedDiscipline === discipline;
                return (
                  <button
                    key={discipline}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedDiscipline(discipline)}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border",
                      isActive
                        ? "bg-[#0B2340] text-white border-[#0B2340] shadow-sm"
                        : "bg-white text-[#536578] border-slate-200 hover:border-[#E7651A] hover:text-[#0B2340]"
                    )}
                  >
                    {discipline}
                  </button>
                );
              })}
            </div>

  
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#E7651A]/50 transition-all duration-300"
                >
                  <Link
                    href={project.href}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAEFF4] block"
                  >
                    <Image
                      src={project.src}
                      alt={project.alt}
                      width={720}
                      height={450}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-[#0B2340]/90 text-white backdrop-blur-sm">
                        {project.number}
                      </span>
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/95 text-[#0B2340] backdrop-blur-sm border border-slate-200/70">
                        {project.discipline}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-col flex-1 p-5 sm:p-6">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E7651A] mb-1.5">
                      {project.category}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#0B2340] leading-snug mb-2.5 group-hover:text-[#E7651A] transition-colors">
                      <Link href={project.href}>{project.title}</Link>
                    </h3>
                    <p className="text-sm text-[#536578] leading-relaxed mb-4 flex-1">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technology.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#F4F6F8] text-[#0B2340] border border-slate-200/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#536578] line-clamp-1">
                        {project.outcome}
                      </span>
                      <Link
                        href={project.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E7651A] hover:text-[#D05612] shrink-0"
                      >
                        Details
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

        
            <div className="mt-14 sm:mt-16 rounded-3xl bg-[#0B2340] text-white p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E7651A] mb-2">
                  Custom Test &amp; Automation Systems
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Planning a LabVIEW Test Stand, PLC Line, or Vision System?
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Share your UUT requirements, throughput targets, or plant
                  constraints with our engineering teams in Chennai and Ciudad
                  Juárez.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E7651A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#D05612] transition-colors"
                >
                  Discuss a Project
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </section> */}
        <Future />
      </main>

      <Footer />
    </div>
  );
}
