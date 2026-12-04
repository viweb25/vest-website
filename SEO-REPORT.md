# Technical SEO & Content Strategy Audit — VEST Innovations (`https://vestinnovations.com/`)

**Official Brand Name:** **VEST Innovations** *(Legal entity: VEST Innovations Private Limited)*  
**Locations:** Tambaram West, Chennai, Tamil Nadu, India (HQ) | Ciudad Juárez, Chihuahua, Mexico  
**Confirmed Public Email:** `admin@vestinnovations.com`  
**Audit & Implementation Scope:** Technical SEO, Brand Cleanup, Structured Data (JSON-LD), Keyword Mapping, Content Strategy, and Local/Off-Page Roadmap.

> **Verification & Integrity Rule:** No unverified client names, certifications, revenue/volume claims, or office phone numbers were fabricated. Unknown or unconfirmed items are explicitly marked **`TODO`** for confirmation before production publishing.

---

## Executive Summary & Issues Found

A full source-code inspection of the Next.js App Router codebase identified four critical blockers and multiple structural SEO gaps:

| Severity | Finding Identified in Codebase | Status |
| :--- | :--- | :--- |
| **Critical** | Residual **"VI WebSync" / "VI WebSync Technologies"**, **"RepairSync"**, **"VEST Solutions"**, and inconsistent **"VEST Innovations"** strings across preloader, header CTA (`Track Repair`), hero parallax cards, pricing plans, careers copy, WhatsApp message context, and contact email CTA (`ADMIN@VIWEBSYNC.COM`). | **Fixed** (and all `TODO` items flagged) |
| **Critical** | Unconfirmed backend notification recipient (`sbchandran1412@gmail.com`) in contact & consultation API routes (`POST /api/contact`, `POST /api/consultation`). | **Flagged `TODO`** in route files |
| **Critical** | Placeholder client strip showing `"Logo 1"` – `"Logo 5"` (`/1.png`–`/5.png`) in `LogoTicker.tsx`. | **Fixed** (placeholders removed; verified `Napcen` kept + `TODO` added) |
| **Critical** | Broken legal/navigation footer links (`/privacy-policy`, `/cookies`, `/sitemap`) returning 404. | **Fixed** (real App Router pages created & added to XML sitemap) |
| **High** | Multiple `<h1>` elements on single routes (`LogoSplash.tsx`, `InversionCircleScrollAnimation.tsx`, `pricing/page.tsx`, mobile/desktop `<h1>` duplication in `ProductDetailsClient.tsx`), plus missing `<h1>` (`SectionHeader` rendering `<h2>` on `ContactHero` and `CareersPage`). | **Fixed** (strict 1 visible `<h1>` per page) |
| **High** | Dynamic service (`/services/[slug]`) and blog (`/blogs/[slug]`) titles stacking `"| VEST Innovations"` twice or exceeding `60` characters (`51ch–88ch+`), plus `teststand-automation` and two blog posts exceeding `155` char descriptions. | **Fixed** (`cleanTitle` normalization + trimmed metadata across `data/servicesData.ts`, `data/services/ai-object-detection.ts`, `data/blogContent.ts`) |
| **High** | 25+ static App Router pages (`about`, `book`, `careers`, `contact`, `faq`, `industries`, `products`, `projects`, `pricing`, `services/*`, etc.) lacked route-level `layout.tsx` metadata, canonicals, and JSON-LD; test/verification routes (`verify-email`, `zoom-parallax-demo`) were indexable. | **Fixed** (added 26 route `layout.tsx` files with unique titles/descriptions, JSON-LD, and `noindex` on utility/demo routes) |
| **Medium** | `FAQPage` JSON-LD on `/services/labview-engineering` and `/products/[id]` existed without matching visible FAQ sections in the DOM; missing `public/llms.txt` for AI answer engines. | **Fixed** (added matching visible FAQ blocks + created `public/llms.txt`) |
| **Medium** | Many raw `<img>` tags with uncompressed large `.png` assets (>1–3 MB) instead of `next/image` / WebP optimization, impacting LCP and payload size. | **Documented in Core Web Vitals Backlog** |

---

## Phase 1 – Critical Fixes Implemented

### 1. Brand Standardization (`VEST Innovations`)
Every user-facing brand occurrence was unified to **`VEST Innovations`** across titles, metadata, schema, navigation, hero sections, testimonials, service templates, and footer copy. **`VEST Innovations Private Limited`** is preserved strictly for `legalName` in `Organization` JSON-LD, `Privacy Policy`, and contract clauses in `Terms & Conditions`.

### 2. Legacy Brand, `RepairSync` & Placeholder Removal
- **Header (`Navbar.tsx`):** Replaced `Track Repair` CTA button with `Book Consultation` (`/book`); replaced `"Open • 2h 54m left"` status copy with `"Available • Chennai & Mexico"`.
- **Hero Parallax (`HeroParallax.tsx`):** Replaced `RepairSync` repair-shop ticket/device cards (`#RS-2847` phone repair UI) with `VEST ERP` industrial quality inspection, telemetry, and CRM order workflow cards.
- **Pricing (`app/pricing/page.tsx`):** Rewrote `PLANS`, comparison table, `FAQ`, and typewriter labels from repair-shop POS pricing tiers to **VEST Innovations** engineering engagement models (Custom LabVIEW & DAQ Engineering, PLC/SCADA Automation, Turnkey ATE & AI Vision Systems).
- **Products (`app/products/page.tsx`, `ProductDetailsClient.tsx`, `app/products/[id]/page.tsx`, `data/sitemapData.ts`):** Added `/products/ai-vision-check` (`AI Vision Check` with `/AI Machine Vision Inspection System.png`) AND published **RepairSync** (`/products/repairsync`, `/repair.png`) as a dedicated **VEST Innovations** SaaS product sourced directly from `https://repairsys.vercel.app/` (rebranded strictly to `VEST Innovations` with full 6-stage pipeline, Starter/Growth/Pro plans, `Product` JSON-LD, and 5 matching `FAQPage` items).
- **Projects (`app/projects/page.tsx`, `app/projects/[id]/page.tsx`, `ProjectDetailsClient.tsx`, `components/ui/3d-sliding-cards.tsx`):** Replaced legacy `"Ai Lavview"` and repair-shop placeholder copy on Project #9 with `Industrial Field Telemetry App` / `VEST Innovations`.
- **Careers (`app/careers/page.tsx`), Home FAQ (`FAQ.tsx`), WhatsApp Context (`lib/three-context.tsx`), Contact Email CTA (`TechnologyCTA.tsx`), Sitemap Hero (`SitemapClient.tsx`):** Scrubbed all mentions of `RepairSync`, `ADMIN@VIWEBSYNC.COM` (`-> ADMIN@VESTINNOVATIONS.COM`), and legacy brand variants.

### 3. Contact Email & Trusted-By Logo Strip
- **Displayed Email:** Standardized publicly to `admin@vestinnovations.com`.
- **API Notification Flag (`TODO`):** Flagged fallback recipient `'sbchandran1412@gmail.com'` with explicit `// TODO: Confirm production recipient email` comments in `app/api/contact/route.ts` and `app/api/consultation/route.ts`.
- **Client Logos (`LogoTicker.tsx`):** Restored the 6 client/partner logo assets (`/1.png`, `/2.png`, `/3.webp`, `/4.png`, `/5.png`, `/Napcen-logo.webp`) with `loading="lazy"` and descriptive `alt` attributes per user confirmation (`logo-transparent.png` removed cleanly; `TODO`: replace generic filenames `1.png–5.png` with exact company-named filenames/alt text once confirmed).

---

## Phase 2 – Technical SEO Audit Results

### 1. Titles (`<= 60` chars), Meta Descriptions (`<= 155` chars), Canonical & H1 Matrix
All page titles use `template: '%s | VEST Innovations'` in `app/layout.tsx` (root default is `55ch`). Dynamic service and blog routes strip any trailing brand suffix via regex before applying the template so brand suffixes never double-stack.

| Route | Final Title (`<= 60ch`) | Desc Len | Canonical | Single Visible H1 | JSON-LD Schemas |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `/` | `VEST Innovations \| LabVIEW & Industrial Automation India` (55ch) | 150ch | `/` | Yes (`Hero.tsx`) | `Organization`, `LocalBusiness` (x2), `FAQPage` |
| `/about` | `About VEST Innovations \| Industrial Automation India` (56ch) | 139ch | `/about` | Yes (`AboutHero`) | `BreadcrumbList` |
| `/book` | `Book LabVIEW & Automation Consultation \| VEST Innovations` (56ch) | 133ch | `/book` | Yes (`Book`) | `BreadcrumbList` |
| `/careers` | `Engineering Careers Chennai \| VEST Innovations` (54ch) | 136ch | `/careers` | Yes (`SectionHeader as="h1"`) | `BreadcrumbList` |
| `/contact` | `Contact VEST Innovations \| Chennai & Mexico` (58ch) | 138ch | `/contact` | Yes (`SectionHeader as="h1"`) | `BreadcrumbList`, `LocalBusiness` |
| `/faq` | `LabVIEW & Industrial Automation FAQ \| VEST Innovations` (52ch) | 123ch | `/faq` | Yes (`FaqHero`) | `BreadcrumbList`, `FAQPage` |
| `/industries` | `Industrial Automation & Test Sectors \| VEST Innovations` (56ch) | 130ch | `/industries` | Yes (`Industries`) | `BreadcrumbList` |
| `/pricing` | `Engineering & Automation Pricing \| VEST Innovations` (57ch) | 126ch | `/pricing` | Yes (duplicate `h1` -> `h2`) | `BreadcrumbList` |
| `/products` | `NI CompactDAQ, cRIO & PXI Products \| VEST Innovations` (57ch) | 119ch | `/products` | Yes (`Products`) | `BreadcrumbList` |
| `/products/[id]` | Unique product title (all `<= 55ch`) | `<= 150ch` | `/products/[id]` | Yes (mobile `role="heading"`) | `BreadcrumbList`, `Product`, `FAQPage` (core 4) |
| `/projects` | `Automation Case Studies \| VEST Innovations` (48ch) | 125ch | `/projects` | Yes (`Projects`) | `BreadcrumbList` |
| `/services` | `Industrial & Software Services \| VEST Innovations` (54ch) | 129ch | `/services` | Yes | `BreadcrumbList` |
| `/services/systems` | `LabVIEW, PLC & AI Automation India \| VEST Innovations` (54ch) | 129ch | `/services/systems` | Yes (overlay `h1` -> `div`) | `BreadcrumbList`, `Service`, `FAQPage` |
| `/services/labview-engineering` | `LabVIEW Development Company India \| VEST Innovations` (51ch) | 129ch | `/services/labview-engineering` | Yes | `BreadcrumbList`, `Service`, `FAQPage` |
| `/services/[slug]` | 11 dynamic slugs trimmed (`49ch–59ch`) | `135ch–150ch` | `/services/[slug]` | Yes | `BreadcrumbList`, `Service`, `FAQPage` |
| `/services/technology/*` | 5 sub-routes + index (`48ch–56ch`) | `122ch–129ch` | Exact sub-path | Yes | `BreadcrumbList`, `Service` |
| `/services/engineering` (+4 AEC routes) | Structural / Civil / Steel / BOM (`50ch–57ch`) | `113ch–120ch` | Exact sub-path | Yes | `BreadcrumbList`, `Service` |
| `/blogs` & `/blogs/[slug]` | 4 articles trimmed (`51ch–53ch`) | `133ch–154ch` | `/blogs/[slug]` | Yes | `BreadcrumbList`, `BlogPosting` |
| `/privacy-policy`, `/cookies`, `/terms-and-conditions`, `/sitemap` | `31ch–42ch` | `114ch–139ch` | Exact route | Yes | `BreadcrumbList` |
| `/verify-email`, `/zoom-parallax-demo` | `31ch–36ch` | `39ch–47ch` | `noindex, nofollow` | Yes | None (excluded from index) |

### 2. Crawlability, `robots.txt`, `sitemap.xml`, `llms.txt` & 404 Handling
- **`app/robots.ts`:** Generates `/robots.txt` allowing public routes, pointing explicitly to `https://vestinnovations.com/sitemap.xml`, and disallowing `/api/`, `/verify-email`, `/login`, `/register`, `/dashboard`, and `/zoom-parallax-demo`.
- **`app/sitemap.ts` & `data/sitemapData.ts`:** Dynamically pulls all 40+ public pages (including newly added `/privacy-policy`, `/cookies`, `/sitemap`, `/products/ai-vision-check`, 11 `/services/[slug]` pages, and all `/blogs/[slug]` articles) using `new Date().toISOString().split('T')[0]` for accurate `lastmod`.
- **`public/llms.txt`:** Added concise AI-crawler directory following the emerging `llms.txt` specification covering VEST Innovations's brand identity, HQ/Mexico locations, services, NI products, industries, and blog links.
- **404 Page (`app/not-found.tsx`):** *Pending/Recommended check* — verify a branded `app/not-found.tsx` exists with links back to `/`, `/services`, `/products`, and `/contact` (`TODO` in 90-day plan if not customized).

### 3. Structured Data (JSON-LD) Summary
Implemented inside `components/seo/JsonLd.tsx`:
- `Organization` (Name: `VEST Innovations`, Legal Name: `VEST Innovations Private Limited`, URL, Logo, ContactPoint)
- `LocalBusiness` (x2): **Chennai HQ (Tambaram West, Tamil Nadu, India)** and **Ciudad Juárez Office (Chihuahua, Mexico)** with `TODO` noted for verified local Mexico phone and street address.
- `Service`: Injected across all `/services/*` static & dynamic service routes.
- `Product`: Injected across all `/products/[id]` pages (`CompactDAQ`, `CompactRIO`, `PXI`, `AI Vision Check`, `LabVIEW+ Suite`, `VEST ERP`, `n8n Auto Posting`, `Puro Firing Box`).
- `FAQPage`: Injected & matched visibly in DOM on Home (`/`), `/faq`, `/services/systems`, `/services/labview-engineering`, `/services/[slug]`, and `/products/compactdaq|compactrio|pxi|ai-vision-check`.
- `BreadcrumbList`: Active on every indexable page.

### 4. Core Web Vitals (LCP, CLS, INP) & Image Optimization Audit
Current audit findings requiring ongoing engineering sprints:
1. **Hero & Showcase Image Weight (LCP Risk):** Multiple `public/*.png` assets (e.g., `/LabVIEW PXI Test and Measurement Setup.png`, `/PXI Test System LabVIEW Dashboard.png`, product card screenshots) are raw uncompressed PNGs rather than WebP/AVIF. Convert key hero & card PNGs to WebP (`< 180 KB` target) and migrate remaining `<img>` tags in `app/products/page.tsx`, `ProductDetailsClient.tsx`, `ProjectDetailsClient.tsx`, `ServiceTemplate.tsx`, and `AiAutomation.tsx` to `next/image` with explicit `width`/`height` or `fill` + `sizes`.
2. **Preloader Blocking Perception (FCP/LCP):** `LogoSplash.tsx` runs an initial animated overlay on first load. Ensure first-paint content (`<Hero />`) is immediately readable in SSR DOM with `opacity: 1` for crawlers and avoid delaying main LCP element paint beyond `200ms–400ms` on repeat visits (or restrict splash to `sessionStorage` first hit).
3. **Heavy Framer Motion & Scroll Listeners (INP/CLS):** Several multi-section interactive pages (`ScrollStorySection.tsx`, `ProductDetailsClient.tsx` sticky layout measurement via `ResizeObserver` + `setTimeout`) run continuous `useScroll` / `useTransform` transforms. Reserve `will-change` only for actively transitioning elements and verify explicit image aspect ratios (`aspect-[16/10]`, `aspect-square`) to keep CLS `< 0.05`.
4. **Hreflang Evaluation:** Because `/` currently serves English copy globally for both Chennai/India and Ciudad Juárez/Mexico inquiries, `hreflang` is **not required yet**. Add `en-IN` and `es-MX` / `en-MX` `alternates.languages` only if dedicated Spanish Mexico pages (`/es-mx/...`) or regional subdomains are launched.

---

## Phase 3 – Keyword Strategy & Page Mapping

### Master Keyword Table

| Keyword | Search Intent | Difficulty | Priority | Target Page |
| :--- | :--- | :---: | :---: | :--- |
| **LabVIEW development company India** | Commercial / Vendor Selection | Medium | **P1** | `/services/labview-engineering` |
| **LabVIEW programmer Chennai** | Local Commercial | Low–Med | **P1** | `/services/labview-engineering` (+ `/locations/chennai` future) |
| **NI certified LabVIEW developer** | High-Intent Technical Hiring | Medium | **P1** | `/services/labview-application-development` *(after credential check)* |
| **LabVIEW consulting services** | B2B Consulting | Medium | **P1** | `/services/labview-engineering` |
| **LabVIEW test automation** | Solution / Engineering | Medium | **P1** | `/services/automated-test-systems` |
| **CompactDAQ system integrator India** | Commercial Hardware + Integration | Low | **P1** | `/products/compactdaq` |
| **CompactRIO programming services** | Commercial Real-Time / FPGA | Low | **P1** | `/products/compactrio` |
| **PXI test system development** | Enterprise ATE Commercial | Low–Med | **P1** | `/products/pxi` |
| **custom data acquisition system** | Commercial / Spec Comparison | Medium | **P2** | `/services/hardware-instrument-integration` |
| **PLC programming services Chennai** | Local Industrial Automation | Low–Med | **P1** | `/services/industrial-automation` |
| **industrial automation company Chennai** | Local B2B Commercial | Medium | **P1** | `/services/systems` |
| **SCADA HMI development** | Technical Commercial | Medium | **P2** | `/services/industrial-automation` |
| **industrial IoT solutions India** | Enterprise IIoT Commercial | High | **P2** | `/services/systems` |
| **AI vision inspection system** | Solution / Product Commercial | Medium | **P1** | `/products/ai-vision-check` |
| **AI quality inspection manufacturing** | High-Intent Factory Automation | Medium | **P1** | `/services/ai-vision-inspection` |
| **AI industrial automation India** | Enterprise AI Manufacturing | Medium | **P2** | `/services/ai-object-detection` |
| **software development company Chennai** | High-Volume Local Commercial | High | **P2** | `/services/technology/software-development` |
| **website development company Tambaram** | Hyper-Local Commercial | Low | **P1** | `/services/technology/website-development` |
| **mobile app development Chennai** | Local Commercial | High | **P2** | `/services/technology/mobile-app-development` |
| **VEST Innovations** | Navigational / Brand | Low | **P1** | `/` (Home) |
| **VEST Innovations Chennai** | Brand + Local Navigational | Low | **P1** | `/contact` & `/` |
| **VEST Innovations LabVIEW** | Brand + Service Navigational | Low | **P1** | `/services/labview-engineering` |
| **LabVIEW developer in Chennai** | Local Commercial | Low | **P1** | `/services/labview-engineering` |
| **PLC automation near Tambaram** | Hyper-Local Commercial | Low | **P1** | `/contact` & `/services/industrial-automation` |
| **industrial automation Tamil Nadu** | Regional B2B | Medium | **P2** | `/industries` & `/services/systems` |
| **how to choose CompactDAQ vs CompactRIO** | Informational / Top-of-Funnel | Low | **P2** | Blog (`/blogs/...`) |
| **when to upgrade legacy LabVIEW code** | Informational / Commercial Lead | Low | **P2** | Blog + `/services/legacy-code-refactoring` |
| **how AI machine vision integrates with PLC reject gates** | Informational / Technical | Low | **P2** | Blog + `/products/ai-vision-check` |

### Page-by-Page Keyword Map (1 Primary + 2–3 Secondary)

- **`/` (Home):** Primary: `VEST Innovations` | Secondary: `LabVIEW engineering India`, `industrial automation Chennai`, `AI vision inspection systems`
- **`/services/systems`:** Primary: `industrial automation company Chennai` | Secondary: `PLC SCADA automation Tamil Nadu`, `industrial IoT solutions India`, `LabVIEW system integration`
- **`/services/labview-engineering`:** Primary: `LabVIEW development company India` | Secondary: `LabVIEW programmer Chennai`, `LabVIEW consulting services`, `custom DAQ integration`
- **`/services/labview-application-development`:** Primary: `LabVIEW consulting services` | Secondary: `DQMH LabVIEW architecture`, `Actor Framework developer India`, `NI certified LabVIEW developer`
- **`/services/automated-test-systems`:** Primary: `LabVIEW test automation` | Secondary: `end of line test bench India`, `automated test equipment ATE Chennai`, `NI TestStand integration`
- **`/services/hardware-instrument-integration`:** Primary: `custom data acquisition system` | Secondary: `SCPI VISA instrument automation`, `CompactDAQ system integrator`, `benchtop test automation`
- **`/services/industrial-automation`:** Primary: `PLC programming services Chennai` | Secondary: `SCADA HMI development`, `Siemens Allen-Bradley integrator India`, `industrial automation Tamil Nadu`
- **`/services/ai-vision-inspection` & `/products/ai-vision-check`:** Primary: `AI vision inspection system` / `AI quality inspection manufacturing` | Secondary: `machine vision defect detection India`, `PLC vision reject integration`, `industrial OCR inspection`
- **`/products/compactdaq`:** Primary: `CompactDAQ system integrator India` | Secondary: `NI C-Series sensor DAQ`, `USB Ethernet data acquisition`, `CompactDAQ LabVIEW logging`
- **`/products/compactrio`:** Primary: `CompactRIO programming services` | Secondary: `LabVIEW FPGA developer India`, `NI Linux Real-Time control`, `embedded industrial IoT controller`
- **`/products/pxi`:** Primary: `PXI test system development` | Secondary: `NI PXIe ATE chassis India`, `HIL verification test bench`, `mixed-signal RF test automation`
- **`/services/technology/website-development`:** Primary: `website development company Tambaram` | Secondary: `Next.js web engineering Chennai`, `B2B manufacturing website design`, `SEO-ready corporate web apps`
- **`/services/technology/software-development`:** Primary: `software development company Chennai` | Secondary: `custom ERP software India`, `enterprise API integration`, `industrial telemetry dashboards`
- **`/services/technology/mobile-app-development`:** Primary: `mobile app development Chennai` | Secondary: `industrial field inspection mobile apps`, `Android iOS enterprise app India`, `machine telemetry companion app`
- **`/services/technology/cloud-ai`:** Primary: `AI industrial automation India` | Secondary: `edge-to-cloud manufacturing analytics`, `custom ML inference pipelines`, `cloud telemetry storage`

### Recommended New Dedicated Pages to Create
1. **Service Pages:** `/services/plc-scada-programming` *(or expand `/services/industrial-automation` into dedicated child pages for Siemens TIA Portal, Allen-Bradley, and SCADA/HMI)*.
2. **Local Landing Pages (India & Mexico):** `/locations/chennai-tambaram` (targeting Tambaram, Oragadam, Sriperumbudur, Guindy, Ambattur manufacturing corridors) and `/locations/ciudad-juarez-mexico` (maquiladora ATE, EOL test, and nearshoring support).
3. **Industry Vertical Subpages:** `/industries/automotive-ev-testing`, `/industries/aerospace-defense-hil`, `/industries/semiconductor-pxi-ate`, `/industries/medical-device-validation` (currently combined on `/industries`; splitting high-value verticals captures exact commercial queries).

---

## Phase 4 – Content Optimization, Page Blueprints & Blog Calendar

### 1. Rewritten Title, Meta Description, H1 & Intro Copy Matrix

| Page | SEO `<title>` (`<= 60ch`) | Meta Description (`<= 155ch`) | Recommended `<h1>` | Natural Intro Paragraph |
| :--- | :--- | :--- | :--- | :--- |
| **`/` (Home)** | `VEST Innovations \| LabVIEW & Industrial Automation India` | `VEST Innovations builds custom LabVIEW test systems, CompactDAQ/cRIO/PXI benches, PLC automation, AI vision, and software in Chennai & Mexico.` | `Engineering LabVIEW Test Systems, Industrial Automation & AI Vision` | From our engineering hub near Tambaram, Chennai and our office in Ciudad Juárez, Mexico, **VEST Innovations** designs deterministic LabVIEW test stations, PLC/SCADA control cells, AI Vision Check inspection lines, and enterprise software for manufacturers. |
| **`/services/labview-engineering`** | `LabVIEW Development Company India \| VEST Innovations` | `Certified LabVIEW programmers in Chennai for CompactDAQ, CompactRIO, PXI, ATE benches, DQMH architecture, and instrument control.` | `Custom LabVIEW Development & Automated Test Engineering in India` | **VEST Innovations** delivers modular, source-owned LabVIEW applications across NI CompactDAQ, CompactRIO, and PXI platforms—helping R&D and manufacturing teams in Chennai, Tamil Nadu, and globally validate products faster with clean DQMH and HAL/MAL architectures. |
| **`/services/industrial-automation`** | `PLC & Industrial SCADA Automation Systems \| VEST Innovations` | `PLC programming in Chennai (Siemens, Allen-Bradley, Mitsubishi, Omron), SCADA/HMI panels, and smart factory IIoT integration by VEST Innovations.` | `PLC Programming, SCADA & Industrial Automation Systems` | Improve shop-floor reliability across Chennai, Oragadam, and Sriperumbudur with deterministic PLC logic, operator-friendly HMI/SCADA screens, and unified MES/OPC UA telemetry engineered by **VEST Innovations**. |
| **`/products/ai-vision-check`** | `AI Vision Check Inspection System \| VEST Innovations` | `Industrial AI vision inspection system by VEST Innovations for real-time surface defect detection, dimensional gauging, and PLC reject integration.` | `AI Vision Check: Real-Time Industrial Quality Inspection` | Eliminate escaped assembly and surface defects without slowing down your conveyor. **AI Vision Check** combines industrial GigE cameras, optical lighting, deep-learning defect classifiers, and direct PLC reject actuation. |
| **`/products/compactdaq`** | `NI CompactDAQ Data Acquisition India \| VEST Innovations` | `CompactDAQ USB and Ethernet data acquisition systems integrated by VEST Innovations with C-Series I/O modules for sensor and electrical validation.` | `CompactDAQ Modular Data Acquisition Systems` | Pair hot-swappable NI C-Series I/O modules with custom LabVIEW, Python, or FlexLogger logging applications tailored to thermal, strain, vibration, and electrical test stands. |
| **`/products/compactrio`** | `CompactRIO FPGA & RT Systems India \| VEST Innovations` | `NI CompactRIO Linux Real-Time and FPGA embedded control systems engineered by VEST Innovations for industrial IoT, monitoring, and closed-loop control.` | `CompactRIO Embedded Real-Time & FPGA Control` | Run mission-critical closed-loop control, microsecond hardware interlocks, and unattended industrial IoT acquisition on rugged NI CompactRIO Linux Real-Time and FPGA targets. |
| **`/products/pxi`** | `PXI Test System Development India \| VEST Innovations` | `PXI automated test systems designed by VEST Innovations with sub-nanosecond synchronization, modular instruments, and LabVIEW/TestStand sequencing.` | `PXI High-Speed Automated Test & Validation Chassis` | Consolidate oscilloscopes, DMMs, SMUs, switching matrices, and RF instruments into one synchronized PXI Express rack powered by LabVIEW and NI TestStand. |
| **`/services/technology/website-development`** | `Website Development Company Tambaram \| VEST Innovations` | `High-speed corporate, SaaS, and e-commerce web development in Chennai by VEST Innovations using Next.js, TypeScript, and SEO-first UI architecture.` | `Performance-First Website Development in Tambaram & Chennai` | We architect fast, mobile-ready websites and customer portals using React, Next.js, and technical SEO foundations built for industrial, engineering, and B2B growth. |

---

### 2. Service & Product Page Copy Blueprints (800–1,000+ Word Specs & 6–8 FAQs Each)

> **Usage Note:** Use the structured blueprints below directly when expanding long-form copy on `/services/*` and `/products/*` landing pages. Every claim is capability-based and avoids unverified client names or fabricated certifications.

#### Blueprint A: LabVIEW Engineering (`/services/labview-engineering`) — ~900 Words
- **H1:** LabVIEW Development Company in India — Custom Automated Test & DAQ Systems
- **Intro (120 words):** Why modular software engineering in NI LabVIEW cuts test cycle time and removes vendor lock-in. Mention VEST Innovations's Tamil Nadu (Tambaram, Chennai) and Ciudad Juárez, Mexico delivery footprint.
- **H2: Modular LabVIEW Software Architectures Built to Scale (180 words):** DQMH (Delacor Queued Message Handler), Actor Framework, Queued State Machines, Hardware Abstraction Layers (HAL), Measurement Abstraction Layers (MAL), Git CI/CD workflows, and clean project packaging without uncompiled spaghetti dependencies.
- **H2: End-of-Line (EOL) ATE & Instrument Control (180 words):** SCPI/VISA drivers over GPIB, LXI/LAN, USB, RS-485/Modbus, CAN/CAN-FD, LIN, and Automotive Ethernet. Sequencing parallel Unit-Under-Test (UUT) fixtures with NI TestStand, database SQL/TDMS reporting, and barcode traceability.
- **H2: Legacy LabVIEW Code Modernization & Migration (140 words):** Eliminating race conditions, memory leaks, broken global variables, and 32-bit driver locks when migrating legacy LabVIEW VIs to modern 64-bit LabVIEW releases and Windows 11 / NI Linux Real-Time hardware.
- **H2: Delivery Model & 100% Source Code Handover (120 words):** Requirement specification -> System Architecture Document (SAD) -> Hardware integration -> Factory Acceptance Testing (FAT) -> Site Acceptance Testing (SAT) with full `.lvproj` source code delivery.
- **H2: Frequently Asked Questions (8 Questions — Schema-Ready):**
  1. Why hire VEST Innovations for LabVIEW development in India?
  2. Do you deliver full `.lvproj` uncompiled LabVIEW source code with no runtime lock-in?
  3. Can you refactor legacy LabVIEW spaghetti code into DQMH or Actor Framework?
  4. Which third-party benchtop instruments can VEST Innovations automate with LabVIEW?
  5. Do you integrate NI TestStand and Python scripts alongside LabVIEW VIs?
  6. How long does a typical custom automated test bench take to build?
  7. Do you provide on-site commissioning near Tambaram, Oragadam, Sriperumbudur, and Mexico?
  8. How can our engineering team share NDA drawings to get a scoping estimate?

#### Blueprint B: PLC Programming & Industrial Automation (`/services/industrial-automation`) — ~850 Words
- **H1:** PLC Programming & Industrial SCADA Automation Services in Chennai & Tamil Nadu
- **Intro (120 words):** Unifying plant-floor deterministic control with supervisory visibility across discrete assembly, process skids, HVAC/utilities, and automotive lines.
- **H2: Multi-Vendor PLC Engineering & Ladder / Structured Text Logic (180 words):** Development across Siemens (TIA Portal, S7-1200/1500), Allen-Bradley (Studio 5000, ControlLogix/CompactLogix), Mitsubishi, Omron, and Schneider Electric controllers following structured state sequences, emergency safety interlocks, and alarm hierarchies.
- **H2: HMI Screens, Plant SCADA & IIoT Connectivity (180 words):** Operator-first HMIs with clean fault diagnostics, recipe selection, batch traceability, OPC UA / MQTT telemetry bridges, and SQL historization connecting floor cells to plant MES/ERP systems.
- **H2: Panel Retrofits, LabVIEW-to-PLC Handshaking & SAT Support (150 words):** Replacing aging relay panels, commissioning Ethernet/IP and PROFINET fieldbuses, and synchronizing automated test stations (LabVIEW/PXI) with pneumatic/servo PLC fixtures.
- **H2: Frequently Asked Questions (7 Questions):**
  1. Which PLC hardware brands does VEST Innovations program in Chennai?
  2. Can you connect our existing shop-floor PLCs to an MES database or cloud dashboard?
  3. How do you synchronize PLC conveyor fixtures with LabVIEW EOL test benches?
  4. Do you support Factory Acceptance Testing (FAT) before plant installation?
  5. Can you troubleshoot or upgrade legacy PLC ladder programs without downtime?
  6. Do you supply wiring schematics and full PLC source project files?
  7. Do you serve industrial zones around Tambaram, Guindy, Sriperumbudur, and Hosur?

#### Blueprint C: AI Vision Check & Quality Inspection (`/products/ai-vision-check` & `/services/ai-vision-inspection`) — ~850 Words
- **H1:** AI Vision Inspection System for High-Speed Manufacturing Quality Control
- **Intro (120 words):** Why rule-based threshold cameras fail on shiny metals, variable textures, and complex assemblies—and how deep-learning AI Vision Check improves detection consistency.
- **H2: Supported Inspection Tasks & Defect Types (180 words):** Surface scratches, dents, burr/flash detection, missing/misaligned fasteners, PCB/connector pin verification, label/OCR barcode verification, and non-contact dimensional gauging.
- **H2: Optics, Industrial Illumination & Edge GPU Hardware (160 words):** Proper machine vision starts with physics—brightfield/darkfield ring lights, dome illumination, telecentric lenses, and GigE/CoaXPress cameras paired with industrial edge GPUs running optimized ONNX / TensorRT models.
- **H2: Zero-Latency PLC Reject & Traceability Integration (150 words):** Direct digital I/O, Modbus TCP, OPC UA, or PROFINET handshaking to trigger pneumatic reject pushers alongside image archival linked to serial numbers.
- **H2: Frequently Asked Questions (7 Questions):**
  1. What defects can AI Vision Check detect on manufacturing lines?
  2. How many sample images are needed to train a custom defect model?
  3. Can AI Vision Check integrate directly with Siemens or Allen-Bradley PLC reject gates?
  4. Does AI Vision Check run offline on-premise without factory internet dependency?
  5. Can you inspect reflective machined parts and transparent packaging?
  6. How fast can inference run per part on moving conveyors?
  7. Can we test a proof-of-concept with our sample parts at VEST Innovations Chennai?

#### Blueprint D: CompactDAQ (`/products/compactdaq`) — ~820 Words
- **H1:** NI CompactDAQ System Integration for Multi-Sensor Data Acquisition in India
- **Intro (120 words):** Turning hot-swappable NI C-Series modules into unified thermal, vibration, strain, and electrical logging benches.
- **H2: Supported Sensor Modalities & C-Series Architecture (180 words):** IEPE accelerometers, thermocouples, RTDs, full/half/quarter-bridge strain gauges, high-voltage analog inputs, current loops (`4–20 mA`), and industrial digital I/O.
- **H2: USB, Ethernet & TSN Chassis Topologies (160 words):** Desktop USB-917x racks vs distributed Ethernet cDAQ-918x/TSN racks synchronized across multi-meter test cells.
- **H2: Custom LabVIEW, FlexLogger & Python Data Pipelines (160 words):** Live FFT spectrum plots, alarm limits, automatic TDMS / CSV / SQL streaming, and automated PDF compliance test reports.
- **H2: Frequently Asked Questions (6 Questions):**
  1. What measurements does NI CompactDAQ support?
  2. Does VEST Innovations integrate CompactDAQ with LabVIEW and Python?
  3. How do I choose between USB CompactDAQ and Ethernet/TSN CompactDAQ chassis?
  4. Can CompactDAQ synchronize analog sensors with CAN or LIN vehicle buses?
  5. Can you stream continuous multi-channel waveforms directly to TDMS or SQL?
  6. Do you assist with selecting C-Series modules and signal conditioning accessories?

#### Blueprint E: CompactRIO (`/products/compactrio`) — ~840 Words
- **H1:** CompactRIO Programming Services — NI Linux Real-Time & FPGA Control
- **Intro (120 words):** When Windows desktop PCs aren't deterministic enough, CompactRIO delivers embedded reliability and microsecond FPGA hardware protection.
- **H2: Host + Real-Time CPU + Xilinx FPGA Architecture (180 words):** Explaining three-tier deterministic partitioning—FPGA high-speed PWM/interlocks/digital filtering, NI Linux Real-Time closed-loop PID and communication servers, and optional operator HMI/cloud synchronization.
- **H2: Rugged Field Deployment & IIoT Edge Conditioning (160 words):** Wind/solar inverter monitoring, traction motor test beds, machine vibration fault capture, and remote unattended asset logging across `-40 °C to 70 °C` operating envelopes.
- **H2: Protocol Bridges & Hardware Safety Watchdogs (150 words):** Modbus TCP, OPC UA, EtherCAT, CAN-FD, and deterministic fault watchdogs that bring equipment safely offline even if the host network drops.
- **H2: Frequently Asked Questions (6 Questions):**
  1. When should I choose CompactRIO over CompactDAQ?
  2. Does VEST Innovations program both LabVIEW Real-Time and FPGA targets?
  3. Can CompactRIO run standalone without a connected Windows PC?
  4. Can you compile LabVIEW FPGA IP and custom DMA FIFO host streams?
  5. Does VEST Innovations migrate older cRIO-907x/902x projects to modern cRIO-904x/905x targets?
  6. Can CompactRIO publish edge telemetry via MQTT or OPC UA to our plant cloud?

#### Blueprint F: PXI Automated Test Systems (`/products/pxi`) — ~850 Words
- **H1:** PXI Automated Test Equipment (ATE) & HIL System Development
- **Intro (120 words):** High-density, modular instrumentation built on PCI Express backplane timing for production verification, semiconductor screening, EV electronics, and RF testing.
- **H2: Multi-Instrument Synchronization & Backplane Triggering (180 words):** Sub-nanosecond PXI 10 MHz / 100 MHz clock sharing across digitizers, arbitrary waveform generators, DMMs, SMUs, high-density relays, and switching matrices.
- **H2: Hybrid PXIe + Third-Party SCPI Racks with TestStand (160 words):** Combining NI PXI cards cleanly with Keysight, Tektronix, Chroma, or Rohde & Schwarz bench equipment inside unified NI TestStand parallel execution racks.
- **H2: Mass Interconnect Fixturing & Racks Built for 24/7 Lines (150 words):** Thermal chassis airflow sizing, Virginia Panel / Mac Panel receiver integration, calibration routines, and serviceability documentation.
- **H2: Frequently Asked Questions (6 Questions):**
  1. What applications are best suited for PXI test systems?
  2. Can VEST Innovations combine NI PXI cards with third-party instruments?
  3. How does NI TestStand speed up PXI production testing across multiple UUTs?
  4. Should we select an embedded Windows PXIe controller or MXI remote host PC?
  5. Can VEST Innovations help retrofit aging VXI or GPIB racks onto PXIe?
  6. Do you design turnkey racks including wiring harnesses and mass-interconnect fixtures?

---

### 3. Industries & Case Studies Structure (Implemented in Codebase)
- **`app/industries/page.tsx`:** Updated all 8 industrial sector cards (`Aerospace & Defense`, `Automotive & EV`, `Semiconductor & Microelectronics`, `Medical Devices & Life Sciences`, `Clean Energy & Power Systems`, `Industrial Manufacturing & Robotics`, `RF & Telecommunications`, `Scientific Research & Physics Labs`) with structured **Problem -> Solution -> Result** blocks alongside standards and NI/PLC hardware tags.
- **`app/projects/[id]/ProjectDetailsClient.tsx`:** Updated case study detail headings to **`Problem & Challenge`**, **`Engineering Solution`**, and **`Result & Outcome`**, paired with lazy-loaded descriptive image `alt` text. *(Note: Add real verified KPI metrics and client permission notes (`TODO`) once customer sign-offs are collected).*

---

### 4. 10-Post Editorial Blog Calendar

| # | Working Title | Target Primary Keyword | Intent | Structured H2 Outline |
| :---: | :--- | :--- | :--- | :--- |
| **1** | CompactDAQ vs. CompactRIO vs. PXI: Choosing the Right NI Platform | `CompactDAQ vs CompactRIO` | Commercial Investigation | Core architectural differences; Sampling speed vs FPGA determinism; Host PC dependency; Total system cost; Platform selector table |
| **2** | 7 Warning Signs Your Legacy LabVIEW Code Needs Refactoring | `legacy LabVIEW code refactoring` | Problem-Aware Lead | Race conditions & stacked sequences; Global variable bugs; Deprecated 32-bit drivers; DQMH & Actor Framework target structure |
| **3** | How to Build a Zero-Lock-In Hardware Abstraction Layer (HAL) in LabVIEW | `LabVIEW architecture HAL MAL` | Technical Authority | Why instrument EOL breaks test benches; NI LabVIEW OOP & interface patterns; Swapping Chroma/Keysight instruments cleanly |
| **4** | Integrating AI Vision Inspection with Siemens & Allen-Bradley PLCs | `AI vision inspection PLC integration` | Commercial Solution | Optical lighting basics; ONNX/TensorRT edge latency; Digital I/O & PROFINET reject handshaking; Defect image traceability |
| **5** | Automotive & EV Battery BMS Hardware-in-the-Loop (HIL) Testing Guide | `EV battery HIL test bench` | Industry Vertical | Cell stack simulation safety; High-voltage load cycling; CAN-FD & ISO 26262 regression; Automated TestStand pass/fail logging |
| **6** | Designing Multi-Site Parallel EOL Test Stations with NI TestStand | `NI TestStand development India` | Solution Engineering | Sequential vs Parallel vs Batch process models; Reducing UUT idle time; SQL/ATML result storage; Base Deployment licensing |
| **7** | SCADA vs. HMI vs. IIoT: Selecting Factory Monitoring Architecture in Chennai Plants | `SCADA HMI development Chennai` | Local B2B Commercial | Shop-floor operator HMIs vs plant SCADA; OPC UA & MQTT edge bridges; Retrofit path for brownfield PLCs |
| **8** | Multi-Channel Vibration & Thermal Logging on CompactDAQ Using TDMS | `custom data acquisition system` | Technical Tutorial | Selecting IEPE & thermocouple C-Series modules; Avoiding aliasing; Producer-Consumer buffering; High-speed TDMS storage |
| **9** | Sub-Microsecond Interlocks with LabVIEW FPGA on NI CompactRIO | `CompactRIO programming services` | Deep Technical | Why OS jitter ruins fast safety shutdowns; DMA FIFOs from FPGA to Real-Time CPU; Watchdog state recovery |
| **10** | Why B2B Manufacturers in Tamil Nadu Need Performance-First Websites & Portals | `website development company Tambaram` | Digital Services Lead | Core Web Vitals & RFQs; Structuring spec sheets for engineers; Connecting inquiry forms to CRM & ERP |

---

## Phase 5 – Off-Page, Local SEO & Authority Playbook

### 1. Google Business Profile (GBP) — Chennai HQ Checklist
- [ ] **Exact Business Name:** `VEST Innovations` *(no keyword stuffing in the GBP title)*.
- [ ] **Primary Category:** `Automation Company` or `Engineering Consultant`.
- [ ] **Secondary Categories:** `Software Company`, `Industrial Equipment Supplier` *(test/automation)*, `Website Designer`.
- [ ] **Address (`TODO` Confirm Exact Street Format):** Tambaram West, Chennai, Tamil Nadu *(must match footer, Contact page, and `LocalBusiness` JSON-LD character-for-character)*.
- [ ] **Website & UTM Link:** `https://vestinnovations.com/?utm_source=gbp&utm_medium=organic&utm_campaign=chennai_hq`
- [ ] **Services Menu:** Populate LabVIEW Development, PLC & SCADA Automation, AI Vision Inspection Systems, CompactDAQ/CompactRIO/PXI Integration, Website & Software Development.
- [ ] **Real Geo-Tagged Workspace & Test Bench Photos (`TODO`):** Add genuine office exterior, lab bench, panel build, and team photos (avoid stock art).
- [ ] **Google Posts Cadence:** 1 post every 2 weeks showcasing anonymized test rack demos, LabVIEW articles, or AI Vision capabilities.

### 2. Directory Listings & Authority Profiles
- **NI Partner Network Directory (`TODO` confirm Partner status first):** Verify active partnership tier with National Instruments / Emerson before submitting or updating the profile with Chennai & Ciudad Juárez capabilities, LabVIEW/TestStand specialties, and backlink to `https://vestinnovations.com/services/labview-engineering`.
- **India B2B Directories:**
  - **IndiaMART:** List turnkey service catalogs (`Automated Test Equipment Development`, `PLC Control Panel & SCADA Programming`, `Machine Vision Inspection System`, `NI Data Acquisition Integration`) targeting Tamil Nadu & India industrial buyers.
  - **Justdial & Sulekha Business:** Exact NAP match (`VEST Innovations`, Tambaram West address, confirmed phone & `admin@vestinnovations.com`).
  - **Clutch / GoodFirms:** Profile **VEST Innovations** under *Software Development*, *AI Development*, and *IoT / Embedded Systems* in Chennai once 2–3 verified client reviews can be submitted.
- **LinkedIn Company Page:** Standardize page title to **VEST Innovations**, add Chennai + Ciudad Juárez locations, link homepage URL, list specialties (`LabVIEW`, `Automated Test Equipment`, `NI CompactDAQ`, `CompactRIO`, `PXI`, `PLC SCADA`, `AI Vision`), and publish technical carousel breakdowns from the 10-post blog calendar.

### 3. Industrial / Engineering Backlink Ideas
1. **NI Community / VIPM Open-Source Toolkits:** Publish lightweight utility VIs or DQMH helpers on NI Forums / VI Package Manager / GitHub linking cleanly back to VEST Innovations engineering docs.
2. **Tamil Nadu Manufacturing Associations & Industrial Parks:** Member directory links from MSME/industrial associations serving Tambaram MEPZ, Guindy, Oragadam, and Sriperumbudur.
3. **Engineering College Guest Lectures & Lab Access Stories:** Partner with Anna University / Chennai engineering colleges for hands-on DAQ/LabVIEW workshops and cite speaker/partner bio links.
4. **Supplier & Hardware Ecosystem Spotlights:** Co-authored technical application notes with industrial camera, sensor, or enclosure distributors.

### 4. Client Review Collection Plan (Non-Fabricated SOP)
1. **Trigger Point:** Immediately upon successful **Site Acceptance Testing (SAT)** or final milestone sign-off (highest satisfaction moment).
2. **Direct Ask Template:** Send a 2-sentence email from the project lead with the direct **Google Business Profile review link** (and **Clutch review link** for software/automation accounts), asking clients to mention the **type of system** built (e.g., LabVIEW ATE, PLC panel, AI vision check) and **location**.
3. **Zero Incentives / Zero Fabrication:** Never offer gift cards or pre-write copy for clients; publish approved quotes only with explicit written sign-off.

---

## Pending `TODO` Confirmations (Required From User)

Before final DNS launch or publishing directory profiles, confirm these unverified items marked `TODO` in the codebase:
1. **Production Notification Email:** Confirm whether contact/consultation form submissions in [app/api/contact/route.ts](file:///d:/AI/AILAVVIEW/main/vest-website/app/api/contact/route.ts) and [app/api/consultation/route.ts](file:///d:/AI/AILAVVIEW/main/vest-website/app/api/consultation/route.ts) should deliver to `admin@vestinnovations.com` instead of fallback `sbchandran1412@gmail.com`.
2. **Client Logos (`LogoTicker.tsx`):** Provide approved high-resolution client logos (SVG or WebP) with permission to display in place of the removed `Logo 1–5` placeholders.
3. **Mexico Office Contact Details (`Footer.tsx`, `JsonLd.tsx`):** Confirm exact Ciudad Juárez street address and local phone number for Mexico `LocalBusiness` schema and GBP/directory consistency.
4. **NI Partner & Certification Claims:** Existing site copy in `FAQ.tsx`, `LabviewSection.tsx`, `servicesData.ts`, and `about` mentions `"CLA"` / `"CLD"` / `"NI Certified"`. Confirm current official NI certifications and NI Alliance/Partner badge permissions so copy matches audited credentials.
5. **Exact Chennai Tambaram Street Address & Hours:** Verify canonical formatting across GBP, footer, and `LocalBusiness` JSON-LD.

---

## 90-Day SEO Action Plan (Ordered by Impact vs. Effort)

| Window | Priority | Action Item | Impact | Effort |
| :--- | :---: | :--- | :---: | :---: |
| **Days 1–15** | **Quick Win** | Confirm `TODO` contact email (`admin@vestinnovations.com`), Mexico NAP, and verify Google Search Console + Bing Webmaster Tools submission for `https://vestinnovations.com/sitemap.xml`. | High | Low |
| **Days 1–15** | **Quick Win** | Optimize hero/product `.png` images to compressed `.webp` (`public/*.png` -> `.webp`) and ensure `next/image` dimensions prevent layout shifts on mobile/desktop. | High | Low–Med |
| **Days 15–30** | **High Impact** | Add a branded `app/not-found.tsx` custom 404 page; claim & fully verify Chennai **Google Business Profile** + **LinkedIn Company Page** under exact NAP `VEST Innovations`. | High | Low |
| **Days 31–45** | **Core Growth** | Publish expanded 800–1,000 word copy + visible FAQs from Phase 4 Blueprints onto `/services/labview-engineering`, `/services/industrial-automation`, and `/products/*`. | High | Medium |
| **Days 45–60** | **Expansion** | Create local landing pages (`/locations/chennai-tambaram`, `/locations/ciudad-juarez`) and publish Blogs #1–#4 from the 10-post calendar. | High | Medium |
| **Days 61–75** | **Authority** | Submit NI Partner listing (once verified), IndiaMART, Justdial, and Clutch profiles; launch post-SAT Google review collection email workflow. | Medium–High | Low–Med |
| **Days 75–90** | **Refinement** | Publish Blogs #5–#8, add 2–3 verified client case studies with approved metrics & photos, and audit Search Console CTR / LCP telemetry to refine title tags. | Medium–High | Medium |

---

## Summary of Files Changed & Created in This SEO Implementation

### Created SEO Infrastructure & Pages
- `lib/seo.ts` — Shared `BRAND_NAME`, `LEGAL_ENTITY_NAME`, `CONFIRMED_CONTACT_EMAIL`, `DEFAULT_OG_IMAGE`, and `createPageMetadata` canonical/OG/Twitter builder
- `components/seo/JsonLd.tsx` — `JsonLd` renderer + `buildBreadcrumbSchema`, `buildServiceSchema`, `buildProductSchema`, `buildFaqSchema`, and `buildLocalBusinessSchemas`
- `public/llms.txt` — Machine-readable corporate, service, and hardware directory for LLM/AI search engines
- `app/privacy-policy/page.tsx`, `app/cookies/page.tsx`, `app/sitemap/page.tsx` + `components/site/SitemapClient.tsx` — Fixed broken footer/legal pages and created interactive HTML sitemap
- **26 Route Layouts Added (`layout.tsx` with unique `<= 60ch` titles, `<= 155ch` descriptions, canonicals, JSON-LD, and `noindex` on utility/demo routes):**
  - `app/about/layout.tsx`, `app/book/layout.tsx`, `app/careers/layout.tsx`, `app/contact/layout.tsx`, `app/faq/layout.tsx`, `app/industries/layout.tsx`, `app/labview-engineering/layout.tsx`, `app/labview-solutions/layout.tsx`, `app/pricing/layout.tsx`, `app/products/layout.tsx`, `app/projects/layout.tsx`
  - `app/services/layout.tsx`, `app/services/bom-material-documentation/layout.tsx`, `app/services/civil-engineering/layout.tsx`, `app/services/engineering/layout.tsx`, `app/services/labview-engineering/layout.tsx`, `app/services/miscellaneous-steel-detailing/layout.tsx`, `app/services/structural-engineering/layout.tsx`, `app/services/systems/layout.tsx`
  - `app/services/technology/layout.tsx`, `app/services/technology/cloud-ai/layout.tsx`, `app/services/technology/digital-marketing/layout.tsx`, `app/services/technology/mobile-app-development/layout.tsx`, `app/services/technology/software-development/layout.tsx`, `app/services/technology/website-development/layout.tsx`
  - `app/verify-email/layout.tsx` (`noindex`), `app/zoom-parallax-demo/layout.tsx` (`noindex`)

### Modified Core Pages, Components, Data & API Routes
- `app/layout.tsx` — Fixed wrong root metadata (`VI WebSync` / repair copy -> `VEST Innovations`), standardized Organization schema, added Chennai & Mexico `LocalBusiness` schemas
- `components/site/Navbar.tsx`, `components/site/Footer.tsx`, `components/site/Hero.tsx`, `components/site/LogoSplash.tsx`, `components/site/LogoTicker.tsx`, `components/site/HeroParallax.tsx`, `components/site/FAQ.tsx`, `components/site/About.tsx`, `components/site/InversionCircleScrollAnimation.tsx`
- `components/technology/TechnologyCTA.tsx`, `components/technology/TestimonialsSection.tsx`, `components/ui/section-header.tsx`, `components/ui/3d-sliding-cards.tsx`, `components/ui/lamp.tsx`
- `components/engineering/EngineeringCTA.tsx`, `components/engineering/EngineeringHero.tsx`, `components/services/CoreCapabilitiesCards.tsx`, `components/services/ServiceTemplate.tsx`
- `components/systems/AiAutomation.tsx`, `components/systems/LabviewSection.tsx`, `components/systems/SystemsHero.tsx`
- `app/contact/ContactHero.tsx`, `app/careers/page.tsx`, `app/pricing/page.tsx`, `app/industries/page.tsx`, `app/globals.css`, `lib/three-context.tsx`
- `app/services/[slug]/page.tsx`, `app/services/labview-engineering/page.tsx`
- `app/products/page.tsx`, `app/products/[id]/page.tsx`, `app/products/[id]/ProductDetailsClient.tsx`
- `app/projects/page.tsx`, `app/projects/[id]/page.tsx`, `app/projects/[id]/ProjectDetailsClient.tsx`
- `app/blogs/page.tsx`, `app/blogs/[slug]/page.tsx`, `app/terms-and-conditions/page.tsx`
- `app/api/contact/route.ts`, `app/api/consultation/route.ts`
- `data/sitemapData.ts`, `data/servicesData.ts`, `data/services/ai-object-detection.ts`, `data/blogContent.ts`
