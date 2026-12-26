'use client';

import React, { useLayoutEffect, useRef, type CSSProperties } from 'react';
import Link from 'next/link';

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,500;1,6..72,400&display=swap');`;

const IMG = {
  man: 'https://cdn.21st.dev/video-assets/user_301d0tM3ttjC11Mt7h14MfjnxiI/b67bebc2-a070-486b-9ef5-9a4a3fbb885c.webp',
  m: '/images/technology/web-api.jpg',
  n: '/images/technology/web-cloud.jpg',
  h: '/images/technology/web-apps.jpg',
};

const CARD_AVATARS = [
  '/images/technology/web-corporate.jpg',
  '/images/technology/web-b2b.jpg',
  '/images/technology/web-engineering.jpg',
];

const TRUST_AVATARS = [
  '/images/technology/web-seo.jpg',
  '/images/technology/web-cms.jpg',
  '/images/technology/web-ecommerce.jpg',
  '/images/technology/web-apps.jpg',
];

// The design is a fixed 1440x920 stage; it is scaled cleanly to the section width.
const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:calc(920px * var(--oh-s,1));overflow:hidden;background:#fbfaf7}
.oh .oh-stage{position:absolute;left:0;top:0;width:1440px;height:920px;transform:scale(var(--oh-s,1));transform-origin:0 0;font-family:var(--font-sans,Inter),system-ui,sans-serif;color:#111;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* headline (starts right below fixed site navbar) */
.oh .h1{left:0;right:0;top:52px;text-align:center;font-family:"Newsreader",Georgia,serif;color:#0B2340}
.oh .h1 .l1{display:block;font-weight:500;font-size:96px;line-height:86px;font-variation-settings:'opsz' 72;letter-spacing:-.055em;word-spacing:.06em}
.oh .h1 .l2{display:block;font-style:italic;font-weight:400;font-size:94px;line-height:86px;font-variation-settings:'opsz' 72;letter-spacing:-.05em;word-spacing:.06em;color:#E7651A}
.oh .sub{left:0;right:0;top:244px;text-align:center;font-size:16.5px;line-height:22.5px;color:#64748b;letter-spacing:-.01em}
.oh .btn{top:314px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:600;letter-spacing:-.015em;cursor:pointer;transition:transform .2s ease,box-shadow .2s ease}
.oh .btn svg{width:12px;height:12px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .go{left:532px;width:196px;background:#0B2340;color:#fff;box-shadow:0 10px 24px -12px rgba(11,35,64,.55)}
.oh .go:hover svg{transform:translateX(3px)}
.oh .watch{left:744px;width:170px;background:#fdfcfa;color:#0B2340;box-shadow:inset 0 0 0 1px #e2e8f0,0 6px 18px -12px rgba(0,0,0,.18)}
.oh .watch i{width:21px;height:21px;border-radius:50%;background:#E7651A;display:grid;place-items:center}
.oh .watch i svg{width:8px;height:8px;margin-left:1.5px}

/* centre: figure in its 3D orbit of panels */
.oh .scene{left:0;top:-50px;width:1440px;height:981px;perspective:1980px;perspective-origin:907px 747px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .man{position:absolute;left:359px;top:462px;width:720px;height:537px;max-width:none;transform:translateZ(0)}
.oh .ringwrap{position:absolute;left:729px;top:689px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(11,35,64,.14);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#efefed,#f8f8f7 42%,#e3e3e1);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(0,0,0,.04)}
.oh .pn.tile{background:#ccc center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(255,255,255,.75)}
.oh .pn.drk{background:linear-gradient(90deg,#0B2340,#475569 65%,#e2e8f0)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:#ebebe9!important;box-shadow:none}
.oh .pn i{position:absolute;left:18px;top:50%;width:32px;height:32px;margin-top:-16px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.oh .pn i svg{width:16px;height:16px}
.oh .pn .ico-img{position:absolute;left:13px;top:50%;width:48px;height:48px;margin-top:-24px;object-fit:contain;transform:perspective(220px) rotateY(-8deg) rotateX(4deg);filter:drop-shadow(0 8px 12px rgba(11,35,64,.22)) drop-shadow(0 2px 4px rgba(11,35,64,.14))}
.oh .pn b{position:absolute;left:66px;font-size:17px;font-weight:600;letter-spacing:-.025em;color:#0B2340;line-height:20px;white-space:nowrap}
.oh .pn small{position:absolute;left:66px;font-size:10.4px;color:#64748b;letter-spacing:-.005em;white-space:nowrap}
.oh .ic-g{background:linear-gradient(150deg,#ffd5b3,#E7651A)}.oh .ic-p{background:linear-gradient(150deg,#d2c3ff,#7c66dc)}.oh .ic-o{background:linear-gradient(150deg,#ffc996,#ff8c3a)}.oh .ic-b{background:linear-gradient(150deg,#b9d4ff,#1D79C5)}.oh .ic-k{background:linear-gradient(150deg,#ffc0d2,#ef6f98)}.oh .ic-t{background:linear-gradient(150deg,#a8f0de,#1d9f83)}
.oh .lines{left:0;top:-50px;width:1440px;height:981px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#cfcdc8;stroke-width:1.1}
.oh .lines .pulse{stroke:#E7651A;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.6s infinite both}
.oh .lines .pulse.r{animation-delay:4.4s}

/* floating cards */
.oh .card{position:absolute;border-radius:24px;background:#fdfdfc;box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px rgba(11,35,64,.06),0 22px 40px -22px rgba(11,35,64,.25)}
.oh .cardL{left:110px;top:214px;width:205px;height:197px;transform:rotate(-6deg)}
.oh .cardR{left:1132px;top:316px;width:194px;height:185px;transform:rotate(8deg);border-radius:22px}
.oh .cardL .wave{position:absolute;left:30px;top:31px;width:33px;height:33px;border-radius:50%;background:#FFF5EE;display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:#E7651A;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;font-size:17px;line-height:20.5px;font-weight:600;letter-spacing:-.025em;color:#0B2340}
.oh .card p{position:absolute;font-size:13px;line-height:17px;color:#64748b;letter-spacing:-.01em}
.oh .cardL h4{left:30px;top:83px}.oh .cardL p{left:30px;top:128px}
.oh .cardR h4{left:26px;top:81px}.oh .cardR p{left:26px;top:128px}
.oh .stack{position:absolute;left:26px;top:26px;display:flex}
.oh .stack i{width:30px;height:30px;border-radius:50%;background:#ccc center/cover;box-shadow:0 0 0 2px #fdfdfc;margin-right:-8px}
.oh .stack i.plus{background:#fff;display:grid;place-items:center;font-style:normal;font-size:17px;font-weight:400;color:#0B2340;box-shadow:0 4px 12px -4px rgba(0,0,0,.18),0 0 0 2px #fdfdfc}

/* badge */
.oh .badge{left:1265px;top:96px;width:90px;height:90px}
.oh .badge .orb{width:90px;height:90px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:var(--font-sans,Inter),sans-serif;font-size:8.4px;font-weight:700;letter-spacing:.18em;fill:#0B2340}
.oh .badge .star{position:absolute;left:30.5px;top:30.5px;width:29px;height:29px}

/* corners */
.oh .trusted{left:84px;top:687px;font-size:15.5px;line-height:19.5px;color:#475569;letter-spacing:-.01em}
.oh .avs{left:84px;top:743px;display:flex}
.oh .avs i{width:32px;height:32px;border-radius:50%;background:#bbb center/cover;box-shadow:0 0 0 2.5px #fbfaf7;margin-right:-8px}
.oh .avs i.plus{background:#fff;display:grid;place-items:center;font-style:normal;font-size:20px;font-weight:400;color:#0B2340;box-shadow:0 6px 16px -6px rgba(0,0,0,.22),0 0 0 2.5px #fbfaf7}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(12px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-head{from{opacity:0;transform:translateY(70px) scale(.96);filter:blur(14px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-16deg) translate(-30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(-6deg);filter:none}}
@keyframes oh-popR{from{opacity:0;transform:rotate(18deg) translate(30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(8deg);filter:none}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:-1.2deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:1.4deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.78) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .h1 .l1{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .15s both}
.oh .h1 .l2{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .3s both}
.oh .sub{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .48s both}
.oh .go{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .64s both}
.oh .watch{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .72s both}
.oh .man{animation:oh-head 1.5s cubic-bezier(.2,.8,.2,1) .35s both}
.oh .ringwrap{animation:oh-ringin 1.8s cubic-bezier(.2,.8,.2,1) .55s both}
.oh .st,.oh .path{animation:oh-facein 1.2s ease .75s both}
.oh .cardL{animation:oh-popL 1.1s cubic-bezier(.2,1.25,.35,1) .9s both}
.oh .cardR{animation:oh-popR 1.1s cubic-bezier(.2,1.25,.35,1) 1.05s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.4s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.3s cubic-bezier(.5,0,.2,1) 1.35s both}
.oh .badge{animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) .85s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 1.8s infinite}
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.1s both}
.oh .avs i{animation:oh-pop .6s cubic-bezier(.2,1.4,.4,1) both}
.oh .avs i:nth-child(1){animation-delay:1.2s}.oh .avs i:nth-child(2){animation-delay:1.28s}.oh .avs i:nth-child(3){animation-delay:1.36s}.oh .avs i:nth-child(4){animation-delay:1.44s}.oh .avs i:nth-child(5){animation-delay:1.54s}

.oh.still *,.oh.still *::before{animation:none!important}
.oh.still .lines .pulse{display:none}
`;

const CARD_BADGE_IMAGES: Record<IconKey, string> = {
  websites: '/images/technology/orbit-icon-websites.png',
  software: '/images/technology/orbit-icon-software.png',
  mobile: '/images/technology/orbit-icon-mobile.png',
  cloud: '/images/technology/orbit-icon-cloud-ai.png',
  api: '/images/technology/orbit-icon-api.png',
  growth: '/images/technology/orbit-icon-growth.png',
  seo: '/images/technology/orbit-icon-seo.png',
  mail: '/images/technology/orbit-icon-mail.png',
  aiapps: '/images/technology/orbit-icon-ai-apps.png',
  database: '/images/technology/orbit-icon-database.png',
  portals: '/images/technology/orbit-icon-customer-portals.png',
  vision: '/images/technology/orbit-icon-vision.png',
  automation: '/images/technology/orbit-icon-ai-automation.png',
  content: '/images/technology/orbit-icon-content-marketing.png',
  field: '/images/technology/orbit-icon-field-service.png',
};

type IconKey =
  | 'websites'
  | 'software'
  | 'mobile'
  | 'cloud'
  | 'api'
  | 'growth'
  | 'seo'
  | 'mail'
  | 'aiapps'
  | 'database'
  | 'portals'
  | 'vision'
  | 'automation'
  | 'content'
  | 'field';
type CardExtra = [string, string, string, IconKey, string?];
type Panel = [number, number, number, number, 'card' | 'tile' | 'glass' | 'drk', (CardExtra | 'm' | 'n' | 'h')?];

// 15 cards arranged symmetrically across 3 staggered vertical tiers (72° apart per tier) so every card is filled and zero cards overlap.
const P: Panel[] = [
  // Top Tier (y = -34)
  [-18, 35, -34, 82, 'card', ['ic-g', 'Websites', 'Corporate & B2B portals.', 'websites']],
  [54, 32, -34, 82, 'card', ['ic-t', 'Growth', 'SEO & analytics.', 'growth']],
  [126, 42, -34, 82, 'card', ['ic-o', 'Content Marketing', 'Engaging brand voice.', 'content']],
  [-162, 31, -34, 82, 'card', ['ic-g', 'SEO', 'Search rank & reach.', 'seo']],
  [-90, 34, -34, 82, 'card', ['ic-b', 'Cloud & AI', 'Scale globally.', 'cloud']],

  // Middle Tier (y = +58, staggered 36° between top/bottom columns)
  [18, 35, 58, 80, 'card', ['ic-p', 'Software', 'Custom enterprise apps.', 'software']],
  [90, 36, 58, 80, 'card', ['ic-o', 'Mobile', 'iOS & Android field apps.', 'mobile']],
  [162, 38, 58, 80, 'card', ['ic-b', 'AI Automation', 'Smart workflow agents.', 'automation']],
  [-126, 33, 58, 80, 'card', ['ic-k', 'Mail', 'Campaigns & inquiries.', 'mail']],
  [-54, 38, 58, 80, 'card', ['ic-b', 'AI Applications', 'Vision & smart systems.', 'aiapps']],

  // Bottom Tier (y = +148)
  [-18, 41, 148, 78, 'card', ['ic-b', 'Computer Vision', 'Automated optical QA.', 'vision']],
  [54, 42, 148, 78, 'card', ['ic-p', 'Database Systems', 'Distributed data storage.', 'database']],
  [126, 31, 148, 78, 'card', ['ic-k', 'APIs', 'ERP & PLC sync.', 'api']],
  [-162, 37, 148, 78, 'card', ['ic-t', 'Field Service', 'Offline-first mobile ops.', 'field']],
  [-90, 41, 148, 78, 'card', ['ic-o', 'Customer Portals', 'Direct client self-service.', 'portals']],
];

function inner(k: Panel[4], x: Panel[5], W: string, H: number) {
  if (k === 'card' && Array.isArray(x)) {
    const badgeImg = CARD_BADGE_IMAGES[x[3]];
    const visual = `<img class="ico-img" src="${badgeImg}" alt="${x[1]}" />`;
    const hz = x[4]
      ? `background:linear-gradient(90deg,rgba(251,251,250,.96) 38%,rgba(251,251,250,.3)),url(${IMG.h}) center/cover;`
      : '';
    return `<div class="pn glass" style="width:${W}px;height:${H}px;${hz}"><div class="ct">${visual}<b style="top:${H / 2 - 20}px">${x[1]}</b><small style="top:${H / 2 + 5}px">${x[2]}</small></div></div>`;
  }
  if (k === 'tile' && typeof x === 'string') {
    const src = IMG[x];
    const pos = x === 'n' ? '70% 100%' : '50% 40%';
    return `<div class="pn tile" style="width:${W}px;height:${H}px;background-image:url(${src});background-position:${pos}"></div>`;
  }
  return `<div class="pn ${k}" style="width:${W}px;height:${H}px"></div>`;
}

const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export interface OrbitHeroProps {
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryCta?: string;
  primaryHref?: string;
  secondaryCta?: string;
  secondaryHref?: string;
  ringSeconds?: number;
  className?: string;
}

export function OrbitHero({
  titleLine1 = 'Technology that drives',
  titleLine2 = 'business.',
  subtitle = 'Unified websites, custom enterprise software, mobile apps,\ncloud & AI systems — engineered for measurable growth.',
  primaryCta = 'Start your project',
  primaryHref = '/contact?topic=Technology%20Project',
  secondaryCta = 'Explore pillars',
  secondaryHref = '#website-development',
  ringSeconds = 46,
  className,
}: OrbitHeroProps) {
  const root = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) =>
      el.style.setProperty('--oh-s', String(e.contentRect.width / 1440))
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const rootEl = root.current;
    const spin = spinRef.current;
    if (!rootEl || !spin) return;
    if (navigator.webdriver || /[?&]still/.test(window.location.search)) {
      rootEl.classList.add('still');
    }
    const R = 339;
    const MAXSTEP = 3.4;
    const SPEED = 360 / ringSeconds;
    spin.innerHTML = '';
    spin.parentNode?.querySelector('.path')?.remove();
    const path = document.createElement('div');
    path.className = 'path';
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-52px) rotateX(90deg)`;
    spin.parentNode?.insertBefore(path, spin);

    const panels = P.map((p) => {
      const [phi, arc, y, H, k, extra] = p;
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const rad = Math.PI / 180;
      const W = R * arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;
      const el = document.createElement('div');
      let html = '';
      el.className = 'pnl';
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html += `<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)"><div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${inner(k, extra, W.toFixed(1), H)}</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });

    const place = (a: number) => {
      spin.style.transform = `rotateY(${a.toFixed(2)}deg)`;
      panels.forEach((p) => {
        const b = Math.cos(((p.phi + a) * Math.PI) / 180) < 0.02;
        if (b !== p.back) {
          p.back = b;
          p.el.classList.toggle('bk', b);
        }
      });
    };

    place(0);
    if (rootEl.classList.contains('still')) return () => path.remove();
    let raf = 0;
    const t0 = performance.now();
    const f = (now: number) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(f);
    };
    f(t0);
    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [ringSeconds]);

  const sub = subtitle.split('\n');
  return (
    <section ref={root} className={'oh' + (className ? ' ' + className : '')}>
      <style dangerouslySetInnerHTML={{ __html: FONTS + CSS }} />
      <div className="oh-stage">
        <h1 className="abs h1">
          <span className="l1">{titleLine1}</span>{' '}
          <span className="l2">{titleLine2}</span>
        </h1>
        <p className="abs sub">
          {sub.map((l, i) => (
            <span key={i}>
              {i > 0 && <br />}
              {l}
            </span>
          ))}
        </p>

        <Link href={primaryHref} className="abs btn go">
          {primaryCta} <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
        </Link>
        <Link href={secondaryHref} className="abs btn watch">
          <i>
            <svg viewBox="0 0 8 8">
              <path d="M1 .6v6.8L7 4z" fill="#fff" />
            </svg>
          </i>
          {secondaryCta}
        </Link>

        <svg className="abs lines" viewBox="0 0 1440 981">
          <path className="base" style={{ '--len': '240' } as CSSProperties} d="M219 446C219 520 262 598 420 612" />
          <path className="base" style={{ '--len': '230' } as CSSProperties} d="M1216 548C1214 604 1176 646 1016 662" />
          <path className="pulse" d="M219 446C219 520 262 598 420 612" />
          <path className="pulse r" d="M1216 548C1214 604 1176 646 1016 662" />
        </svg>

        <div className="abs scene">
          <div className="world">
            <img className="man" src={IMG.man} alt="VEST Technology Ecosystem" />
            <div className="ringwrap">
              <div className="orb">
                <div className="spin" ref={spinRef} />
              </div>
            </div>
          </div>
        </div>

        <div className="card cardL">
          <div className="float card" style={{ position: 'absolute', inset: 0, boxShadow: 'none', background: 'transparent' }}>
            <span className="wave">
              <b /><b /><b /><b /><b />
            </span>
            <h4>
              Turn strategy
              <br />
              into scale.
            </h4>
            <p>
              Web, software &amp;
              <br />
              cloud unified.
            </p>
          </div>
        </div>

        <div className="card cardR">
          <div className="float card" style={{ position: 'absolute', inset: 0, boxShadow: 'none', background: 'transparent' }}>
            <span className="stack">
              {CARD_AVATARS.map((a) => (
                <i key={a} style={{ backgroundImage: `url(${a})` }} />
              ))}
              <i className="plus">+</i>
            </span>
            <h4>
              Built across
              <br />
              all platforms.
            </h4>
            <p>
              350+ solutions
              <br />
              with 99% uptime.
            </p>
          </div>
        </div>

        <div className="abs badge">
          <svg className="orb" viewBox="0 0 90 90">
            <defs>
              <path id="oh-circ" d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" />
            </defs>
            <text>
              <textPath href="#oh-circ" startOffset="0" textLength="222">
                FIVE PILLARS • VEST TECH —
              </textPath>
            </text>
          </svg>
          <svg className="star" viewBox="-15 -15 30 30">
            <path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="#E7651A" />
          </svg>
        </div>

        <p className="abs trusted corner">
          Trusted across 30+
          <br />
          global industries.
        </p>
        <div className="abs avs">
          {TRUST_AVATARS.map((a) => (
            <i key={a} style={{ backgroundImage: `url(${a})` }} />
          ))}
          <i className="plus">+</i>
        </div>
      </div>
    </section>
  );
}

export default OrbitHero;
