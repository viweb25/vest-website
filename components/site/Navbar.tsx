'use client';

import { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X, Globe, Code, Smartphone, Cpu, TrendingUp, ChevronDown, HardHat, Layers, FileText, Database, User, ArrowUpRight, Phone, Mail } from 'lucide-react';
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
import { useTranslation } from 'react-i18next';

const BASE_LINKS: { id: string; labelKey: string; defaultLabel?: string; href?: string }[] = [
  { id: 'labview', labelKey: 'nav.labview', defaultLabel: 'LabVIEW Engineering', href: '/services/labview-engineering' },
  { id: 'plc', labelKey: 'nav.plc', defaultLabel: 'PLC Programming', href: '/services/systems/plc-automation' },
  { id: 'labview-ai', labelKey: 'nav.labviewAi', defaultLabel: 'LabVIEW + AI', href: '/services/systems?tab=ai#ai' },
  { id: 'technology', labelKey: 'nav.technology', href: '/services/technology' },
  { id: 'products', labelKey: 'nav.products', href: '/products' },
  { id: 'projects', labelKey: 'nav.projects', href: '/projects' },
  { id: 'about', labelKey: 'nav.about', href: '/about' },
  { id: 'blog', labelKey: 'nav.blog', href: '/blogs' },
  { id: 'contact', labelKey: 'nav.contact', href: '/contact' },
];

const TECH_ITEMS_CONFIG = [
  {
    titleKey: 'nav.techItems.web.title',
    descKey: 'nav.techItems.web.description',
    icon: Globe,
    href: '/services/technology/website-development',
  },
  {
    titleKey: 'nav.techItems.software.title',
    descKey: 'nav.techItems.software.description',
    icon: Code,
    href: '/services/technology/software-development',
  },
  {
    titleKey: 'nav.techItems.mobile.title',
    descKey: 'nav.techItems.mobile.description',
    icon: Smartphone,
    href: '/services/technology/mobile-app-development',
  },
  {
    titleKey: 'nav.techItems.cloud.title',
    descKey: 'nav.techItems.cloud.description',
    icon: Cpu,
    href: '/services/technology/cloud-ai',
  },
  {
    titleKey: 'nav.techItems.marketing.title',
    descKey: 'nav.techItems.marketing.description',
    icon: TrendingUp,
    href: '/services/technology/digital-marketing',
  },
];

export default function Navbar() {
  const { t } = useTranslation();
  const LINKS = BASE_LINKS.map((l) => ({
    ...l,
    label: l.defaultLabel ? t(l.labelKey, { defaultValue: l.defaultLabel }) : t(l.labelKey),
  }));
  const TECH_ITEMS = TECH_ITEMS_CONFIG.map((item) => ({
    ...item,
    title: t(item.titleKey),
    description: t(item.descKey),
  }));
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mobileProfileOpen, setMobileProfileOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null);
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
    const handleOutside = (e: MouseEvent) => {
      if (desktopNavRef.current && !desktopNavRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setHoveredDropdown(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setHoveredDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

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

      const path = window.location.pathname;
      if (path === '/contact') current = 'contact';
      else if (path === '/projects') current = 'projects';
      else if (path === '/about') current = 'about';
      else if (path.startsWith('/blogs')) current = 'blog';
      else if (path === '/products') current = 'products';
      else if (path.startsWith('/services/engineering') || path === '/engineering') current = 'engineering';
      else if (path.startsWith('/services/technology')) current = 'technology';
      else if (path === '/services/labview-engineering' || path === '/labview-engineering' || path === '/labview-solutions') current = 'labview';
      else if (path.startsWith('/services/systems/plc-automation')) current = 'plc';
      else if (path.startsWith('/services/systems')) {
        const tabParam = new URLSearchParams(window.location.search).get('tab');
        if (tabParam === 'plc') current = 'plc';
        else if (tabParam === 'labview') current = 'labview';
        else current = 'labview-ai';
      }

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
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 flex items-center justify-between text-[13px] sm:text-[13.5px] font-medium tracking-wide">
          {/* Left: Contact Info */}
          <div className="flex items-center gap-6 sm:gap-7">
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

          {/* Right: Engineering Consultation & Language Selector */}
          <div className="flex items-center gap-5">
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
            'relative mx-2.5 sm:mx-6 md:mx-auto flex items-center justify-between px-3.5 sm:px-6 transition-all duration-300',
            scrolled
              ? 'max-w-[1440px] glass-strong py-2 md:py-1.5 border border-slate-200/80 rounded-2xl md:rounded-full shadow-md'
              : 'max-w-[1440px] bg-white/98 md:bg-transparent backdrop-blur-xl md:backdrop-blur-none border border-slate-200/90 md:border-transparent py-2.5 md:py-1 rounded-2xl md:rounded-full shadow-sm md:shadow-none'
          )}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            prefetch={true}
            className="flex items-center gap-2.5 sm:gap-3 transition-opacity hover:opacity-85 select-none shrink-0"
          >
            <Image
              src="/images/logo.png"
              alt="VEST Innovations Logo"
              width={44}
              height={44}
              className="h-[34px] w-[34px] sm:h-9 sm:w-9 lg:h-10 lg:w-10 object-contain rounded-lg shadow-sm"
              priority
            />
            <VestWordmark
              variant="navy"
              className="h-[22px] sm:h-[24px] lg:h-[26px] w-auto"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <ul ref={desktopNavRef} className="hidden lg:flex items-center gap-2.5 xl:gap-4 2xl:gap-6 text-[12px] xl:text-[13.5px] 2xl:text-[14.5px] font-semibold text-[var(--ink-soft)]">
            {LINKS.map((l) => {
              const hasDropdown = l.id === 'technology';
              const dropdownItems = TECH_ITEMS;
              const isDropdownOpen = openDropdown === l.id || hoveredDropdown === l.id;

              return (
                <li
                  key={l.id}
                  className={cn(hasDropdown ? "static group" : "relative")}
                  onMouseEnter={hasDropdown ? () => {
                    setHoveredDropdown(l.id);
                    if (openDropdown && openDropdown !== l.id) setOpenDropdown(null);
                  } : undefined}
                  onMouseLeave={hasDropdown ? () => setHoveredDropdown((prev) => (prev === l.id ? null : prev)) : undefined}
                >
                  {hasDropdown ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={isDropdownOpen}
                        aria-haspopup="true"
                        onClick={() => {
                          if (openDropdown === l.id) {
                            setOpenDropdown(null);
                            setHoveredDropdown(null);
                          } else {
                            setOpenDropdown(l.id);
                          }
                        }}
                        className={cn(
                          'nav-link transition-colors hover:text-[var(--ink)] whitespace-nowrap flex items-center gap-1.5 py-2 cursor-pointer',
                          (active === l.id || isDropdownOpen) && 'is-active text-[var(--ink)] font-bold'
                        )}
                      >
                        {l.label}
                        <ChevronDown className={cn("h-4 w-4 transition-transform duration-200 text-zinc-400", isDropdownOpen && "-rotate-180 text-[var(--ink)]")} />
                      </button>

                      {/* Mega Menu Dropdown */}
                      <div className={cn(
                        "absolute top-[calc(100%-10px)] pt-6 left-1/2 -translate-x-1/2 transition-all duration-300 w-[min(calc(100vw-2rem),900px)] z-50",
                        isDropdownOpen ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"
                      )}>
                        <div className="bg-white dark:bg-zinc-950 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-black/5 dark:border-white/10 p-5">

                          {/* Grid Items */}
                          <div className="grid grid-cols-3 gap-x-4 gap-y-3">
                            {dropdownItems.map((item, idx) => (
                              <Link
                                key={idx}
                                href={item.href}
                                prefetch={true}
                                onClick={() => {
                                  setOpenDropdown(null);
                                  setHoveredDropdown(null);
                                }}
                                className="flex items-start gap-3.5 p-3 rounded-[12px] hover:bg-black/5 dark:hover:bg-white/10 transition-colors group/item"
                              >
                                <div className="bg-white dark:bg-zinc-900 p-2.5 rounded-[10px] border border-black/5 dark:border-white/10 shadow-sm shrink-0 group-hover/item:border-black/10 dark:group-hover/item:border-white/20 transition-colors flex items-center justify-center">
                                  <item.icon className="w-5 h-5 text-zinc-700 dark:text-zinc-300 group-hover/item:text-black dark:group-hover/item:text-white transition-colors" />
                                </div>
                                <div className="mt-0.5">
                                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 text-[14px] mb-1 tracking-tight">
                                    {item.title}
                                  </h4>
                                  <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    {item.description}
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>

                        </div>
                      </div>
                    </>
                  ) : l.href ? (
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
              );
            })}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 ml-2 lg:ml-4">
            <Link
              href="/pricing"
              prefetch={true}
              className="whitespace-nowrap bg-transparent hover:bg-transparent text-[#0B2340] hover:text-[#E7651A] border-1.5 border-[#0B2340] hover:border-[#E7651A] px-5 xl:px-6 py-2.5 text-xs xl:text-sm font-extrabold uppercase tracking-[0.12em] rounded-none transition-all inline-flex items-center gap-2 text-center shadow-none active:scale-95 group"
            >
              <span>{t('nav.bookDemo')}</span>
              <ArrowUpRight className="size-3.5 text-[#0B2340] group-hover:text-[#E7651A] transition-colors" strokeWidth={2.5} />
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
                        className="h-8 w-8 object-contain rounded-lg"
                      />
                      <VestWordmark
                        variant="navy"
                        className="h-[20px] w-auto"
                      />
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
                    {LINKS.map((l) => {
                      const hasDropdown = l.id === 'technology';
                      const dropdownItems = TECH_ITEMS;
                      const isExpanded = expandedMobileMenu === l.id;

                      if (hasDropdown) {
                        return (
                          <div key={l.id} className="flex flex-col">
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() => setExpandedMobileMenu(isExpanded ? null : l.id)}
                              className="flex items-center justify-between w-full text-left py-1 group"
                            >
                              <span
                                className={cn(
                                  "text-[16px] font-extrabold uppercase tracking-tight transition-colors",
                                  (active === l.id || isExpanded) ? "text-[#E7651A]" : "text-neutral-900 group-hover:text-[#E7651A]"
                                )}
                              >
                                {l.label}
                              </span>
                              <span className="p-2 -mr-2 text-neutral-900 group-hover:text-[#E7651A] transition-colors flex items-center justify-center">
                                <svg
                                  className={cn(
                                    "w-2.5 h-2.5 transition-transform duration-200 fill-current",
                                    isExpanded ? "rotate-90 text-[#E7651A]" : "text-neutral-900"
                                  )}
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              </span>
                            </button>

                            {/* Accordion Submenu */}
                            {isExpanded && (
                              <div className="pl-3 py-1 flex flex-col gap-2 border-l-2 border-[#E7651A]/40 my-1.5 animate-in fade-in slide-in-from-top-1 duration-150">
                                {dropdownItems.map((item, idx) => (
                                  <Link
                                    key={idx}
                                    href={item.href}
                                    prefetch={true}
                                    onClick={() => setOpen(false)}
                                    className="text-[13.5px] font-semibold text-neutral-600 hover:text-[#E7651A] transition-colors py-1 flex items-center gap-2"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 shrink-0" />
                                    <span>{item.title}</span>
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      }

                      return (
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
                      );
                    })}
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
