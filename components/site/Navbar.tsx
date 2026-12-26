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
      {/* Top Utility Bar (All Screen Sizes: Merry Christmas Banner + Desktop Contact/Actions) */}
      <div
        className={cn(
          'relative block w-full bg-gradient-to-r from-[#071528] via-[#0D213F] to-[#071528] text-slate-200 border-b border-[#E6C27A]/25 transition-all duration-300 overflow-hidden',
          scrolled ? 'max-h-0 opacity-0 py-0 border-transparent pointer-events-none' : 'max-h-24 opacity-100 py-1.5 sm:py-2.5 lg:py-3.5'
        )}
      >
        {/* Festive Fairy Lights, Holly, Ornaments, Snowflakes & Golden Sparkles Backdrop */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* Left Draped Fairy Lights, Holly & Hanging Gold Ornament (kept clear of center text lane) */}
          <svg
            className="absolute left-0 top-0 h-full w-[110px] sm:w-[190px] lg:w-[280px] opacity-90 [mask-image:linear-gradient(to_right,black_72%,transparent)]"
            viewBox="0 0 280 64"
            fill="none"
            preserveAspectRatio="xMinYMid slice"
          >
            <defs>
              <radialGradient id="bulb-glow-l" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF7CC" stopOpacity="1" />
                <stop offset="45%" stopColor="#F5C451" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#F5C451" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Top corner curved wire */}
            <path d="M-4 2 Q52 22 118 4 T236 6" stroke="#B69148" strokeWidth="0.9" strokeOpacity="0.65" />
            {[
              [14, 9],
              [42, 13],
              [70, 12],
              [98, 7],
              [136, 4],
              [176, 8],
              [216, 6],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="7.5" fill="url(#bulb-glow-l)" />
                <ellipse cx={cx} cy={cy} rx="2.2" ry="3.1" fill="#FFF3B8" />
              </g>
            ))}
            {/* Bottom corner subtle garland + gold bauble + holly */}
            <path d="M-4 58 Q68 46 146 61" stroke="#B69148" strokeWidth="0.85" strokeOpacity="0.45" />
            <circle cx="34" cy="54" r="6" fill="url(#bulb-glow-l)" />
            <circle cx="34" cy="54" r="2" fill="#FFF3B8" />
            <circle cx="96" cy="55" r="5.5" fill="url(#bulb-glow-l)" />
            <circle cx="96" cy="55" r="1.8" fill="#FFF3B8" />
            {/* Small gold bauble tucked near outer corner */}
            <line x1="256" y1="0" x2="256" y2="12" stroke="#C8A252" strokeWidth="0.7" />
            <circle cx="256" cy="17" r="4.8" fill="#D4A64A" />
            <circle cx="254.5" cy="15.5" r="1.4" fill="#FFF3C4" fillOpacity="0.65" />
            {/* Left holly leaf + berries */}
            <path d="M2 27 C9 22, 17 25, 15 33 C8 35, 3 33, 2 27Z" fill="#1F6F43" />
            <path d="M6 34 C13 31, 19 37, 15 43 C8 42, 4 38, 6 34Z" fill="#185A35" />
            <circle cx="12" cy="32" r="2.1" fill="#DC2626" />
            <circle cx="16" cy="35" r="1.9" fill="#EF4444" />
            <circle cx="195" cy="48" r="1.3" fill="#FFFFFF" fillOpacity="0.32" />
            <circle cx="242" cy="42" r="1.5" fill="#FDE68A" fillOpacity="0.35" />
          </svg>

          {/* Right Draped Fairy Lights, Holly & Hanging Red Ornament */}
          <svg
            className="absolute right-0 top-0 h-full w-[110px] sm:w-[190px] lg:w-[280px] opacity-90 [mask-image:linear-gradient(to_left,black_72%,transparent)]"
            viewBox="0 0 280 64"
            fill="none"
            preserveAspectRatio="xMaxYMid slice"
          >
            <defs>
              <radialGradient id="bulb-glow-r" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF7CC" stopOpacity="1" />
                <stop offset="45%" stopColor="#F5C451" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#F5C451" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Top corner curved wire */}
            <path d="M44 6 Q162 4 218 14 T284 4" stroke="#B69148" strokeWidth="0.9" strokeOpacity="0.65" />
            {[
              [64, 6],
              [104, 8],
              [144, 5],
              [182, 8],
              [212, 12],
              [240, 12],
              [266, 8],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="7.5" fill="url(#bulb-glow-r)" />
                <ellipse cx={cx} cy={cy} rx="2.2" ry="3.1" fill="#FFF3B8" />
              </g>
            ))}
            {/* Bottom curved garland */}
            <path d="M134 61 Q212 46 284 58" stroke="#B69148" strokeWidth="0.85" strokeOpacity="0.45" />
            <circle cx="184" cy="55" r="5.5" fill="url(#bulb-glow-r)" />
            <circle cx="184" cy="55" r="1.8" fill="#FFF3B8" />
            <circle cx="246" cy="54" r="6" fill="url(#bulb-glow-r)" />
            <circle cx="246" cy="54" r="2" fill="#FFF3B8" />
            {/* Small red bauble tucked clear of text */}
            <line x1="24" y1="0" x2="24" y2="12" stroke="#C8A252" strokeWidth="0.7" />
            <circle cx="24" cy="17" r="4.6" fill="#B91C1C" />
            <circle cx="22.6" cy="15.6" r="1.3" fill="#FCA5A5" fillOpacity="0.65" />
            {/* Right holly leaf + berries */}
            <path d="M278 27 C271 22, 263 25, 265 33 C272 35, 277 33, 278 27Z" fill="#1F6F43" />
            <path d="M274 34 C267 31, 261 37, 265 43 C272 42, 276 38, 274 34Z" fill="#185A35" />
            <circle cx="268" cy="32" r="2.1" fill="#DC2626" />
            <circle cx="264" cy="35" r="1.9" fill="#EF4444" />
            <circle cx="85" cy="48" r="1.3" fill="#FFFFFF" fillOpacity="0.32" />
            <circle cx="42" cy="42" r="1.5" fill="#FDE68A" fillOpacity="0.35" />
          </svg>

          {/* Ambient Detailed Crystalline Snowflakes, Slender 4-Point Stars & Snow Bokeh */}
          <div className="block absolute inset-x-[4%] md:inset-x-[12%] lg:inset-x-[18%] inset-y-0">
            <svg className="w-full h-full" viewBox="0 0 720 64" fill="none" preserveAspectRatio="none">
              <g stroke="#DCE4F0" strokeOpacity="0.34" strokeWidth="0.9" strokeLinecap="round">
                {/* Snowflake 1 */}
                <g transform="translate(68 14)">
                  <path d="M0-9v18M-7.8-4.5l15.6 9M7.8-4.5l-15.6 9" />
                  <path d="M-2-6.5L0-4.5L2-6.5M-2 6.5L0 4.5L2 6.5M-6.6-1.8l2.5-.6-.5-2.5M6.6 1.8l-2.5.6.5 2.5M6.6-1.8l-2.5-.6.5-2.5M-6.6 1.8l2.5.6-.5 2.5" />
                </g>
                {/* Snowflake 2 */}
                <g transform="translate(278 50) scale(0.85)">
                  <path d="M0-9v18M-7.8-4.5l15.6 9M7.8-4.5l-15.6 9" />
                  <path d="M-2-6.5L0-4.5L2-6.5M-2 6.5L0 4.5L2 6.5" />
                </g>
                {/* Snowflake 3 */}
                <g transform="translate(465 13) scale(0.9)">
                  <path d="M0-9v18M-7.8-4.5l15.6 9M7.8-4.5l-15.6 9" />
                  <path d="M-2-6.5L0-4.5L2-6.5M-2 6.5L0 4.5L2 6.5" />
                </g>
                {/* Snowflake 4 */}
                <g transform="translate(636 49) scale(0.8)">
                  <path d="M0-9v18M-7.8-4.5l15.6 9M7.8-4.5l-15.6 9" />
                </g>
              </g>
              {/* Slender Golden 4-Point Sparkle Stars */}
              <path
                d="M172 6 L173.4 11.6 L179 13 L173.4 14.4 L172 20 L170.6 14.4 L165 13 L170.6 11.6 Z"
                fill="#F5D08A"
                className="festive-twinkle"
              />
              <path
                d="M368 44 L369.2 48.8 L374 50 L369.2 51.2 L368 56 L366.8 51.2 L362 50 L366.8 48.8 Z"
                fill="#F5D08A"
                className="festive-twinkle-delayed"
              />
              <path
                d="M558 7 L559.4 12.6 L565 14 L559.4 15.4 L558 21 L556.6 15.4 L551 14 L556.6 12.6 Z"
                fill="#F5D08A"
                className="festive-twinkle"
              />
              <circle cx="122" cy="48" r="1.4" fill="#FFFFFF" fillOpacity="0.26" />
              <circle cx="222" cy="18" r="1.2" fill="#FDE68A" fillOpacity="0.34" />
              <circle cx="412" cy="48" r="1.5" fill="#FFFFFF" fillOpacity="0.24" />
              <circle cx="596" cy="44" r="1.3" fill="#FDE68A" fillOpacity="0.32" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-2 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 text-[12px] sm:text-[13.5px] lg:text-[14px] font-medium tracking-wide">
          {/* Left: Contact Info (Desktop) */}
          <div className="hidden lg:flex items-center gap-6 sm:gap-7 shrink-0 rounded-full bg-[#071528]/55 px-3 py-1 backdrop-blur-[1px]">
            <a
              href="tel:+918886711810"
              className="flex items-center gap-2 text-slate-100 hover:text-white transition-colors group"
            >
              <Phone className="size-4 text-[#E7651A] group-hover:scale-110 transition-transform" />
              <span>+91-88867-11810</span>
            </a>
            <span className="w-px h-4 bg-white/20" />
            <a
              href="mailto:info@vestinnovations.com"
              className="flex items-center gap-2 text-slate-100 hover:text-white transition-colors group"
            >
              <Mail className="size-4 text-[#E7651A] group-hover:scale-110 transition-transform" />
              <span>info@vestinnovations.com</span>
            </a>
          </div>

          {/* Center: Running Holiday Ticker (Gold Santa + Only "MERRY CHRISTMAS" + Glowing Tree + Snowflakes/Stars) */}
          <div
            className="flex flex-1 min-w-0 mx-0 sm:mx-2 lg:mx-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
            aria-label="Merry Christmas"
          >
            <div className="navbar-utility-marquee flex items-center whitespace-nowrap">
              {[0, 1].map((loopIdx) => (
                <div key={loopIdx} className="flex items-center shrink-0" aria-hidden={loopIdx === 1}>
                  {Array.from({ length: 4 }).map((_, itemIdx) => (
                    <span
                      key={itemIdx}
                      className="inline-flex items-center gap-2 sm:gap-3.5 px-3 sm:px-5"
                    >
                      <Image
                        src="/images/santa-sleigh.png"
                        alt=""
                        width={48}
                        height={26}
                        className="h-5 sm:h-6 lg:h-[26px] w-auto object-contain shrink-0 drop-shadow-[0_1px_6px_rgba(230,194,122,0.3)]"
                      />
                      <span
                        className="text-[11px] min-[375px]:text-xs sm:text-sm lg:text-[15.5px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#E6C27A] drop-shadow-[0_1px_6px_rgba(230,194,122,0.3)]"
                        style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                      >
                        MERRY CHRISTMAS
                      </span>
                      <Image
                        src="/images/christmas-tree.png"
                        alt=""
                        width={32}
                        height={38}
                        className="h-6 sm:h-8 lg:h-9 w-auto object-contain shrink-0 drop-shadow-[0_2px_8px_rgba(245,208,138,0.32)]"
                      />
                      <svg
                        className="ml-0.5 sm:ml-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9D3E0]/80 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M12 2v20M4.93 6.5l14.14 11M19.07 6.5L4.93 17.5" />
                        <path d="M10 4l2 2 2-2M10 20l2-2 2 2M5 9l2.5-.5L8 6M19 15l-2.5.5L16 18M19 9l-2.5-.5L16 6M5 15l2.5.5L8 18" />
                      </svg>
                      <svg
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#F5D08A] shrink-0 festive-twinkle"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" />
                      </svg>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Engineering Consultation & Language Selector (Tablet & Desktop) */}
          <div className="hidden md:flex items-center gap-4 lg:gap-5 shrink-0 rounded-full bg-[#071528]/55 px-3 py-1 backdrop-blur-[1px]">
            <LanguageSwitcher variant="utility-dark" />
            <span className="w-px h-4 bg-white/20" />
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
            className="flex items-center gap-0.5 transition-opacity hover:opacity-85 select-none shrink-0"
          >
            <Image
              src="/images/navbar-christmas-logo.png"
              alt="VEST Innovations Logo"
              width={51}
              height={46}
              className="h-[34px] min-[375px]:h-[38px] w-auto sm:h-[42px] lg:h-[46px] object-contain"
              priority
            />
            <VestWordmark
              variant="navy"
              className="h-[20px] min-[375px]:h-[23px] sm:h-[26px] lg:h-[28px] w-auto"
            />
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
                      className="flex items-center gap-0.5 select-none"
                    >
                      <Image
                        src="/images/navbar-christmas-logo.png"
                        alt="VEST Innovations Logo"
                        width={40}
                        height={36}
                        className="h-9 w-auto object-contain"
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
