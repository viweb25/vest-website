import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { SITEMAP_CATEGORIES } from '@/data/sitemapData';
import { createPageMetadata } from '@/lib/seo';
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = createPageMetadata({
  title: 'HTML Sitemap & Directory',
  description:
    'Complete directory of VEST Innovations LabVIEW engineering, PLC automation, AI vision, software services, and hardware platforms.',
  path: '/sitemap',
});

export default function SitemapPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Sitemap', path: '/sitemap' },
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#0B2340]">
      <JsonLd data={breadcrumb} />
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-5 sm:px-8 max-w-6xl mx-auto w-full">
        <div className="mb-12 pb-8 border-b border-slate-200">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E7651A] mb-3">
            SITE DIRECTORY
          </p>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#0B2340] mb-4">
            VEST Innovations Sitemap
          </h1>
          <p className="text-base text-slate-600 max-w-2xl">
            Browse every engineering service, hardware platform, product page, case study, and resource published by VEST Innovations.
          </p>
        </div>

        <div className="space-y-12">
          {SITEMAP_CATEGORIES.map((category) => (
            <section key={category.id}>
              <div className="mb-4">
                <h2 className="text-2xl font-black text-[#0B2340]">{category.title}</h2>
                <p className="text-sm text-slate-600">{category.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group bg-white border border-slate-200 hover:border-[#E7651A] p-5 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-sm font-bold text-[#0B2340] group-hover:text-[#E7651A] transition-colors">
                          {item.title}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#E7651A] shrink-0" />
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 mt-3 block truncate">
                      {item.href}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
