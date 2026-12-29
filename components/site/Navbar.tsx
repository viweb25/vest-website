'use client';

import { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X, User, ArrowUpRight, Phone, Mail } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { scrollToId } from '@/hooks/use-lenis';
import { LoginModal } from '@/components/site/LoginModal';
import { ProfileModal } from '@/components/site/ProfileModal';
import { UserProfileDropdown } from '@/components/site/UserProfileDropdown';
import { useAuth } from '@/providers/AuthProvider';
import VestWordmark from '@/components/site/VestWordmark';
import LanguageSwitcher from '@/components/site/LanguageSwitcher';
import { stripLocalePrefix } from '@/src/i18n/geoLanguage';
import { useTranslation } from 'react-i18next';

const BASE_LINKS: { id: string; labelKey: string; defaultLabel?: string; href?: string }[] = [
  { id: 'labview', labelKey: 'nav.labview', defaultLabel: 'LabVIEW Engineering', href: '/services/labview-engineering' },
  { id: 'plc', labelKey: 'nav.plc', defaultLabel: 'PLC Programming', href: '/services/systems/plc-automation' },
  { id: 'labview-ai', labelKey: 'nav.labviewAi', defaultLabel: 'LabVIEW + AI', href: '/services/systems' },
  { id: 'technology', labelKey: 'nav.technology', href: '/services/technology' },
  { id: 'products', labelKey: 'nav.products', href: '/products' },
  { id: 'projects', labelKey: 'nav.projects', href: '/projects' },
  { id: 'about', labelKey: 'nav.about', href: '/about' },
  { id: 'blog', labelKey: 'nav.blog', href: '/blogs' },
  { id: 'contact', labelKey: 'nav.contact', href: '/contact' },
];

function NewYearTickerIcons({ kind }: { kind: 'popper' | 'flutes' | 'burst' }) {
  if (kind === 'popper') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
        <path d="M4 20 L10 9 L15 14 Z" fill="#D9B25F" />
        <path d="M6.5 15.5 L12.5 11.5" stroke="#071727" strokeWidth="1.2" />
        <path d="M13 7 L16 3 M17 10 L21 8 M16 14 L20 16" stroke="#F4D584" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="19" cy="4" r="1" fill="#F4D584" />
        <circle cx="21" cy="12" r="1" fill="#FFFFFF" />
      </svg>
    );
  }
  if (kind === 'flutes') {
    return (
      <svg viewBox="0 0 26 24" className="w-4 h-4 shrink-0" aria-hidden="true">
        <path d="M6 4 L9 4 L8.5 12 C8.3 13.5 6.7 13.5 6.5 12 Z" fill="#F3CF72" stroke="#F6E5AF" strokeWidth="1.1" />
        <path d="M7.5 13 L7.5 20 M5.5 20 L9.5 20" stroke="#E6C87A" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M17 4 L20 4 L19.5 12 C19.3 13.5 17.7 13.5 17.5 12 Z" fill="#F3CF72" stroke="#F6E5AF" strokeWidth="1.1" />
        <path d="M18.5 13 L18.5 20 M16.5 20 L20.5 20" stroke="#E6C87A" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="13" cy="2.5" r="0.9" fill="#FFFFFF" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      {Array.from({ length: 12 }, (_, idx) => (
        <line
          key={idx}
          x1="12"
          y1="12"
          x2="12"
          y2={idx % 2 === 0 ? '2.5' : '5'}
          stroke={idx % 2 === 0 ? '#E6C87A' : '#B89448'}
          strokeWidth="1.2"
          strokeLinecap="round"
          transform={`rotate(${idx * 30} 12 12)`}
        />
      ))}
      <circle cx="12" cy="12" r="1.5" fill="#F4D584" />
    </svg>
  );
}

function NewYearTickerSegment() {
  return (
    <div className="flex items-center gap-3.5 px-4 whitespace-nowrap shrink-0 select-none">
      <NewYearTickerIcons kind="popper" />
      <NewYearTickerIcons kind="flutes" />
      <span className="text-[12px] lg:text-[12.5px] font-bold tracking-[0.09em] text-[#DFC278] uppercase">
        HAPPY NEW YEAR 2027
      </span>
      <NewYearTickerIcons kind="burst" />
      <span className="text-[12px] lg:text-[12.5px] font-bold tracking-[0.09em] text-[#DFC278] uppercase">
        HAPPY HOLIDAYS
      </span>
      <NewYearTickerIcons kind="flutes" />
      <NewYearTickerIcons kind="popper" />
    </div>
  );
}

export default function Navbar() {
  const { t } = useTranslation();
  const LINKS = BASE_LINKS.map((l) => ({
    ...l,
    label: l.defaultLabel ? t(l.labelKey, { defaultValue: l.defaultLabel }) : t(l.labelKey),
  }));
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mobileProfileOpen, setMobileProfileOpen] = useState(false);
  const desktopNavRef = useRef<HTMLUListElement>(null);
  const isHoveredRef = useRef(false);
  const isOpenRef = useRef(open);
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    isOpenRef.current = open;
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 40);
      setIsVisible(true);

      const ids = LINKS.filter(l => !l.href).map((l) => l.id);
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }

      const rawPath = window.location.pathname;
      const path = stripLocalePrefix(rawPath);
      if (path === '/contact') current = 'contact';
      else if (path === '/projects') current = 'projects';
      else if (path === '/about') current = 'about';
      else if (path.startsWith('/blogs')) current = 'blog';
      else if (path === '/products') current = 'products';
      else if (path.startsWith('/services/engineering') || path === '/engineering') current = 'engineering';
      else if (path.startsWith('/services/technology')) current = 'technology';
      else if (path === '/services/labview-engineering' || path === '/labview-engineering' || path === '/labview-solutions') current = 'labview';
      else if (path.startsWith('/services/systems/plc-automation')) current = 'plc';
      else if (path.startsWith('/services/systems')) current = 'labview-ai';

      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      onMouseEnter={() => {
        isHoveredRef.current = true;
        setIsVisible(true);
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        window.dispatchEvent(new Event('scroll'));
      }}
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        !isVisible && !open ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      )}
    >
      {/* Top Utility Bar (Desktop Only) */}
      <div
        className={cn(
          'hidden md:block w-full bg-[#071727] text-slate-300 border-b border-white/10 transition-all duration-300 overflow-hidden',
          scrolled ? 'max-h-0 opacity-0 py-0 border-transparent pointer-events-none' : 'max-h-14 opacity-100 py-2 sm:py-2.5'
        )}
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 flex items-center justify-between gap-4 text-[13px] sm:text-[13.5px] font-medium tracking-wide">
          {/* Left: Contact Info */}
          <div className="flex items-center gap-6 sm:gap-7 shrink-0">
            <a
              href="tel:+918886711810"
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors group"
            >
              <Phone className="size-3.5 sm:size-4 text-[#E7651A] group-hover:scale-110 transition-transform" />
              <span>+91-88867-11810</span>
            </a>
            <span className="w-px h-3.5 bg-white/20" />
            <a
              href="mailto:info@vestinnovations.com"
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors group"
            >
              <Mail className="size-3.5 sm:size-4 text-[#E7651A] group-hover:scale-110 transition-transform" />
              <span>info@vestinnovations.com</span>
            </a>
          </div>

          {/* Center: Running New Year Ticker (Left -> Right) */}
          <div
            aria-hidden="true"
            className="flex-1 min-w-0 overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
            }}
          >
            <div className="flex w-max items-center animate-ny-marquee-right">
              <NewYearTickerSegment />
              <NewYearTickerSegment />
            </div>
          </div>

          {/* Right: Engineering Consultation & Language Selector */}
          <div className="flex items-center gap-5 shrink-0">
            <LanguageSwitcher variant="utility-dark" />
            <span className="w-px h-3.5 bg-white/20" />
            <Link
              href="/book"
              prefetch={true}
              className="text-[#38BDF8] hover:text-[#7dd3fc] transition-colors font-semibold flex items-center gap-1.5 group"
            >
              <span>{t('nav.bookConsultation')}</span>
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
          </div>
        </div>
      </div>

      <div className={cn('w-full transition-all duration-300', scrolled ? 'py-1' : 'py-2')}>
        <nav
          className={cn(
            'relative mx-2.5 sm:mx-6 md:mx-auto flex items-center justify-between lg:gap-3 xl:gap-4 2xl:gap-7 px-3.5 sm:px-5 transition-all duration-300',
            scrolled
              ? 'max-w-[1440px] glass-strong py-2 md:py-2 border border-slate-200/80 rounded-2xl md:rounded-full shadow-md'
              : 'max-w-[1440px] bg-transparent border border-transparent py-2 md:py-1.5 rounded-2xl md:rounded-full shadow-none'
          )}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            prefetch={true}
            className="flex items-center gap-2 sm:gap-2.5 transition-opacity hover:opacity-85 select-none shrink-0"
          >
            <Image
              src="/images/logo.png"
              alt="VEST Innovations Logo"
              width={44}
              height={44}
              className="h-[34px] w-[34px] min-[375px]:h-[38px] min-[375px]:w-[38px] lg:h-[42px] lg:w-[42px] object-contain"
              priority
            />
            <span className="relative inline-flex items-center">
              <VestWordmark
                variant="navy"
                className="h-[22px] min-[375px]:h-[24px] sm:h-[26px] lg:h-[28px] w-auto"
              />
              {/* Hidden for now
              <Image
                src="/images/new-year/party-hat.png"
                alt=""
                width={667}
                height={728}
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-[13px] -right-[13px] min-[375px]:-top-[14px] min-[375px]:-right-[14px] sm:-top-[15px] sm:-right-[15px] lg:-top-[16px] lg:-right-[16px] w-[26px] min-[375px]:w-[28px] sm:w-[30px] lg:w-[32px] h-auto rotate-[4deg] drop-shadow-[0_2px_4px_rgba(11,35,64,0.2)]"
                priority
              />
              */}
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <ul ref={desktopNavRef} className="hidden lg:flex items-center min-w-0 gap-2 xl:gap-3 2xl:gap-5 text-[11.5px] xl:text-[12.5px] 2xl:text-[14px] font-semibold text-[var(--ink-soft)]">
            {LINKS.map((l) => (
              <li key={l.id} className="relative">
                {l.href ? (
                  <Link
                    href={l.href}
                    prefetch={true}
                    onClick={() => {
                      if (l.id === 'labview-ai') {
                        window.dispatchEvent(new CustomEvent('systems-tab-select', { detail: 'ai' }));
                      }
                    }}
                    className={cn(
                      'nav-link transition-colors text-[#0B2340] hover:text-[#E7651A] whitespace-nowrap font-medium',
                      active === l.id && 'is-active text-[#E7651A] font-bold'
                    )}
                  >
                    {l.label}
                  </Link>
                ) : (
                  <button
                    onClick={() => go(l.id)}
                    className={cn(
                      'nav-link transition-colors text-[#0B2340] hover:text-[#E7651A] whitespace-nowrap font-medium',
                      active === l.id && 'is-active text-[#E7651A] font-bold'
                    )}
                  >
                    {l.label}
                  </button>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/pricing"
              prefetch={true}
              className="whitespace-nowrap bg-transparent hover:bg-transparent text-[#0B2340] hover:text-[#E7651A] border-1.5 border-[#0B2340] hover:border-[#E7651A] px-3 xl:px-3.5 py-1.5 xl:py-2 text-[11px] xl:text-[12px] font-extrabold uppercase tracking-[0.09em] rounded-none transition-all inline-flex items-center gap-1.5 text-center shadow-none active:scale-95 group"
            >
              <span>{t('nav.bookDemo')}</span>
              <ArrowUpRight className="size-3 text-[#0B2340] group-hover:text-[#E7651A] transition-colors" strokeWidth={2.5} />
            </Link>

            {/* Profile Icon on the right side of Book a Demo */}
            {isAuthenticated && user ? (
              <UserProfileDropdown />
            ) : (
              <LoginModal>
                <button
                  type="button"
                  className="w-10 h-10 rounded-full border border-black/10 dark:border-white/10 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm hover:ring-2 hover:ring-[#1D79C5]/40 hover:border-[#1D79C5]/50 transition-all flex items-center justify-center cursor-pointer text-slate-700 dark:text-zinc-200 hover:text-[#1D79C5] shrink-0"
                  title="Account / Sign In"
                  aria-label="Account Profile"
                >
                  <User className="w-5 h-5" />
                </button>
              </LoginModal>
            )}
          </div>

          {/* Mobile Right Actions: Profile + Bold Orange Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            {isAuthenticated && user && (
              <button
                type="button"
                onClick={() => setMobileProfileOpen(true)}
                className="w-9 h-9 rounded-xl bg-[#0B2340] text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm"
                title="Profile"
              >
                {(user.name || user.email).slice(0, 2).toUpperCase()}
              </button>
            )}

            <button
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#E7651A] hover:bg-[#d45511] active:scale-95 text-white flex items-center justify-center transition-all shadow-md shadow-[#E7651A]/25"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? (
                <X size={22} strokeWidth={2.8} className="text-white" />
              ) : (
                <Menu size={22} strokeWidth={2.8} className="text-white" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer Overlay & Slide-in Panel (Portaled to document.body so it escapes header transforms) */}
      {mounted && open && typeof document !== 'undefined'
        ? createPortal(
          <div className="fixed inset-0 z-[99999] lg:hidden">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <div className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[340px] bg-white z-[100000] shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300">
              <div className="min-h-full p-6 sm:p-7 flex flex-col justify-between">
                {/* Top Area: Logo + Close button */}
                <div>
                  <div className="flex items-center justify-between pb-6 mb-2">
                    <Link
                      href="/"
                      prefetch={true}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2.5 select-none"
                    >
                      <Image
                        src="/images/logo.png"
                        alt="VEST Innovations Logo"
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain"
                      />
                      <span className="relative inline-flex items-center">
                        <VestWordmark
                          variant="navy"
                          className="h-[20px] w-auto"
                        />
                        {/* Hidden for now
                        <Image
                          src="/images/new-year/party-hat.png"
                          alt=""
                          width={667}
                          height={728}
                          aria-hidden="true"
                          className="pointer-events-none select-none absolute -top-[12px] -right-[12px] w-[24px] h-auto rotate-[4deg] drop-shadow-[0_2px_4px_rgba(11,35,64,0.2)]"
                        />
                        */}
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="p-1.5 -mr-1.5 text-neutral-800 hover:text-black transition-colors rounded-lg active:scale-95"
                      aria-label="Close menu"
                    >
                      <X size={26} strokeWidth={1.8} />
                    </button>
                  </div>

                  {/* Main Nav Links (Matching screenshot design) */}
                  <nav className="flex flex-col space-y-4 pt-2">
                    {/* Home */}
                    <div>
                      <Link
                        href="/"
                        prefetch={true}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "block text-[16px] font-extrabold uppercase tracking-tight transition-colors",
                          active === 'home' ? "text-[#E7651A]" : "text-neutral-900 hover:text-[#E7651A]"
                        )}
                      >
                        {t('nav.home')}
                      </Link>
                    </div>

                    {/* Dynamic Links */}
                    {LINKS.map((l) => (
                      <div key={l.id}>
                        {l.href ? (
                          <Link
                            href={l.href}
                            prefetch={true}
                            onClick={() => setOpen(false)}
                            className={cn(
                              "block text-[16px] font-extrabold uppercase tracking-tight transition-colors",
                              active === l.id ? "text-[#E7651A]" : "text-neutral-900 hover:text-[#E7651A]"
                            )}
                          >
                            {l.label}
                          </Link>
                        ) : (
                          <button
                            onClick={() => go(l.id)}
                            className={cn(
                              "block text-left text-[16px] font-extrabold uppercase tracking-tight transition-colors",
                              active === l.id ? "text-[#E7651A]" : "text-neutral-900 hover:text-[#E7651A]"
                            )}
                          >
                            {l.label}
                          </button>
                        )}
                      </div>
                    ))}
                  </nav>

                  {/* Thin Divider Line */}
                  <div className="w-full h-px bg-neutral-200 my-6" />

                  {/* CONTACTS Section */}
                  <div>
                    <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest mb-2">
                      {t('nav.contacts')}
                    </p>
                    <a
                      href="tel:+918886711810"
                      className="block text-[16px] font-bold text-neutral-900 hover:text-[#E7651A] transition-colors mb-1.5"
                    >
                      +91 88867 11810
                    </a>
                    <a
                      href="mailto:info@vestinnovations.com"
                      className="inline-block text-[14px] font-medium text-neutral-900 underline underline-offset-4 hover:text-[#E7651A] transition-colors mb-6"
                    >
                      info@vestinnovations.com
                    </a>
                  </div>

                  {/* FOLLOW US Section */}
                  <div>
                    <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest mb-3">
                      {t('nav.followUs')}
                    </p>
                    <div className="flex items-center gap-5 text-neutral-900">
                      {/* LinkedIn */}
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-neutral-900 hover:text-[#E7651A] transition-colors"
                      >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                      </a>
                      {/* Instagram */}
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="text-neutral-900 hover:text-[#E7651A] transition-colors"
                      >
                        <svg
                          className="w-5 h-5 fill-none stroke-current stroke-2"
                          viewBox="0 0 24 24"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                      </a>
                      {/* Facebook */}
                      <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        className="text-neutral-900 hover:text-[#E7651A] transition-colors"
                      >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.688 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z" />
                        </svg>
                      </a>
                      {/* X (Twitter) */}
                      <a
                        href="https://x.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="X (Twitter)"
                        className="text-neutral-900 hover:text-[#E7651A] transition-colors"
                      >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </a>
                      {/* YouTube */}
                      <a
                        href="https://youtube.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="YouTube"
                        className="text-neutral-900 hover:text-[#E7651A] transition-colors"
                      >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                  {/* Language Selector in Mobile Drawer */}
                  <div className="pt-5">
                    <LanguageSwitcher variant="drawer-light" onSelectComplete={() => setOpen(false)} />
                  </div>
                </div>

                {/* Bottom Actions: User Account + CTA Button */}
                <div className="pt-6">
                  {isAuthenticated && user ? (
                    <div className="p-3 bg-neutral-50 rounded-2xl border border-neutral-200/80 mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-[#0B2340] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                          {(user.name || user.email).slice(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-xs text-neutral-900 truncate">
                            {user.name || user.email.split('@')[0]}
                          </p>
                          <p className="text-[11px] text-neutral-500 truncate">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setMobileProfileOpen(true);
                            setOpen(false);
                          }}
                          className="px-2.5 py-1 text-xs font-semibold text-[#0B2340] hover:bg-neutral-200/60 rounded-md transition-colors"
                        >
                          {t('nav.profile')}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            logout();
                            setOpen(false);
                          }}
                          className="px-2 py-1 text-xs font-bold text-red-500 hover:text-red-700 transition-colors"
                        >
                          {t('nav.logout')}
                        </button>
                      </div>
                    </div>
                  ) : null}

                  <Link
                    href="/pricing"
                    prefetch={true}
                    onClick={() => setOpen(false)}
                    className="w-full py-4 rounded-full bg-[#2A2A2A] hover:bg-[#151515] active:scale-98 text-white font-bold text-[15px] text-center block transition-all shadow-lg"
                  >
                    {t('nav.getQuote')}
                  </Link>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
        : null}

      {/* Profile Details Modal */}
      <ProfileModal open={mobileProfileOpen} onOpenChange={setMobileProfileOpen} />
    </header>
  );
}
