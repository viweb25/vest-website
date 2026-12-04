import type { Metadata } from "next";
import ProjectDetailsClient from "./ProjectDetailsClient";
import { createPageMetadata } from "@/lib/seo";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/JsonLd";

const PROJECT_META: Record<string, { title: string; description: string }> = {
  "1": {
    title: "Automated Functional Test Station",
    description:
      "LabVIEW test executive controlling instruments and DAQ hardware with configurable sequences, limits, and SQL traceability.",
  },
  "2": {
    title: "Hardware-in-the-Loop Test Bench",
    description:
      "Real-time HIL validation setup using cRIO/PXI, CAN communication, and automated verification reporting.",
  },
  "3": {
    title: "Machine Automation with HMI",
    description:
      "Industrial PLC sequence control, safety interlocks, and intuitive operator HMI diagnostics.",
  },
  "4": {
    title: "Production Monitoring & Data Logging",
    description:
      "PLC-to-PC SCADA integration, Modbus telemetry logging, and live plant-floor production visibility.",
  },
  "5": {
    title: "Predictive Maintenance Analytics",
    description:
      "DAQ condition monitoring combined with Python anomaly-detection models for early fault warning.",
  },
  "6": {
    title: "Machine Vision Inspection",
    description:
      "Industrial camera-based inspection using computer vision models with automated result logging.",
  },
  "7": {
    title: "Structural Steel Detailing Package",
    description:
      "Coordinated 3D structural modeling, connection details, and fabrication-ready shop drawings.",
  },
  "8": {
    title: "Miscellaneous Steel & BOM Documentation",
    description:
      "Detailed steel fabrication drawings, material take-offs, and BOM procurement schedules.",
  },
  "9": {
    title: "Industrial Field Telemetry App",
    description:
      "Connected digital asset service tracking, equipment records, and mobile dashboards built by VEST Innovations.",
  },
  "10": {
    title: "Modular ERP Platform",
    description:
      "Unified enterprise SaaS across sales, inventory, finance, and operations powered by VEST ERP.",
  },
};

export function generateStaticParams() {
  return Object.keys(PROJECT_META).map((id) => ({ id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const proj = PROJECT_META[params.id] ?? {
    title: `Engineering Project ${params.id}`,
    description:
      "Detailed engineering and industrial automation project case study by VEST Innovations.",
  };

  return createPageMetadata({
    title: proj.title,
    description: proj.description,
    path: `/projects/${params.id}`,
  });
}

export default function ProjectDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const proj = PROJECT_META[params.id];
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: proj?.title ?? `Project ${params.id}`, path: `/projects/${params.id}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <ProjectDetailsClient params={params} />
    </>
  );
}
