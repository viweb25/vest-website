'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

const NY_SPLASH_CSS = `
.ny-hero-2027 {
  position: relative;
  width: min(94vw, 620px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: -14px;
  pointer-events: none;
  z-index: 20;
}
@media (min-width: 640px) {
  .ny-hero-2027 {
    margin-bottom: -24px;
  }
}
.ny-splash-bunting-top-left {
  animation: ny-bunting-in-left 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both;
}
.ny-splash-bunting-top-right {
  animation: ny-bunting-in-right 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;
}
.ny-splash-title-pop {
  animation: ny-zoom-pop 0.65s cubic-bezier(0.22, 1.35, 0.36, 1) 0.06s both;
}
.ny-splash-digits-pop {
  animation: ny-digits-pop 0.7s cubic-bezier(0.22, 1.32, 0.36, 1) 0.14s both;
}
@keyframes ny-bunting-in-left {
  0% { opacity: 0; transform: translate(-24px, -24px) scale(0.9); }
  100% { opacity: 1; transform: translate(0, 0) scale(1); }
}
@keyframes ny-bunting-in-right {
  0% { opacity: 0; transform: translate(24px, -24px) scale(0.9); }
  100% { opacity: 1; transform: translate(0, 0) scale(1); }
}
@keyframes ny-zoom-pop {
  0% { opacity: 0; transform: translateY(14px) scale(0.35); }
  75% { opacity: 1; transform: translateY(-1px) scale(1.04); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes ny-digits-pop {
  0% { opacity: 0; transform: translateY(18px) scale(0.28); }
  72% { opacity: 1; transform: translateY(-2px) scale(1.05); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .ny-splash-bunting-top-left, .ny-splash-bunting-top-right,
  .ny-splash-title-pop, .ny-splash-digits-pop {
    animation: none !important;
    opacity: 1 !important;
  }
}
`;

interface ScheduledRocket {
  launchAt: number;
  burstAt: number;
  startXRatio: number;
  startYRatio: number;
  targetXRatio: number;
  targetYRatio: number;
  radiusScale: number;
  rays: number;
  bursted: boolean;
}

interface TrailDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

interface BurstRay {
  originX: number;
  originY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  width: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  spin: number;
  vSpin: number;
  w: number;
  h: number;
  color: string;
  curly: boolean;
  startAt: number;
}

function SplashFireworksCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const rockets: ScheduledRocket[] = [
      {
        launchAt: 0.08,
        burstAt: 0.5,
        startXRatio: 0.16,
        startYRatio: 0.45,
        targetXRatio: 0.14,
        targetYRatio: 0.2,
        radiusScale: 1.25,
        rays: 165,
        bursted: false,
      },
      {
        launchAt: 0.1,
        burstAt: 0.55,
        startXRatio: 0.65,
        startYRatio: 0.42,
        targetXRatio: 0.67,
        targetYRatio: 0.17,
        radiusScale: 1.32,
        rays: 175,
        bursted: false,
      },
      {
        launchAt: 0.25,
        burstAt: 0.78,
        startXRatio: 0.78,
        startYRatio: 0.65,
        targetXRatio: 0.84,
        targetYRatio: 0.38,
        radiusScale: 1.1,
        rays: 145,
        bursted: false,
      },
      {
        launchAt: 0.3,
        burstAt: 0.82,
        startXRatio: 0.22,
        startYRatio: 0.62,
        targetXRatio: 0.18,
        targetYRatio: 0.4,
        radiusScale: 1.0,
        rays: 135,
        bursted: false,
      },
      {
        launchAt: 1.1,
        burstAt: 1.72,
        startXRatio: 0.82,
        startYRatio: 0.74,
        targetXRatio: 0.85,
        targetYRatio: 0.24,
        radiusScale: 1.22,
        rays: 165,
        bursted: false,
      },
      {
        launchAt: 1.3,
        burstAt: 1.92,
        startXRatio: 0.26,
        startYRatio: 0.72,
        targetXRatio: 0.22,
        targetYRatio: 0.24,
        radiusScale: 1.18,
        rays: 155,
        bursted: false,
      },
    ];

    const trails: TrailDot[] = [];
    const burstRays: BurstRay[] = [];
    const flashes: Array<{ x: number; y: number; r: number; life: number }> = [];

    const confettiColors = ['#0B2340', '#D8A438', '#F2CB68', '#153A66', '#5F6C7E'];
    const confetti: ConfettiPiece[] = Array.from({ length: 64 }, (_, i) => {
      const band = i % 3;
      const xRatio =
        band === 0
          ? 0.05 + Math.random() * 0.28
          : band === 1
            ? 0.66 + Math.random() * 0.28
            : 0.25 + Math.random() * 0.5;
      return {
        x: xRatio * width,
        y: (0.04 + Math.random() * 0.34) * height,
        vx: (Math.random() - 0.5) * 40,
        vy: 42 + Math.random() * 78,
        spin: Math.random() * Math.PI * 2,
        vSpin: (Math.random() - 0.5) * 7,
        w: 6 + Math.random() * 7,
        h: 3 + Math.random() * 3.8,
        color: confettiColors[i % confettiColors.length],
        curly: i % 5 === 0,
        startAt: 0.25 + (i / 64) * 1.2,
      };
    });

    const goldPalette = ['#FFF2B8', '#F5D06A', '#E0A935', '#FFE599'];

    const spawnBurst = (r: ScheduledRocket) => {
      const cx = r.targetXRatio * width;
      const cy = r.targetYRatio * height;
      const baseSpeed = Math.min(width, height) * 0.22 * r.radiusScale;
      flashes.push({ x: cx, y: cy, r: baseSpeed * 0.85, life: 1 });

      for (let i = 0; i < r.rays; i++) {
        const angle = (i / r.rays) * Math.PI * 2 + (Math.random() - 0.5) * 0.045;
        const tier = i % 4 === 0 ? 1 : i % 4 === 1 ? 0.78 : i % 4 === 2 ? 0.58 : 0.36;
        const speed = baseSpeed * tier * (0.88 + Math.random() * 0.26);
        burstRays.push({
          originX: cx,
          originY: cy,
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          maxLife: 1.45 + Math.random() * 0.7,
          color: goldPalette[i % goldPalette.length],
          width: i % 3 === 0 ? 2.3 : 1.5,
        });
      }
    };

    const startTime = performance.now();
    let lastTime = startTime;
    let rafId = 0;

    const frame = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const r of rockets) {
        if (elapsed >= r.launchAt && elapsed < r.burstAt) {
          const p = (elapsed - r.launchAt) / (r.burstAt - r.launchAt);
          const easeP = 1 - Math.pow(1 - p, 2);
          const rx = (r.startXRatio + (r.targetXRatio - r.startXRatio) * easeP) * width;
          const ry = (r.startYRatio + (r.targetYRatio - r.startYRatio) * easeP) * height;

          trails.push({
            x: rx + (Math.random() - 0.5) * 2,
            y: ry,
            vx: (Math.random() - 0.5) * 14,
            vy: 26 + Math.random() * 18,
            life: 1,
            maxLife: 0.45,
            size: 2 + Math.random() * 1.5,
          });

          const headGrad = ctx.createRadialGradient(rx, ry, 0, rx, ry, 14);
          headGrad.addColorStop(0, 'rgba(255, 250, 220, 0.98)');
          headGrad.addColorStop(0.45, 'rgba(232, 184, 68, 0.72)');
          headGrad.addColorStop(1, 'rgba(232, 184, 68, 0)');
          ctx.fillStyle = headGrad;
          ctx.beginPath();
          ctx.arc(rx, ry, 14, 0, Math.PI * 2);
          ctx.fill();
        } else if (elapsed >= r.burstAt && !r.bursted) {
          r.bursted = true;
          spawnBurst(r);
        }
      }

      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.life -= dt * 0.72;
        if (f.life <= 0) {
          flashes.splice(i, 1);
          continue;
        }
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, `rgba(255, 252, 232, ${0.78 * f.life})`);
        g.addColorStop(0.3, `rgba(250, 214, 108, ${0.42 * f.life})`);
        g.addColorStop(0.65, `rgba(229, 178, 58, ${0.16 * f.life})`);
        g.addColorStop(1, 'rgba(229, 178, 58, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = trails.length - 1; i >= 0; i--) {
        const t = trails[i];
        t.life -= dt / t.maxLife;
        if (t.life <= 0) {
          trails.splice(i, 1);
          continue;
        }
        t.x += t.vx * dt;
        t.y += t.vy * dt;
        ctx.globalAlpha = t.life * 0.85;
        ctx.fillStyle = '#E5B444';
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.size * t.life, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.lineCap = 'round';
      for (let i = burstRays.length - 1; i >= 0; i--) {
        const b = burstRays[i];
        b.life -= dt / b.maxLife;
        if (b.life <= 0) {
          burstRays.splice(i, 1);
          continue;
        }
        b.vx *= 1 - 1.38 * dt;
        b.vy = b.vy * (1 - 1.38 * dt) + 34 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;

        const tailX = b.originX + (b.x - b.originX) * 0.28;
        const tailY = b.originY + (b.y - b.originY) * 0.28;
        ctx.globalAlpha = Math.min(0.95, b.life * 1.15);
        ctx.strokeStyle = b.color;
        ctx.lineWidth = b.width;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      for (const c of confetti) {
        if (elapsed < c.startAt) continue;
        c.spin += c.vSpin * dt;
        c.x += (c.vx + Math.sin(c.spin * 0.7) * 18) * dt;
        c.y += c.vy * dt;
        if (c.y > height + 20) continue;

        ctx.save();
        ctx.globalAlpha = 0.92;
        ctx.translate(c.x, c.y);
        ctx.rotate(c.spin * 0.45);
        if (c.curly) {
          ctx.strokeStyle = c.color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-6, -4);
          ctx.quadraticCurveTo(4, 0, -5, 4);
          ctx.quadraticCurveTo(4, 8, -3, 12);
          ctx.stroke();
        } else {
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.w / 2, (-c.h / 2) * Math.cos(c.spin), c.w, Math.max(1.2, c.h * Math.cos(c.spin)));
        }
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      if (elapsed < 3.65) {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
    />
  );
}

export default function LogoSplash() {
  const [show, setShow] = useState<boolean>(true);
  const [isExiting, setIsExiting] = useState<boolean>(false);

  useEffect(() => {
    try {
      const alreadyShown = sessionStorage.getItem('vest_splash_shown');
      if (alreadyShown) {
        document.documentElement.dataset.vestSplash = 'done';
        document.body.style.overflow = '';
        setShow(false);
        return;
      }

      document.documentElement.dataset.vestSplash = 'active';
      setShow(true);
      document.body.style.overflow = 'hidden';

      const exitTimer = setTimeout(() => {
        try {
          sessionStorage.setItem('vest_splash_shown', 'true');
        } catch {
          // ignore storage errors
        }
        setIsExiting(true);
      }, 3000);

      const closeTimer = setTimeout(() => {
        document.documentElement.dataset.vestSplash = 'done';
        document.body.style.overflow = '';
        setShow(false);
      }, 3650);

      return () => {
        clearTimeout(exitTimer);
        clearTimeout(closeTimer);
        document.body.style.overflow = '';
      };
    } catch {
      document.documentElement.dataset.vestSplash = 'done';
      document.body.style.overflow = '';
      setShow(false);
    }
  }, []);

  const handleSkip = () => {
    try {
      sessionStorage.setItem('vest_splash_shown', 'true');
    } catch {
      // ignore storage errors
    }
    setIsExiting(true);
    setTimeout(() => {
      document.documentElement.dataset.vestSplash = 'done';
      document.body.style.overflow = '';
      setShow(false);
    }, 300);
  };

  if (!show) return null;

  return (
    <div
      onClick={handleSkip}
      className={`vest-splash-root fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-[#f4f1ec] cursor-pointer select-none transition-opacity duration-600 ease-out overflow-hidden ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="VEST Welcome Screen"
    >
      <style dangerouslySetInnerHTML={{ __html: NY_SPLASH_CSS }} />

      <SplashFireworksCanvas />

      <svg
        viewBox="0 0 280 120"
        className="ny-splash-bunting-top-left fixed top-0 left-0 w-[180px] sm:w-[270px] md:w-[320px] h-auto pointer-events-none z-[2]"
        aria-hidden="true"
      >
        <path d="M-8 10 Q135 82 276 2" fill="none" stroke="#C8932B" strokeWidth="2.2" />
        <polygon points="4,15 32,27 10,56" fill="#0B2340" />
        <polygon points="38,29 66,39 46,69" fill="#D8A743" />
        <polygon points="72,41 100,48 82,78" fill="#0B2340" />
        <polygon points="107,49 135,52 120,82" fill="#E3B958" />
        <polygon points="142,51 170,48 159,78" fill="#0B2340" />
        <polygon points="176,47 204,40 197,69" fill="#D8A743" />
        <polygon points="210,37 236,27 232,55" fill="#0B2340" />
        <polygon points="242,23 266,10 264,37" fill="#E3B958" />
      </svg>

      <svg
        viewBox="0 0 280 120"
        className="ny-splash-bunting-top-right fixed top-0 right-0 w-[180px] sm:w-[270px] md:w-[320px] h-auto pointer-events-none z-[2]"
        aria-hidden="true"
      >
        <path d="M288 10 Q145 82 4 2" fill="none" stroke="#C8932B" strokeWidth="2.2" />
        <polygon points="276,15 248,27 270,56" fill="#0B2340" />
        <polygon points="242,29 214,39 234,69" fill="#D8A743" />
        <polygon points="208,41 180,48 198,78" fill="#0B2340" />
        <polygon points="173,49 145,52 160,82" fill="#E3B958" />
        <polygon points="138,51 110,48 121,78" fill="#0B2340" />
        <polygon points="104,47 76,40 83,69" fill="#D8A743" />
        <polygon points="70,37 44,27 48,55" fill="#0B2340" />
        <polygon points="38,23 14,10 16,37" fill="#E3B958" />
      </svg>

      <div className="logo-splash-wrap logo-splash-play relative z-10">
        <div className="ny-hero-2027">
          <div className="ny-splash-title-pop flex flex-col items-center text-center mb-0.5">
            <span
              className="font-display font-black uppercase tracking-[0.08em] leading-none text-[clamp(24px,6vw,38px)]"
              style={{
                background: 'linear-gradient(180deg, #F4CE72 0%, #D4962A 55%, #A66E14 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              HAPPY
            </span>
            <span className="font-display font-black uppercase tracking-[0.05em] leading-[1.0] text-[#1A293D] text-[clamp(28px,6.8vw,44px)]">
              NEW YEAR
            </span>
          </div>

          <div className="ny-splash-digits-pop w-full flex items-center justify-center mt-1">
            <Image
              src="/images/new-year/new-year-2027.png"
              alt="Happy New Year 2027"
              width={1745}
              height={344}
              className="w-full h-auto object-contain mix-blend-multiply drop-shadow-[0_6px_14px_rgba(11,35,64,0.12)]"
              priority
            />
          </div>
        </div>

        <div className="logo-splash-stage">
          <svg
            viewBox="0 0 500 500"
            role="img"
            aria-label="Animated V logo"
            className="w-full h-full overflow-visible block"
          >
            <defs>
              <clipPath id="tileClip">
                <rect x="66" y="94" width="384" height="350" rx="26" />
              </clipPath>
              <linearGradient id="sheen" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset=".5" stopColor="#fff" stopOpacity=".55" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <filter id="blur">
                <feGaussianBlur stdDeviation="10" />
              </filter>
            </defs>

            <g className="logo-splash-logo">
              <rect
                className="logo-splash-shadow"
                x="58"
                y="94"
                width="400"
                height="378"
                rx="42"
                fill="#000"
                filter="url(#blur)"
                opacity=".22"
              />
              <g className="logo-splash-tile">
                <rect
                  x="48"
                  y="76"
                  width="420"
                  height="386"
                  rx="40"
                  fill="#FFFFFF"
                  stroke="#F56600"
                  strokeWidth="11"
                />
                <rect
                  x="66"
                  y="94"
                  width="384"
                  height="350"
                  rx="26"
                  fill="#F56600"
                />
              </g>
              <polygon
                className="logo-splash-left"
                points="92,134 176,134 251,334 224,400 184,400"
                fill="#032357"
              />
              <polygon
                className="logo-splash-right"
                points="402,24 440,24 271,400 233,400"
                fill="#032357"
              />
              <g clipPath="url(#tileClip)">
                <rect
                  className="logo-splash-shine"
                  x="66"
                  y="40"
                  width="90"
                  height="420"
                  fill="url(#sheen)"
                  transform="skewX(-20)"
                  style={{ transformBox: 'fill-box' }}
                />
              </g>
            </g>
          </svg>
        </div>
        <div className="logo-splash-brand">
          <div className="logo-splash-company">
            <span>VEST INNOVATIONS</span>
          </div>
          <p className="logo-splash-powered">
            <span className="logo-splash-pb">Powered by</span>{' '}
            <span className="logo-splash-vi">VI WebSync</span>
          </p>
        </div>
      </div>
    </div>
  );
}
