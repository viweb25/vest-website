'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { useLenis } from '@/hooks/use-lenis';
import { ArrowRight } from 'lucide-react';

import SystemsHero from '@/components/systems/SystemsHero';
import LabviewSection from '@/components/systems/LabviewSection';
import SystemsWorkflow from '@/components/systems/SystemsWorkflow';
import PlcSection from '@/components/systems/PlcSection';
import AiAutomation from '@/components/systems/AiAutomation';
import SystemsPricing from '@/components/systems/SystemsPricing';
import SystemsFAQ from '@/components/systems/SystemsFAQ';

export default function SystemsPage() {
  const { t } = useTranslation();
  // Initialize Lenis smooth scrolling for this page
  useLenis();
  const [activeTab, setActiveTab] = useState('labview');

  useEffect(() => {
    const syncTabFromUrl = () => {
      const tab = new URLSearchParams(window.location.search).get('tab');
      if (tab === 'labview' || tab === 'plc' || tab === 'ai') {
        setActiveTab(tab);
      }
    };
    const onTabSelect = (e: Event) => {
      const tab = (e as CustomEvent<string>).detail;
      if (tab === 'labview' || tab === 'plc' || tab === 'ai') {
        setActiveTab(tab);
      }
    };
    syncTabFromUrl();
    window.addEventListener('popstate', syncTabFromUrl);
    window.addEventListener('systems-tab-select', onTabSelect);
    return () => {
      window.removeEventListener('popstate', syncTabFromUrl);
      window.removeEventListener('systems-tab-select', onTabSelect);
    };
  }, []);

  useEffect(() => {
    if (activeTab === 'ai' && window.location.hash === '#ai') {
      requestAnimationFrame(() => {
        document.getElementById('ai')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#E7651A]/20 selection:text-[#0B2340]">
      <Navbar />

      <main className="flex flex-col relative z-10">
        <SystemsHero />

        {/* Custom Tabs Section */}
        <div className="pt-16 pb-2 bg-white flex justify-center relative z-20">
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 px-4 max-w-5xl">
            <button
              onClick={() => setActiveTab('labview')}
              className={`px-8 py-4 md:px-12 md:py-5 rounded-full text-base md:text-lg font-extrabold transition-all border-2 ${activeTab === 'labview'
                ? 'bg-slate-900 border-slate-900 text-white shadow-xl shadow-slate-900/20'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900'
                }`}
            >
              {t('systems.tabs.labview')}
            </button>
            <button
              onClick={() => setActiveTab('plc')}
              className={`px-8 py-4 md:px-12 md:py-5 rounded-full text-base md:text-lg font-extrabold transition-all border-2 ${activeTab === 'plc'
                ? 'bg-slate-900 border-slate-900 text-white shadow-xl shadow-slate-900/20'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900'
                }`}
            >
              {t('systems.tabs.plc')}
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`px-8 py-4 md:px-12 md:py-5 rounded-full text-base md:text-lg font-extrabold transition-all border-2 ${activeTab === 'ai'
                ? 'bg-slate-900 border-slate-900 text-white shadow-xl shadow-slate-900/20'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900'
                }`}
            >
              {t('systems.tabs.ai')}
            </button>
          </div>
        </div>

        {activeTab === 'labview' && (
          <>
            <div className="pt-6 pb-2 flex justify-center bg-white">
              <Link
                href="/services/labview-engineering"
                className="btn-box-accent !rounded-none"
              >
                <span>{t('systems.hero.viewLabviewSuite')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <LabviewSection />
          </>
        )}
        {activeTab === 'plc' && <PlcSection />}
        {activeTab === 'ai' && <AiAutomation />}

        <SystemsWorkflow />
        <SystemsPricing />
        <SystemsFAQ />
      </main>

      <Footer />
    </div>
  );
}
