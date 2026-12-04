import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy Policy',
  description:
    'Comprehensive Privacy Policy for VEST Innovations Private Limited covering website enquiries, consultation bookings, SaaS platforms, and data protection rights.',
  path: '/privacy-policy',
});

const SECTIONS = [
  { id: 'overview', title: '1. Scope & Overview' },
  { id: 'info-collected', title: '2. Information We Collect' },
  { id: 'how-we-use', title: '3. How We Use Information' },
  { id: 'legal-basis', title: '4. Legal Basis & Consent' },
  { id: 'software-saas', title: '5. Software, SaaS & Mobile Apps' },
  { id: 'communications', title: '6. WhatsApp & Email Updates' },
  { id: 'cookies', title: '7. Cookies & Local Storage' },
  { id: 'sharing', title: '8. Data Sharing & Transfers' },
  { id: 'project-files', title: '9. Project Files & Confidentiality' },
  { id: 'retention', title: '10. Data Retention' },
  { id: 'security', title: '11. Security Safeguards' },
  { id: 'your-rights', title: '12. Your Privacy Rights' },
  { id: 'children', title: "13. Children's Privacy" },
  { id: 'updates', title: '14. Changes to This Policy' },
  { id: 'contact', title: '15. Privacy & Grievance Contact' },
];

export default function PrivacyPolicyPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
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
                Governance &amp; Data Protection
              </p>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight uppercase leading-none text-[#0B2340]">
                Privacy Policy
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
                  <strong className="text-zinc-950 font-bold">VEST Innovations Private Limited</strong> (&quot;VEST Innovation&quot;, &quot;VEST&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) respects your privacy and is committed to protecting personal and business information entrusted to us through <strong className="text-zinc-950">vestinnovations.com</strong>, our consultation portals, and our enterprise software products.
                </p>
                <p className="text-sm text-zinc-600 bg-slate-50 border border-slate-200/80 rounded-xl p-4">
                  Please read this Privacy Policy alongside our{' '}
                  <Link href="/terms-and-conditions" className="text-[#E7651A] font-semibold hover:underline">
                    Terms &amp; Conditions
                  </Link>
                  ,{' '}
                  <Link href="/return-policy" className="text-[#E7651A] font-semibold hover:underline">
                    Return &amp; Refund Policy
                  </Link>
                  , and{' '}
                  <Link href="/cookies" className="text-[#E7651A] font-semibold hover:underline">
                    Cookie Policy
                  </Link>
                  .
                </p>
              </div>

              {/* 1. Scope & Overview */}
              <section id="overview" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">1. Scope &amp; Overview</h2>
                <p className="text-zinc-700 leading-relaxed">
                  This Policy applies to visitors browsing our website, organizations requesting quotes or engineering consultations, job applicants submitting resumes, and authorized business users operating VEST software platforms including VEST ERP, RepairSync, and LPGConnect.
                </p>
                <p className="text-zinc-700 leading-relaxed">
                  Where VEST processes operational data on behalf of an enterprise customer under a dedicated Master Services Agreement (MSA) or SaaS subscription, the customer acts as the Data Fiduciary / Controller and VEST acts strictly as a Data Processor following documented instructions.
                </p>
              </section>

              {/* 2. Information We Collect */}
              <section id="info-collected" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">2. Information We Collect</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Depending on how you interact with VEST Innovation, we may collect the following categories of information:
                </p>
                <ul className="space-y-2.5 text-zinc-600 text-sm md:text-base list-disc list-inside marker:text-[#E7651A]">
                  <li>
                    <strong className="text-zinc-900">Identity &amp; Business Contact Details:</strong> Full name, job title, company name, work email address, telephone or WhatsApp number, and office/plant address.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Technical &amp; Project Specifications:</strong> Drawings, BOM files, LabVIEW/PXI hardware requirements, test procedures, and consultation notes voluntarily shared via our booking or contact forms.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Account &amp; Authentication Data:</strong> Registered email, encrypted login credentials, verification tokens, and role assignments when creating an account on our portals.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Recruitment &amp; Career Data:</strong> Resumes, portfolio links, educational history, and interview notes submitted for open roles.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Technical Usage &amp; Diagnostic Logs:</strong> IP address, browser type, operating system, referring URLs, error traces, and security audit logs needed to maintain reliability and prevent abuse.
                  </li>
                </ul>
              </section>

              {/* 3. How We Use Information */}
              <section id="how-we-use" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">3. How We Use Information</h2>
                <p className="text-zinc-700 leading-relaxed">
                  We use collected information strictly for legitimate engineering, commercial, and operational purposes:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-zinc-700">
                  {[
                    'Responding to engineering, hardware, and software enquiries',
                    'Preparing architectural proposals, quotations, and SOWs',
                    'Scheduling discovery calls and technical product demos',
                    'Delivering, commissioning, and supporting client systems',
                    'Sending invoices, receipts, and SLA support notifications',
                    'Preventing unauthorized access, fraud, and system outages',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-zinc-50 border border-zinc-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E7651A] mt-2 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Legal Basis & Consent */}
              <section id="legal-basis" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">4. Legal Basis &amp; Consent</h2>
                <p className="text-zinc-700 leading-relaxed">
                  We process personal data in accordance with the Digital Personal Data Protection Act, 2023 (India) and applicable international standards based on: (a) your explicit consent when submitting forms or booking sessions; (b) performance of a contract or pre-contractual engineering proposal; (c) compliance with statutory tax, GST, and accounting regulations; and (d) legitimate business interests in securing our infrastructure.
                </p>
              </section>

              {/* 5. Software, SaaS & Mobile Apps */}
              <section id="software-saas" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">5. Software, SaaS &amp; Mobile Applications</h2>
                <p className="text-zinc-700 leading-relaxed">
                  When agencies or businesses deploy VEST software applications—such as <strong className="text-zinc-900">LPGConnect</strong> (Android &amp; Windows), <strong className="text-zinc-900">RepairSync</strong>, or <strong className="text-zinc-900">VEST ERP</strong>—customer invoices, inventory records, staff logs, and payment entries belong exclusively to the subscribing business.
                </p>
                <p className="text-zinc-700 leading-relaxed">
                  We do not mine, sell, or share subscriber customer lists, supplier pricing, or transaction ledgers with third-party advertisers or competing businesses.
                </p>
              </section>

              {/* 6. WhatsApp & Email */}
              <section id="communications" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">6. WhatsApp, Email &amp; Automated Notifications</h2>
                <p className="text-zinc-700 leading-relaxed">
                  If you opt in to receive consultation confirmations, PDF invoices, ticket status alerts, or balance statements via email or WhatsApp integrations, your contact details are transmitted solely to deliver those requested transactional notifications. You may opt out of non-essential promotional outreach at any time by replying or emailing{' '}
                  <a href="mailto:info@vestinnovations.com" className="text-[#E7651A] font-semibold hover:underline">
                    info@vestinnovations.com
                  </a>
                  .
                </p>
              </section>

              {/* 7. Cookies */}
              <section id="cookies" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">7. Cookies &amp; Local Storage</h2>
                <p className="text-zinc-700 leading-relaxed">
                  We use essential session cookies and browser storage to preserve sign-in authentication, form progress, and site preferences. For full details and browser opt-out controls, see our{' '}
                  <Link href="/cookies" className="text-[#E7651A] font-semibold underline decoration-2 underline-offset-4">
                    Cookie Policy
                  </Link>
                  .
                </p>
              </section>

              {/* 8. Sharing & International Transfers */}
              <section id="sharing" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">8. Data Sharing &amp; International Transfers</h2>
                <p className="text-zinc-700 leading-relaxed">
                  <strong className="text-zinc-950">We never sell personal data.</strong> Limited information may be shared only with:
                </p>
                <ul className="space-y-2 text-zinc-600 text-sm md:text-base list-disc list-inside marker:text-[#E7651A]">
                  <li>VEST Innovation engineering offices in India, Mexico, Canada, and the United States strictly to fulfill client projects or regional support.</li>
                  <li>Trusted infrastructure sub-processors (cloud hosting, email relay, database providers, and payment gateways) bound by confidentiality obligations.</li>
                  <li>Authorized regulatory or law enforcement bodies when compelled by valid legal process.</li>
                </ul>
              </section>

              {/* 9. Project Files & Confidentiality */}
              <section id="project-files" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">9. Project Files, CAD Drawings &amp; Confidentiality</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Proprietary schematics, NI test specifications, LabVIEW source repositories, structural CAD models, and business datasets shared with VEST are treated as confidential client materials and segregated inside access-controlled workspaces. Mutual Non-Disclosure Agreements (NDAs) are executed prior to deep technical audits upon request.
                </p>
              </section>

              {/* 10. Retention */}
              <section id="retention" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">10. Data Retention</h2>
                <p className="text-zinc-700 leading-relaxed">
                  We retain business contact and project records only for as long as needed to deliver contracted services, maintain active warranties/SLAs, comply with statutory accounting or tax retention periods (typically up to 8 years under Indian tax law for invoices), or resolve disputes. Unconverted enquiry data can be deleted earlier upon written request.
                </p>
              </section>

              {/* 11. Security */}
              <section id="security" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">11. Security Safeguards</h2>
                <p className="text-zinc-700 leading-relaxed">
                  We implement HTTPS/TLS encryption in transit, hashed authentication credentials, role-based access governance, environment secret isolation, and periodic backups. While no internet transmission can be guaranteed 100% immune from external threats, we continuously audit access controls to safeguard client records.
                </p>
              </section>

              {/* 12. Your Rights */}
              <section id="your-rights" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">12. Your Privacy Rights</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Subject to applicable data protection law, you have the right to:
                </p>
                <ul className="space-y-2 text-zinc-600 text-sm md:text-base list-disc list-inside marker:text-[#E7651A]">
                  <li>Request confirmation and a summary of personal data we hold about you.</li>
                  <li>Request correction or updating of inaccurate or incomplete business contact details.</li>
                  <li>Request erasure of personal information where retention is no longer legally required.</li>
                  <li>Withdraw previously granted consent for marketing or optional communications.</li>
                </ul>
              </section>

              {/* 13. Children */}
              <section id="children" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">13. Children&apos;s Privacy</h2>
                <p className="text-zinc-700 leading-relaxed">
                  Our engineering services, hardware platforms, and enterprise software applications are designed strictly for business, industrial, and adult professional users. We do not knowingly collect personal data from individuals under 18 years of age.
                </p>
              </section>

              {/* 14. Updates */}
              <section id="updates" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl md:text-2xl font-black text-zinc-950 tracking-tight">14. Changes to This Policy</h2>
                <p className="text-zinc-700 leading-relaxed">
                  We may revise this Privacy Policy periodically to reflect new products, legal requirements, or security improvements. Updates take effect upon publication on this page with a revised Effective Date.
                </p>
              </section>

              {/* 15. Contact */}
              <section id="contact" className="scroll-mt-28">
                <div className="rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-50 to-white p-8">
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">15. Privacy &amp; Grievance Contact</h3>
                  <p className="text-zinc-600 mb-6 leading-relaxed">
                    For privacy questions, data access/deletion requests, or security disclosures, please contact our Data Protection &amp; Governance Desk:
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
