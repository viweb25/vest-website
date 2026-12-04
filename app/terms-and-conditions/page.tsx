import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Terms & Conditions',
  description:
    'Comprehensive Terms and Conditions governing VEST Innovations Private Limited website usage, quotations, software/SaaS subscriptions, engineering services, and intellectual property.',
  path: '/terms-and-conditions',
});

const SECTIONS = [
  { id: 'about', title: '1. About VEST Innovations' },
  { id: 'website-use', title: '2. Website Use & Restrictions' },
  { id: 'information', title: '3. Website Information' },
  { id: 'enquiries', title: '4. Enquiries & Quotations' },
  { id: 'services', title: '5. Engineering & Technical Services' },
  { id: 'saas-products', title: '6. Software & SaaS Applications' },
  { id: 'third-party', title: '7. Third-Party Hardware & APIs' },
  { id: 'ip', title: '8. Intellectual Property' },
  { id: 'confidentiality', title: '9. Confidentiality & NDA' },
  { id: 'client-resp', title: '10. Client Responsibilities' },
  { id: 'payments', title: '11. Payments & Commercial Terms' },
  { id: 'returns', title: '12. Returns, Refunds & Cancellations' },
  { id: 'delivery', title: '13. Delivery & Timelines' },
  { id: 'acceptance', title: '14. Testing, FAT/SAT & Acceptance' },
  { id: 'warranties', title: '15. Warranties & SLA Support' },
  { id: 'liability', title: '16. Limitation of Liability' },
  { id: 'force-majeure', title: '17. Force Majeure' },
  { id: 'third-party-links', title: '18. Links to Other Sites' },
  { id: 'privacy', title: '19. Privacy & Cookies' },
  { id: 'changes', title: '20. Changes to These Terms' },
  { id: 'termination', title: '21. Suspension & Termination' },
  { id: 'governing-law', title: '22. Governing Law & Jurisdiction' },
  { id: 'severability', title: '23. Severability & Entire Agreement' },
  { id: 'contact', title: '24. Contact Us' },
];

export default function TermsAndConditionsPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Terms & Conditions', path: '/terms-and-conditions' },
  ]);

  return (
    <div className="bg-slate-50/60 min-h-screen flex flex-col font-sans selection:bg-[#E7651A] selection:text-white">
      <JsonLd data={breadcrumb} />
      {/* Sticky Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200/80">
        <Navbar />
      </header>

      <main className="flex-1 pt-32 pb-24 md:pt-36 md:pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header Banner */}
          <div className="mb-14 pt-4 md:pt-8 text-zinc-950">
            <div className="max-w-3xl">
              <p className="text-sm font-bold text-[#E7651A] uppercase tracking-widest mb-3">
                Legal Documentation
              </p>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight uppercase leading-none text-[#0B2340]">
                Terms &amp; Conditions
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
              {/* Intro section */}
              <div className="border-b border-zinc-100 pb-8 space-y-4 text-zinc-700 leading-relaxed text-base md:text-lg">
                <p>
                  Welcome to <strong className="text-zinc-950 font-bold">VEST Innovations Private Limited</strong> (&quot;VEST Innovation&quot;, &quot;VEST&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). These Terms &amp; Conditions govern your access to and use of <strong className="text-zinc-950">vestinnovations.com</strong>, our consultation portals, software applications, hardware supply, and engineering services.
                </p>
                <p>
                  By accessing or using this website, submitting an enquiry, requesting a quotation, or subscribing to a software application, you confirm that you are legally authorized to bind yourself or the organization you represent and agree to these Terms &amp; Conditions.
                </p>
                <p className="text-sm text-zinc-600 bg-amber-50/70 border border-amber-200/60 rounded-xl p-4">
                  If you do not agree with any provision of these Terms, please discontinue use of the website immediately.
                </p>
              </div>

              {/* 1. About */}
              <section id="about" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">1. About VEST Innovations</h2>
                <p className="text-zinc-700 leading-relaxed">
                  VEST Innovations Private Limited delivers industrial automation, automated test equipment, measurement instrumentation, engineering documentation, enterprise software, and AI-enabled digital systems globally through offices in India, Mexico, Canada, and the United States.
                </p>
                <p className="text-zinc-700 font-medium">Core engineering and software capabilities include:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-zinc-600">
                  {[
                    'LabVIEW application architecture & DQMH/AF systems',
                    'CompactDAQ, CompactRIO FPGA & PXIe test stations',
                    'PLC, HMI & SCADA industrial line integration',
                    'AI computer vision inspection & predictive analytics',
                    'Civil, structural steel detailing & BOM packages',
                    'Enterprise ERP, RepairSync & LPGConnect software',
                    'Custom web, mobile & cloud API development',
                    'On-site commissioning (FAT/SAT) & SLA support',
                  ].map((cap, i) => (
                    <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-zinc-50 border border-zinc-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E7651A] shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-zinc-500 italic mt-3">
                  Exact technical scope, deliverables, schedules, hardware bills of materials, and commercial pricing for client engagements are governed separately by an executed Quotation, Purchase Order (PO), or Statement of Work (SOW).
                </p>
              </section>

              {/* 2. Website Use */}
              <section id="website-use" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">2. Website Use &amp; Restrictions</h2>
                <p className="text-zinc-700 leading-relaxed">
                  You may use this website strictly for lawful evaluation and business enquiries. You agree not to:
                </p>
                <ul className="space-y-2 text-zinc-600 text-sm md:text-base list-disc list-inside marker:text-[#E7651A]">
                  <li>Use the website or APIs for fraudulent, unlawful, or unauthorized purposes.</li>
                  <li>Probe, scan, bypass authentication, or attempt unauthorized access to servers, portals, or databases.</li>
                  <li>Upload malicious payloads, viruses, automated spam, or denial-of-service traffic.</li>
                  <li>Copy, mirror, scrape, or commercially redistribute website text, graphics, or product documentation without written permission.</li>
                  <li>Impersonate any company, employee, or representative when submitting booking or quote requests.</li>
                </ul>
              </section>

              {/* 3. Website Information */}
              <section id="information" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">3. Website Information</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Case studies, hardware diagrams, software previews, and specification tables published on vestinnovations.com are provided for general informational guidance. While we take reasonable care to keep technical descriptions accurate, specifications may evolve across product releases without prior notice and do not replace formal project engineering validation.
                </p>
              </section>

              {/* 4. Enquiries & Quotations */}
              <section id="enquiries" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">4. Project Enquiries and Quotations</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Submitting a contact form, requesting a quote, or scheduling an engineering consultation does not create a binding contract or obligate either party. Unless stated otherwise on the quote document, commercial proposals remain valid for <strong className="text-zinc-900">30 calendar days</strong> from issuance and take legal effect only upon written acceptance (signed SOW or formal Purchase Order) and applicable advance milestone payment.
                </p>
              </section>

              {/* 5. Engineering Services */}
              <section id="services" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">5. Engineering and Technical Services</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Solutions are engineered around the technical inputs, wiring diagrams, UUT specifications, and site conditions supplied by the client. Any post-kickoff changes in measurement requirements, instrument models, regulatory standards, or CAD criteria constitute a Scope Change and will be documented with updated cost and delivery estimates prior to execution.
                </p>
              </section>

              {/* 6. SaaS & Software Products */}
              <section id="saas-products" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">6. Software &amp; SaaS Applications</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Subscriptions or licenses to VEST software platforms—including <strong className="text-zinc-900">VEST ERP</strong>, <strong className="text-zinc-900">RepairSync</strong>, <strong className="text-zinc-900">LPGConnect</strong> (Android &amp; Windows), and workflow automation tools—grant a non-exclusive, non-transferable right for authorized organization staff to operate the software for internal business operations.
                </p>
                <p className="text-zinc-700 leading-relaxed">
                  Clients retain 100% ownership of all business records, customer ledgers, cylinder stock data, invoices, and operational telemetry entered into these applications. Reverse engineering, unauthorized credential sharing across separate legal entities, or reselling the software without an authorized partner agreement is prohibited.
                </p>
              </section>

              {/* 7. Third-Party Hardware & APIs */}
              <section id="third-party" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">7. Third-Party Hardware, Software &amp; APIs</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Systems delivered by VEST frequently integrate OEM hardware and platforms such as National Instruments (NI CompactDAQ, CompactRIO, PXIe, LabVIEW, TestStand), Siemens/Allen-Bradley PLCs, Keysight/Chroma instruments, cloud servers, or WhatsApp Business APIs. Licensing terms, firmware updates, OEM warranties, and external API uptime remain governed by the respective manufacturer or platform provider.
                </p>
              </section>

              {/* 8. IP */}
              <section id="ip" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">8. Intellectual Property</h2>
                <p className="text-zinc-700 leading-relaxed">
                  All trademarks, logos, editorial content, and proprietary SaaS codebases displayed on this website belong exclusively to VEST Innovations Private Limited or its licensors.
                </p>
                <p className="text-zinc-700 leading-relaxed">
                  For custom client software and LabVIEW engineering engagements, upon receipt of full final milestone payment, full ownership of custom project-specific source code, uncompiled LabVIEW VIs, schematics, and documentation transfers to the client as specified in the project SOW—while VEST retains rights to pre-existing generic libraries, reusable frameworks, and engineering know-how.
                </p>
              </section>

              {/* 9. Confidentiality */}
              <section id="confidentiality" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">9. Confidentiality &amp; Non-Disclosure</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Both parties agree to safeguard confidential technical drawings, commercial quotes, proprietary source code, test recipes, and pricing terms shared during discovery calls or contract performance using at least the same degree of care used to protect their own confidential information.
                </p>
              </section>

              {/* 10. Client Responsibilities */}
              <section id="client-resp" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">10. Client Responsibilities</h2>
                <ul className="space-y-2 text-zinc-600 text-sm md:text-base list-disc list-inside marker:text-[#E7651A]">
                  <li>Supplying accurate UUT schematics, electrical power specifications, mechanical tolerances, and sample test units on time.</li>
                  <li>Designating technical points of contact for prompt UAT feedback and milestone sign-offs.</li>
                  <li>Ensuring safe electrical/mechanical site readiness, network access, and statutory plant compliance during on-site SAT commissioning.</li>
                </ul>
              </section>

              {/* 11. Payments */}
              <section id="payments" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">11. Payments and Commercial Terms</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Project fees, milestone payment schedules, hardware procurement advances, applicable GST/withholding taxes, and travel/commissioning expenses are detailed in the governing quotation or SOW. Overdue invoices beyond agreed credit terms may attract statutory late-payment interest and temporary pause of development, shipping, or SaaS access until accounts are settled.
                </p>
              </section>

              {/* 12. Returns & Refunds */}
              <section id="returns" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">12. Returns, Refunds &amp; Cancellations</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Hardware RMA eligibility, Dead-on-Arrival (DOA) replacements, SaaS subscription cancellations, and project milestone cancellation settlements are governed by our dedicated{' '}
                  <Link href="/return-policy" className="text-[#E7651A] font-semibold underline decoration-2 underline-offset-4">
                    Return &amp; Refund Policy
                  </Link>
                  .
                </p>
              </section>

              {/* 13. Delivery */}
              <section id="delivery" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">13. Delivery and Timelines</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Delivery schedules represent best-faith engineering estimates dependent on timely client inputs, sign-offs, OEM component lead times, customs clearance, and site availability. VEST Innovations shall not be penalized for schedule shifts caused by late client approvals or global OEM hardware supply delays.
                </p>
              </section>

              {/* 14. Acceptance */}
              <section id="acceptance" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">14. Testing, Commissioning and Acceptance</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Delivered systems undergo Factory Acceptance Testing (FAT) and/or Site Acceptance Testing (SAT) against agreed acceptance criteria. Deliverables are deemed formally accepted upon written sign-off, placement into live production use, or expiration of the agreed review period (default 10 business days after delivery) without documented material non-conformities.
                </p>
              </section>

              {/* 15. Warranties */}
              <section id="warranties" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">15. Warranties and Support</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Custom engineering deliverables carry the specific defect-liability warranty and SLA support period stated in the executed contract (covering workmanship and code defects under normal documented operating conditions). Warranties do not cover damage from unauthorized third-party code edits, improper electrical wiring, power surges, or unapproved hardware modifications.
                </p>
              </section>

              {/* 16. Liability */}
              <section id="liability" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">16. Limitation of Liability</h2>
                <p className="text-zinc-700 leading-relaxed">
                  To the maximum extent permitted by applicable law, VEST Innovations Private Limited shall not be liable for indirect, incidental, consequential, or lost-profit damages arising out of website use, production downtime, or third-party infrastructure failures. Under any paid engagement, VEST&apos;s aggregate cumulative liability shall not exceed the total fees actually paid by the client for the specific deliverable giving rise to the claim during the preceding six (6) months.
                </p>
              </section>

              {/* 17. Force Majeure */}
              <section id="force-majeure" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">17. Force Majeure</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Neither party shall be liable for delays or failure to perform obligations resulting from events beyond reasonable control, including natural disasters, power or telecommunications blackouts, cyber incidents despite reasonable security controls, pandemics, strikes, government embargoes, or upstream semiconductor/hardware shortages.
                </p>
              </section>

              {/* 18. Third-Party Links */}
              <section id="third-party-links" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">18. Links to Third-Party Websites</h2>
                <p className="text-zinc-700 leading-relaxed">
                  External links to OEM documentation, partner apps, or video walkthroughs are provided solely for technical convenience. VEST does not control or assume liability for the content, availability, or privacy practices of external sites.
                </p>
              </section>

              {/* 19. Privacy */}
              <section id="privacy" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">19. Privacy &amp; Cookies</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Your collection, processing, and protection of personal data are governed by our{' '}
                  <Link href="/privacy-policy" className="text-[#E7651A] font-semibold underline decoration-2 underline-offset-4">
                    Privacy Policy
                  </Link>{' '}
                  and{' '}
                  <Link href="/cookies" className="text-[#E7651A] font-semibold underline decoration-2 underline-offset-4">
                    Cookie Policy
                  </Link>
                  .
                </p>
              </section>

              {/* 20. Changes */}
              <section id="changes" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">20. Changes to These Terms</h2>
                <p className="text-zinc-700 leading-relaxed">
                  VEST Innovations reserves the right to revise these Terms &amp; Conditions at any time. Updated terms take effect immediately upon publication on this page; continued website or service use constitutes acceptance of the revised terms.
                </p>
              </section>

              {/* 21. Termination */}
              <section id="termination" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">21. Suspension &amp; Termination</h2>
                <p className="text-zinc-700 leading-relaxed">
                  We may suspend or terminate access to this website or active portals without prior notice if fraudulent conduct, security abuse, non-payment beyond cure periods, or breach of intellectual property rights occurs.
                </p>
              </section>

              {/* 22. Governing Law */}
              <section id="governing-law" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">22. Governing Law and Jurisdiction</h2>
                <p className="text-zinc-700 leading-relaxed">
                  These Terms &amp; Conditions are governed exclusively by the laws of <strong className="text-zinc-900">India</strong>. Subject to good-faith executive dispute resolution, competent courts in <strong className="text-zinc-900">Chennai, Tamil Nadu</strong> shall have exclusive jurisdiction over disputes arising under these Terms.
                </p>
              </section>

              {/* 23. Severability & Entire Agreement */}
              <section id="severability" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">23. Severability &amp; Entire Agreement</h2>
                <p className="text-zinc-700 leading-relaxed">
                  If any provision of these Terms is held invalid or unenforceable by a court of competent jurisdiction, the remaining clauses continue in full force and effect. Together with our Privacy Policy and Return &amp; Refund Policy, these Terms represent the entire agreement governing general website usage, while signed SOWs or MSAs govern contracted project deliverables.
                </p>
              </section>

              {/* 24. Contact Card */}
              <section id="contact" className="scroll-mt-28">
                <div className="rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-50 to-white p-8">
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">24. Contact Us</h3>
                  <p className="text-zinc-600 mb-6 leading-relaxed">
                    If you have questions regarding these Terms &amp; Conditions, commercial agreements, or legal notices, please reach out to us:
                  </p>

                  <div className="space-y-1.5 text-sm text-zinc-700">
                    <p className="font-bold text-zinc-900">VEST Innovations Private Limited</p>
                    <p>Anthanathan Nagar, Mannivakkam, Chennai, Tamil Nadu 600048, India</p>
                    <p>
                      Email:{' '}
                      <a href="mailto:admin@vestinnovations.com" className="text-[#E7651A] font-semibold hover:underline">
                        admin@vestinnovations.com
                      </a>
                    </p>
                    <p>
                      Phone:{' '}
                      <a href="tel:+918886711810" className="text-[#0B2340] font-semibold hover:underline">
                        +91-88867-11810
                      </a>
                    </p>
                    <p>
                      Official Website:{' '}
                      <a href="https://vestinnovations.com" className="text-[#E7651A] font-semibold hover:underline">
                        vestinnovations.com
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
