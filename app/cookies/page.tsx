import type { Metadata } from 'next';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Cookie Policy',
  description:
    'Cookie usage policy for VEST Innovations covering session authentication cookies and essential website preferences.',
  path: '/cookies',
});

export default function CookiesPolicyPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Cookie Policy', path: '/cookies' },
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B2340]">
      <JsonLd data={breadcrumb} />
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-5 sm:px-8 max-w-4xl mx-auto w-full">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E7651A] mb-3">
          GOVERNANCE &amp; COMPLIANCE
        </p>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#0B2340] mb-6">
          Cookie Policy
        </h1>
        <div className="space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed">
          <p>
            VEST Innovations uses essential cookies to support secure account sign-in sessions, UI preferences, and form state persistence on vestinnovations.com.
          </p>
          <section>
            <h2 className="text-xl font-bold text-[#0B2340] mb-2">1. Essential &amp; Authentication Cookies</h2>
            <p>
              If you sign into a client booking or profile account, session cookies maintain your authenticated session securely across requests.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-[#0B2340] mb-2">2. Managing Browser Cookies</h2>
            <p>
              You can clear or block cookies in your browser settings at any time. Disabling essential session cookies may limit authenticated portal features, while public service pages remain accessible.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
