'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import {
  Handshake,
  RefreshCw,
  Search,
  ShieldCheck,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import './process-card-unfold.css';

interface ProcessStep {
  title: string;
  desc: string;
  icon: LucideIcon;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Analyze',
    desc: 'Deep dive into your requirements, constraints, and long-term business goals.',
    icon: Search,
  },
  {
    title: 'Architect',
    desc: 'Design robust systems tailored specifically to your unique workflow and standards.',
    icon: Workflow,
  },
  {
    title: 'Automate',
    desc: 'Deploy, scale, and optimize operations for maximum efficiency and output.',
    icon: TrendingUp,
  },
  {
    title: 'Validate',
    desc: 'Rigorous testing, calibration, and compliance checks before every rollout.',
    icon: ShieldCheck,
  },
  {
    title: 'Collaborate',
    desc: 'Ongoing partnership, maintenance (AMC), and continuous technical support.',
    icon: Handshake,
  },
  {
    title: 'Evolve',
    desc: 'Your industry changes. Our digital solutions adapt and grow with you.',
    icon: RefreshCw,
  },
];

interface CardPose {
  x: number;
  y: number;
  w: number;
  h: number;
  ry: number;
  z: number;
}

const easeCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

const clamp01 = (t: number): number => Math.max(0, Math.min(1, t));

interface MeasuredLayout {
  W: number;
  H: number;
  slots: { x: number; y: number; w: number; h: number }[];
  poses: [CardPose, CardPose, CardPose][];
}

/**
 * Six-step scroll-driven process grid: frosted cards start as a layered 3D stack,
 * fan out into a flat row, and settle cleanly into the 2-column hairline grid as the user scrolls.
 */
export default function ProcessCardUnfold() {
  const stageRef = useRef<HTMLUListElement | null>(null);
  const rafRef = useRef<number>(0);
  const layoutRef = useRef<MeasuredLayout | null>(null);
  const isPlayingRef = useRef<boolean>(false);

  const reset = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    isPlayingRef.current = false;
    stage.classList.remove('pc-playing');
    stage.style.height = '';
    Array.from(stage.children).forEach((card) => {
      const el = card as HTMLElement;
      el.removeAttribute('style');
      el.querySelectorAll<HTMLElement>('.pc-full, .pc-face').forEach((inner) => {
        inner.removeAttribute('style');
      });
    });
  }, []);

  const measureLayout = useCallback((): MeasuredLayout | null => {
    reset();
    const stage = stageRef.current;
    if (!stage) return null;

    const cards = Array.from(stage.children) as HTMLElement[];
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    if (W <= 0 || H <= 0) return null;

    const slots = cards.map((c) => ({
      x: c.offsetLeft,
      y: c.offsetTop,
      w: c.offsetWidth,
      h: c.offsetHeight,
    }));

    const poses: [CardPose, CardPose, CardPose][] = cards.map((_, i) => {
      const narrow = W < 620;
      const cols = narrow ? 3 : 6;
      const gap = narrow ? 8 : 14;
      const rw = (W - gap * (cols - 1)) / cols;
      const rh = rw * 1.35;
      const rows = 6 / cols;
      const top = Math.max(0, Math.min(H, 640) / 2 - (rows * rh + (rows - 1) * gap) / 2);

      const row: CardPose = {
        x: (i % cols) * (rw + gap),
        y: top + Math.floor(i / cols) * (rh + gap),
        w: rw,
        h: rh,
        ry: 0,
        z: 0,
      };

      const sw = narrow ? W * 0.34 : W * 0.21;
      const sh = sw * 1.3;
      const mid = Math.min(H, 640) / 2;
      const stack: CardPose = {
        x: W * 0.04 + (i * (W * 0.92 - sw)) / 5,
        y: mid - sh / 2 + (2.5 - i) * sh * 0.1,
        w: sw,
        h: sh,
        ry: 42,
        z: -i * 45,
      };

      const s = slots[i];
      const grid: CardPose = { x: s.x, y: s.y, w: s.w, h: s.h, ry: 0, z: 0 };
      return [stack, row, grid];
    });

    const measured = { W, H, slots, poses };
    layoutRef.current = measured;
    return measured;
  }, [reset]);

  const renderAtScroll = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (isPlayingRef.current) reset();
      return;
    }

    const layout = layoutRef.current ?? measureLayout();
    if (!layout) return;

    const rect = stage.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const startY = vh * 0.92;
    const endY = vh * 0.24;
    const progress = clamp01((startY - rect.top) / Math.max(1, startY - endY));

    if (progress >= 0.999) {
      if (isPlayingRef.current) reset();
      return;
    }

    const cards = Array.from(stage.children) as HTMLElement[];
    if (!isPlayingRef.current) {
      isPlayingRef.current = true;
      stage.style.height = `${layout.H}px`;
      stage.classList.add('pc-playing');
      cards.forEach((c, i) => {
        const fullEl = c.querySelector<HTMLElement>('.pc-full');
        if (fullEl) fullEl.style.width = `${layout.slots[i].w}px`;
      });
    }

    // Map normalized scroll progress [0..1) so card 5 finishes b=1 cleanly at t=4.55
    const t = 0.55 + progress * 4.0;

    cards.forEach((c, i) => {
      const intro = clamp01((t - i * 0.09) / 0.6);
      const a = easeCubic(clamp01((t - 1.2 - i * 0.05) / 1.1)); // stack -> row
      const b = easeCubic(clamp01((t - 3.1 - i * 0.07) / 1.1)); // row -> grid

      const [s, r, g] = layout.poses[i];
      const v = (k: keyof CardPose) => mix(mix(s[k], r[k], a), g[k], b);

      c.style.width = `${v('w')}px`;
      c.style.height = `${v('h')}px`;
      c.style.transform = `translate3d(${v('x')}px,${v('y') + (1 - easeCubic(intro)) * 30}px,${v('z')}px) rotateY(${v('ry')}deg)`;
      c.style.opacity = `${intro}`;
      c.style.zIndex = `${6 - i}`;

      const glass = 1 - b;
      c.style.background = `linear-gradient(150deg,rgba(255,255,255,${mix(0.82, 1, b)}),rgba(${mix(255, 244, glass)},${mix(255, 238, glass)},${mix(255, 232, glass)},${mix(0.6, 1, b)}))`;
      c.style.borderColor = `rgba(214,205,196,${0.7 * glass})`;
      c.style.boxShadow = `0 18px 40px rgba(15,35,65,${0.11 * glass})`;

      const faceEl = c.querySelector<HTMLElement>('.pc-face');
      const fullEl = c.querySelector<HTMLElement>('.pc-full');
      if (faceEl) faceEl.style.opacity = `${1 - clamp01(b * 2.5)}`;
      if (fullEl) fullEl.style.opacity = `${clamp01((b - 0.6) / 0.4)}`;
    });
  }, [measureLayout, reset]);

  useEffect(() => {
    measureLayout();
    renderAtScroll();

    const scheduleRender = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(renderAtScroll);
    };

    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        measureLayout();
        scheduleRender();
      }
    };

    window.addEventListener('scroll', scheduleRender, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', scheduleRender);
      window.removeEventListener('resize', handleResize);
    };
  }, [measureLayout, renderAtScroll]);

  return (
    <div className="pc">
      <ul ref={stageRef} className="pc-stage">
        {PROCESS_STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <li key={step.title} className="pc-card">
              <div className="pc-full">
                <span className="pc-icon" aria-hidden="true">
                  <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
              <div className="pc-face" aria-hidden="true">
                <span className="pc-icon">
                  <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
                </span>
                <h3>{step.title}</h3>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
