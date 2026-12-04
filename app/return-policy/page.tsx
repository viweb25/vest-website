import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Return, Refund & Cancellation Policy',
  description:
    'Return, Refund, RMA, and Project Cancellation Policy for VEST Innovations Private Limited covering hardware platforms, SaaS subscriptions, and engineering services.',
  path: '/return-policy',
});

const SECTIONS = [
  { id: 'overview', title: '1. Scope & Applicability' },
  { id: 'hardware-returns', title: '2. Hardware Returns & RMA' },
  { id: 'non-returnable', title: '3. Non-Returnable Hardware' },
  { id: 'software-saas', title: '4. Software & SaaS Subscriptions' },
  { id: 'engineering-services', title: '5. Engineering & Custom Projects' },
  { id: 'how-to-request', title: '6. How to Request a Return / Refund' },
  { id: 'inspection-timelines', title: '7. Inspection & Refund Timelines' },
  { id: 'warranty-support', title: '8. Warranty Replacements & Support' },
  { id: 'contact', title: '9. Billing & Return Desk Contact' },
];

export default function ReturnPolicyPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Return & Refund Policy', path: '/return-policy' },
  ]);

  return (
    <div className="bg-slate-50/60 min-h-screen flex flex-col font-sans selection:bg-[#E7651A] selection:text-white">
      <JsonLd data={breadcrumb} />
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200/80">
        <Navbar />
      </header>

      <main className="flex-1 pt-32 pb-24 md:pt-36 md:pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header Banner */}
          <div className="mb-14 pt-4 md:pt-8 text-zinc-950">
            <div className="max-w-3xl">
              <p className="text-sm font-bold text-[#E7651A] uppercase tracking-widest mb-3">
                Commercial &amp; RMA Governance
              </p>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight uppercase leading-none text-[#0B2340]">
                Return &amp; Refund Policy
              </h1>
              <p className="mt-4 text-sm font-medium text-zinc-500">
                Effective Date: December 4, 2026 &bull; Entity: VEST Innovations Private Limited
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Quick Navigation - Sticky Sidebar */}
            <aside className="hidden lg:block lg:col-span-4 sticky top-28 bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm max-h-[calc(100vh-8rem)] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">
                On this page
              </p>
              <nav className="space-y-1 text-sm">
                {SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block py-1.5 px-3 rounded-lg text-zinc-600 hover:text-[#E7651A] hover:bg-orange-50/60 font-medium transition"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
            </aside>

            {/* Document Body */}
            <article className="lg:col-span-8 bg-white border border-zinc-200/80 rounded-3xl p-8 md:p-12 shadow-sm space-y-12">
              {/* Intro */}
              <div className="border-b border-zinc-100 pb-8 space-y-4 text-zinc-700 leading-relaxed text-base md:text-lg">
                <p>
                  This Return, Refund &amp; Cancellation Policy outlines how <strong className="text-zinc-950 font-bold">VEST Innovations Private Limited</strong> (&quot;VEST Innovation&quot;, &quot;we&quot;, &quot;us&quot;) handles hardware returns, Return Merchandise Authorizations (RMAs), software subscription cancellations, and custom engineering project settlements.
                </p>
                <p className="text-sm text-zinc-600 bg-amber-50/70 border border-amber-200/60 rounded-xl p-4">
                  Where an executed Purchase Order (PO), Statement of Work (SOW), or written Master Services Agreement contains specific return or cancellation terms, those project-specific contractual clauses take precedence.
                </p>
              </div>

              {/* 1. Scope */}
              <section id="overview" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">1. Scope &amp; Applicability</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Because VEST Innovation delivers three distinct categories of solutions, return and refund eligibility depends on the product or service type purchased:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200/70">
                    <div className="font-bold text-[#0B2340] mb-1">Industrial Hardware</div>
                    <p className="text-zinc-600 text-xs leading-relaxed">
                      Standard DAQ/PXI/cRIO modules, proprietary controllers (Puro Firing Box), and sealed instrumentation.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200/70">
                    <div className="font-bold text-[#0B2340] mb-1">SaaS &amp; Software Apps</div>
                    <p className="text-zinc-600 text-xs leading-relaxed">
                      LPGConnect (Android &amp; Windows), RepairSync, VEST ERP, n8n workflows, and licensed software suites.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200/70">
                    <div className="font-bold text-[#0B2340] mb-1">Custom Engineering</div>
                    <p className="text-zinc-600 text-xs leading-relaxed">
                      LabVIEW architecture, turnkey ATE test benches, PLC/SCADA commissioning, AI vision, and CAD detailing.
                    </p>
                  </div>
                </div>
              </section>

              {/* 2. Hardware Returns */}
              <section id="hardware-returns" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">2. Hardware Returns, Dead-on-Arrival (DOA) &amp; RMA</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Standard, non-custom hardware products supplied by VEST Innovation are eligible for return or replacement under the following conditions:
                </p>
                <ul className="space-y-2.5 text-zinc-600 text-sm md:text-base list-disc list-inside marker:text-[#E7651A]">
                  <li>
                    <strong className="text-zinc-900">Transit Damage or Wrong Shipment:</strong> Must be reported within <strong className="text-zinc-900">48 hours</strong> of physical delivery with unboxing photos, carrier waybill, and serial numbers.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Dead-on-Arrival (DOA) / Hardware Defect:</strong> Manufacturing defects discovered upon initial power-on must be reported within <strong className="text-zinc-900">7 calendar days</strong> of delivery for free replacement or repair under RMA inspection.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Unopened Standard Inventory Return:</strong> Unopened, factory-sealed standard hardware units may be accepted back within <strong className="text-zinc-900">7 calendar days</strong> of delivery subject to prior written RMA approval and a standard restocking/verification fee (typically 10%–15% for OEM-sourced items).
                  </li>
                  <li>
                    <strong className="text-zinc-900">Original Packaging Required:</strong> Returned hardware must include intact anti-static shielding, original serial labels, manuals, calibration certificates, and all shipped accessories.
                  </li>
                </ul>
              </section>

              {/* 3. Non-Returnable Hardware */}
              <section id="non-returnable" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">3. Non-Returnable &amp; Non-Refundable Hardware Items</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Due to custom engineering fabrication and calibration standards, the following items cannot be returned unless proven defective on arrival:
                </p>
                <ul className="space-y-2 text-zinc-600 text-sm md:text-base list-disc list-inside marker:text-[#E7651A]">
                  <li>Custom-built Automated Test Equipment (ATE) racks, HIL benches, control cabinets, and bespoke wiring harnesses.</li>
                  <li>Cut-to-length cables, opened consumables, custom machined test fixtures, and one-off PCB assemblies.</li>
                  <li>Equipment exhibiting physical impact damage, liquid ingress, over-voltage burnouts, broken warranty seals, or unauthorized firmware modification.</li>
                  <li>Special-order third-party OEM hardware procured explicitly against a non-cancellable client Purchase Order.</li>
                </ul>
              </section>

              {/* 4. Software & SaaS */}
              <section id="software-saas" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">4. Software Licenses &amp; SaaS Subscriptions</h2>
                <p className="text-zinc-700 leading-relaxed">
                  For proprietary VEST digital products (<strong className="text-zinc-900">LPGConnect</strong>, <strong className="text-zinc-900">RepairSync</strong>, <strong className="text-zinc-900">VEST ERP</strong>) and third-party software licenses:
                </p>
                <ul className="space-y-2.5 text-zinc-600 text-sm md:text-base list-disc list-inside marker:text-[#E7651A]">
                  <li>
                    <strong className="text-zinc-900">Demo &amp; Trial Evaluation:</strong> We strongly encourage prospective subscribers to complete a live walkthrough or trial evaluation before activating paid plans.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Subscription Cancellation:</strong> Monthly or annual SaaS subscriptions may be cancelled any time prior to the next billing renewal date to prevent subsequent renewal charges. No partial pro-rata refunds are issued for unused days within an already active billing period unless agreed in writing.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Critical Technical Failure Guarantee:</strong> If a newly purchased VEST SaaS or Windows/Android application fails to operate on supported hardware due to a verified software defect that our engineering team cannot resolve within <strong className="text-zinc-900">7 business days</strong> of ticket logging, a full refund of the initial license/subscription fee will be issued.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Third-Party OEM Licenses:</strong> Activated National Instruments (LabVIEW / TestStand), cloud compute credits, and third-party API licenses are non-refundable once the activation key or seat has been issued.
                  </li>
                </ul>
              </section>

              {/* 5. Engineering Services */}
              <section id="engineering-services" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">5. Engineering, LabVIEW &amp; Custom Development Milestones</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Custom engineering projects—including LabVIEW application refactoring, PLC programming, AI inspection pipelines, website/mobile development, and structural detailing—are billed on mutually signed milestones:
                </p>
                <ul className="space-y-2 text-zinc-600 text-sm md:text-base list-disc list-inside marker:text-[#E7651A]">
                  <li>
                    <strong className="text-zinc-900">Before Work Commences:</strong> If a project is cancelled in writing prior to engineering kickoff and hardware procurement, advance mobilization deposits may be refunded after deducting any documented discovery/consultation hours already delivered.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Mid-Project Cancellation:</strong> Payments for completed and approved milestones, delivered source code/drawings, and procured hardware components are non-refundable. Any unutilized advance balance beyond work performed to the cancellation notice date will be reconciled and refunded fairly.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Acceptance Window:</strong> As defined in our{' '}
                    <Link href="/terms-and-conditions#acceptance" className="text-[#E7651A] font-semibold hover:underline">
                      Terms &amp; Conditions
                    </Link>
                    , deliverables passing agreed Factory Acceptance Testing (FAT) or Site Acceptance Testing (SAT) criteria are deemed accepted and non-refundable.
                  </li>
                </ul>
              </section>

              {/* 6. How to Request */}
              <section id="how-to-request" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">6. How to Request a Return, Cancellation or Refund</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Do not ship hardware back without an approved RMA number. To initiate a return, subscription cancellation, or billing adjustment:
                </p>
                <ol className="space-y-2.5 text-zinc-600 text-sm md:text-base list-decimal list-inside marker:font-bold marker:text-[#0B2340]">
                  <li>
                    Email{' '}
                    <a href="mailto:info@vestinnovations.com" className="text-[#E7651A] font-semibold hover:underline">
                      info@vestinnovations.com
                    </a>{' '}
                    with the subject line <span className="font-mono text-xs bg-zinc-100 px-2 py-0.5 rounded">Return / Refund Request — [Invoice or Order ID]</span>.
                  </li>
                  <li>Include your company name, GST/invoice number, product serial number or SaaS workspace email, and a clear description (plus photos/screenshots for defects).</li>
                  <li>Our support &amp; QA team will verify eligibility and issue an RMA shipping label or billing cancellation confirmation within 2 business days.</li>
                </ol>
              </section>

              {/* 7. Inspection & Refund Timelines */}
              <section id="inspection-timelines" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">7. Inspection &amp; Refund Processing Timelines</h2>
                <div className="divide-y divide-zinc-200 border-y border-zinc-200 text-sm">
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="font-bold text-[#0B2340]">Hardware RMA Inspection</span>
                    <span className="text-zinc-700">Completed within 5–7 business days after receipt at our Chennai facility</span>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="font-bold text-[#0B2340]">Approved Refund Initiation</span>
                    <span className="text-zinc-700">Processed within 7–14 business days from approval</span>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="font-bold text-[#0B2340]">Refund Settlement Method</span>
                    <span className="text-zinc-700">Credited strictly to the original payment method, UPI, or NEFT/RTGS bank account</span>
                  </div>
                </div>
              </section>

              {/* 8. Warranty & Support */}
              <section id="warranty-support" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">8. Warranty Replacements &amp; SLA Support</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Issues arising after the initial return window are covered under the applicable OEM hardware warranty or your VEST project Service Level Agreement (SLA), where defective components are repaired, calibrated, or swapped per contract terms rather than refunded in cash.
                </p>
              </section>

              {/* 9. Contact */}
              <section id="contact" className="scroll-mt-28">
                <div className="rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-50 to-white p-8">
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">9. Billing, RMA &amp; Return Desk</h3>
                  <p className="text-zinc-600 mb-6 leading-relaxed">
                    Need help with an order return, hardware RMA, or software billing adjustment? Reach our commercial support team directly:
                  </p>

                  <div className="space-y-1.5 text-sm text-zinc-700">
                    <p className="font-bold text-zinc-900">VEST Innovations Private Limited</p>
                    <p>Anthanathan Nagar, Mannivakkam, Chennai, Tamil Nadu 600048, India</p>
                    <p>
                      Email:{' '}
                      <a href="mailto:info@vestinnovations.com" className="text-[#E7651A] font-semibold hover:underline">
                        info@vestinnovations.com
                      </a>
                    </p>
                    <p>
                      Phone:{' '}
                      <a href="tel:+918886711810" className="text-[#0B2340] font-semibold hover:underline">
                        +91-88867-11810
                      </a>
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-zinc-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-zinc-400 font-medium">
                    <span>Engineering precision. Industrial intelligence. Digital innovation.</span>
                    <span>&copy; 2026 VEST Innovation. All Rights Reserved.</span>
                  </div>
                </div>
              </section>
            </article>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
