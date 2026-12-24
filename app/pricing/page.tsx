"use client";

import { useState, useEffect, useRef } from 'react';
import { Check, Minus, Sparkles, HelpCircle, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { ShimmerText } from '@/components/ui/shimmer-text';

// Number count-up animation component
function Counter({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Smooth easeOutQuad curve
      const easeProgress = 1 - (1 - progress) * (1 - progress);
      const currentVal = Math.floor(easeProgress * (end - 1) + 1);

      setCount(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isVisible, end, duration]);

  return (
    <span ref={elementRef}>
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

const PLANS = [
  {
    name: 'Starter',
    sub: 'Focused LabVIEW / Software Sprint',
    monthlyPrice: 5208,
    yearlyPrice: 50000,
    cta: 'Book Consultation',
    ctaTarget: 'contact',
    popular: false,
    features: [
      { label: 'DAQ / ATE module scoping', value: 'Yes' },
      { label: 'Automated status alerts', value: 'Optional' },
      { label: 'Engineering milestone reports', value: 'Yes' },
      { label: 'VEST ERP / Telemetry access', value: 'Basic' },
      { label: 'PLC & SCADA integration', value: 'No' },
      { label: 'Role-based access control', value: 'Admin' },
      { label: 'Client QA portal', value: 'Yes' },
      { label: 'Supported sites', value: '1' },
      { label: 'Support', value: 'Email' },
    ],
  },
  {
    name: 'Growth',
    sub: 'End-to-End Test & Automation',
    monthlyPrice: 8333,
    yearlyPrice: 80000,
    cta: 'Book a Demo',
    ctaTarget: 'contact',
    popular: true,
    features: [
      { label: 'DAQ / ATE module scoping', value: 'Yes' },
      { label: 'Automated status alerts', value: 'Yes' },
      { label: 'Engineering milestone reports', value: 'Yes' },
      { label: 'VEST ERP / Telemetry access', value: 'Full' },
      { label: 'PLC & SCADA integration', value: 'Yes' },
      { label: 'Role-based access control', value: 'Yes' },
      { label: 'Client QA portal', value: 'Yes' },
      { label: 'Supported sites', value: '1' },
      { label: 'Support', value: 'Priority Engineering' },
    ],
  },
  {
    name: 'Pro',
    sub: 'Multi-Plant & Custom Turnkey',
    monthlyPrice: 10417,
    yearlyPrice: 100000,
    cta: 'Contact Engineering',
    ctaTarget: 'contact',
    popular: false,
    features: [
      { label: 'DAQ / ATE module scoping', value: 'Yes' },
      { label: 'Automated status alerts', value: 'Yes' },
      { label: 'Engineering milestone reports', value: 'Yes' },
      { label: 'VEST ERP / Telemetry access', value: 'Full' },
      { label: 'PLC & SCADA integration', value: 'Yes' },
      { label: 'Role-based access control', value: 'Yes' },
      { label: 'Client QA portal', value: 'Yes' },
      { label: 'Supported sites', value: 'Multiple (multi-plant)' },
      { label: 'Support', value: 'Dedicated Architect' },
    ],
  },
];

const FAQ = [
  {
    q: 'How does VEST Innovations scope engineering and software projects?',
    a: 'Every engagement begins with a technical scoping call to review your LabVIEW, CompactDAQ/CompactRIO/PXI, PLC, AI vision, or custom software requirements before locking milestones.',
  },
  {
    q: 'Can we scale engagement tiers as our plant expands?',
    a: 'Yes. You can move cleanly between single-station Starter packages, Growth automation retainers, and multi-plant Pro architectures as your production line grows.',
  },
  {
    q: 'Are there upfront consultation charges?',
    a: 'Initial technical discovery consultations and scoping reviews are complimentary through our booking page.',
  },
  {
    q: 'Do you support deployments across India and Mexico plants?',
    a: 'Yes. With engineering teams in Tambaram, Chennai (India) and Ciudad Juárez (Mexico), VEST Innovations supports multi-site manufacturing deployments and remote support.',
  },
  {
    q: 'Who retains ownership of custom code and test sequences?',
    a: 'Project IP, source code, and documentation ownership are clearly defined in your service agreement so your team can inspect, audit, and maintain your systems.',
  },
];

const TABLE_ROWS = PLANS[0].features.map((_, i) => ({
  label: PLANS[0].features[i].label,
  starter: PLANS[0].features[i].value,
  growth: PLANS[1].features[i].value,
  pro: PLANS[2].features[i].value,
}));

function valueCell(v: string) {
  if (v === 'Yes') return <Check size={16} className="mx-auto text-[#E7651A]" />;
  if (v === 'No') return <Minus size={16} className="mx-auto text-zinc-400" />;
  return <span className="text-sm text-zinc-500">{v}</span>;
}

function SimpleAccordion({ items }: { items: { q: string, a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="bg-white/80 rounded-2xl px-5 border border-zinc-200">
      {items.map((item, i) => (
        <div key={i} className="border-b border-zinc-200 last:border-0">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex w-full items-center justify-between py-4 text-left font-medium text-[#0B2540] transition-all hover:underline"
          >
            {item.q}
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                openIndex === i ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`overflow-hidden text-sm text-zinc-500 transition-all ${
              openIndex === i ? "pb-4 max-h-40 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            {item.a}
          </div>
        </div>
      ))}
    </div>
  );
}

const TYPEWRITER_WORDS = [
  "LabVIEW Test Systems",
  "Modular DAQ & PXI Racks",
  "Industrial PLC Automation",
  "AI Vision Inspection",
  "VEST ERP & Cloud Software"
];

function TypewriterEffect() {
  const [currentWord, setCurrentWord] = useState(TYPEWRITER_WORDS[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % TYPEWRITER_WORDS.length;
      const fullText = TYPEWRITER_WORDS[i];

      setCurrentWord(
        isDeleting
          ? fullText.substring(0, currentWord.length - 1)
          : fullText.substring(0, currentWord.length + 1)
      );

      setTypingSpeed(isDeleting ? 40 : 90);

      if (!isDeleting && currentWord === fullText) {
        setTimeout(() => setIsDeleting(true), 2400);
      } else if (isDeleting && currentWord === '') {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
        setTypingSpeed(350);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentWord, isDeleting, loopNum, typingSpeed]);

  return (
    <span className="inline-block text-[#E7651A] font-extrabold min-w-[2ch]">
      {currentWord || '\u00A0'}
      <span className="animate-[pulse_1s_ease-in-out_infinite] font-light text-[#E7651A]">|</span>
    </span>
  );
}

export default function PricingPage() {
  // const [period, setPeriod] = useState<'month' | 'year'>('month');

  return (
    <div className="font-sans">
      <Navbar />
      {/* HERO SECTION */}
      <section 
        className="relative pt-28 pb-16 sm:pt-32 md:pt-36 sm:pb-12 min-h-screen flex flex-col justify-start"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 relative z-10 w-full">
          <div className="text-center max-w-4xl mx-auto relative">
            {/* White glow behind text for readability */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,1)_10%,rgba(255,255,255,0.7)_50%,transparent_80%)] blur-3xl -z-10 scale-150 transform"></div>

            <p className="text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#E7651A] mb-6">
              Precision Engineering &amp; Live Consultation
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-[3.8rem] font-bold text-black tracking-tight leading-[1.15] mb-6">
              Next-Gen Engineering &amp; Automation for Your <br className="hidden sm:block" />
              <TypewriterEffect />
            </h1>
            <ShimmerText className="mt-6 text-slate-600 text-[15px] sm:text-lg font-medium max-w-2xl mx-auto leading-relaxed mb-10 text-center block">
              Connect directly with certified LabVIEW architects, PLC programmers, and test automation specialists. From high-speed data acquisition and automated validation benches to turnkey factory automation and enterprise software — engineered to your exact specifications.
            </ShimmerText>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/book" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto btn-box-accent !rounded-none">
                  <span>BOOK A DEMO SESSION</span>
                </button>
              </Link>
              <Link href="/products" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto btn-box !rounded-none">
                  <span>EXPLORE PRODUCTS</span>
                </button>
              </Link>
            </div>
            <p className="mt-6 text-slate-400 text-[11px] sm:text-xs font-semibold tracking-wider max-w-2xl mx-auto leading-relaxed mb-12 uppercase">
              Custom Architectures • Real-Time Synchronization • Global Technical Support
            </p>

            {/* Animated Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-4xl mx-auto pt-10 mt-10 border-t border-gray-200/50">
              <div>
                <div className="text-3xl sm:text-4xl font-black text-[#0B2540]">
                  <Counter end={3} suffix="+" />
                </div>
                <div className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-zinc-500 mt-2">
                  Years Experience
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-black text-[#0B2540]">
                  <Counter end={70} suffix="+" />
                </div>
                <div className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-zinc-500 mt-2">
                  Projects Delivered
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-black text-[#0B2540]">
                  <Counter end={4} suffix="" />
                </div>
                <div className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-zinc-500 mt-2">
                  Global Hubs
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-black text-[#0B2540]">100%</div>
                <div className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-zinc-500 mt-2">
                  Quality Guaranteed
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*
      <section id="pricing" className="relative pb-16 sm:pb-24 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">

        <header id="pricing-plans" className="text-center max-w-3xl mx-auto mb-12 md:mb-16 pb-8 pt-10 border-t border-zinc-200">
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.15em] uppercase text-gray-500 mb-4 mt-10 block">
            Pricing
          </span>
          <h2 className="text-5xl sm:text-6xl md:text-[5.5rem] font-bold text-black tracking-tight leading-[1.05] mb-5">
            Simple plans that <br className="hidden sm:block" />
            <span className="text-black font-bold">scale with your team</span>
          </h2>
          <ShimmerText className="mt-4 text-slate-600 text-[15px] sm:text-base font-medium max-w-xl mx-auto leading-relaxed text-center block">
            All prices exclusive of 18% GST. Tax invoice provided. No hidden fees. Switch plans any time. Save up to 20% with yearly billing.
          </ShimmerText>
        </header>

        -- period toggle --
        <div className="flex justify-center mb-16">
          <div className="inline-flex items-center p-1 text-sm rounded-full border border-zinc-200 bg-white shadow-md hover:shadow-lg transition-shadow">
            <button
              onClick={() => setPeriod('month')}
              className={`rounded-full px-6 py-2.5 font-medium transition-all duration-200 ${
                period === 'month'
                  ? 'bg-[#0B2540] text-white shadow-md'
                  : 'text-zinc-500 bg-transparent hover:text-zinc-800'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setPeriod('year')}
              className={`rounded-full px-6 py-2.5 font-medium transition-all duration-200 ${
                period === 'year'
                  ? 'bg-[#0B2540] text-white shadow-md'
                  : 'text-zinc-500 bg-transparent hover:text-zinc-800'
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        -- plan cards --
        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 pt-6 md:pt-0">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={`relative p-8 flex flex-col transition-all duration-300 ${
                  p.popular
                    ? 'bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] md:scale-105 z-10'
                    : 'bg-transparent z-0'
                }`}
              >
                {p.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[10px] font-bold text-zinc-700 bg-white shadow-sm">
                    <Sparkles size={12} className="text-zinc-700" /> Most Popular
                  </div>
                )}

                <div className="mt-2 text-center md:text-left">
                  <h3 className="font-black text-2xl text-[#0B2540]">
                    {p.name}
                  </h3>
                  <p className="text-sm text-zinc-500 mt-2 font-medium">
                    {p.sub}
                  </p>
                </div>

                <div className="my-8 text-center md:text-left">
                  <div className="text-4xl lg:text-5xl font-black text-[#0B2540]">
                    ₹{(period === 'month' ? p.monthlyPrice : p.yearlyPrice).toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-zinc-400 mt-2 font-medium flex flex-col md:flex-row md:items-center gap-2">
                    <span>{period === 'month' ? 'per month' : 'per year'}</span>
                    {period === 'year' && (
                      <span className="inline-block rounded-full bg-[#E7651A]/10 text-[#E7651A] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide">
                        Save {Math.round((1 - p.yearlyPrice / (p.monthlyPrice * 12)) * 100)}%
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li
                      key={f.label}
                      className="flex items-start justify-between gap-3 text-sm"
                    >
                      <span className="text-zinc-500 font-medium">{f.label}</span>
                      <span className="text-right font-bold text-[#0B2540] shrink-0">
                        {f.value}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link href="/contact" className="w-full">
                  <button
                    className="w-full rounded-none py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] border-1.5 border-[#0B2340] hover:border-[#E7651A] bg-transparent text-[#0B2340] hover:text-[#E7651A] hover:bg-transparent transition-all shadow-none"
                  >
                    {p.cta}
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
      */}
      <Footer />
    </div>
  );
}
