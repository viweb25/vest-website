'use client';

import { useEffect, useRef } from 'react';

const COLORS = ['#e8641b', '#f4a300', '#0b4ea2', '#1d8fe1', '#d62878'] as const;
const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)];

interface Spark {
  x: number;
  y: number;
  color: string;
  vx: number;
  vy: number;
  life: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  color: string;
  speed: number;
  spin: number;
  turn: number;
}

const CSS = `
.ny-canvas { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 9999; }
.ny-canvas--contained { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 45; }
`;

function Celebration({ contained = false }: { contained?: boolean }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let sparks: Spark[] = [];
    let confetti: ConfettiPiece[] = [];
    let last = performance.now();
    let nextBurst = 0;

    const piece = (y: number): ConfettiPiece => ({
      x: Math.random() * width,
      y,
      color: pick(),
      speed: 35 + Math.random() * 55,
      spin: Math.random() * 6,
      turn: 2 + Math.random() * 4,
    });

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      const parent = canvas.parentElement;
      width = contained && parent ? parent.clientWidth : window.innerWidth;
      height = contained && parent ? parent.clientHeight : window.innerHeight;
      if (width <= 0 || height <= 0) return;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      confetti = Array.from({ length: Math.round(width / 28) }, () =>
        piece(Math.random() * height)
      );
    };

    const burst = () => {
      const x = width * (0.08 + Math.random() * 0.84);
      const y = height * (0.12 + Math.random() * 0.35);
      const color = pick();
      for (let i = 0; i < 60; i++) {
        const angle = (i / 60) * Math.PI * 2;
        const force = 60 + Math.random() * 130;
        sparks.push({
          x,
          y,
          color,
          vx: Math.cos(angle) * force,
          vy: Math.sin(angle) * force,
          life: 1,
        });
      }
    };

    const draw = (now: number) => {
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      ctx.clearRect(0, 0, width, height);

      if (now > nextBurst) {
        burst();
        nextBurst = now + 700 + Math.random() * 1100;
      }

      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      for (const s of sparks) {
        s.life -= dt * 0.65;
        s.vx *= 1 - 1.4 * dt;
        s.vy = s.vy * (1 - 1.4 * dt) + 70 * dt; // gravity
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.strokeStyle = s.color;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 0.09, s.y - s.vy * 0.09);
        ctx.stroke();
      }
      sparks = sparks.filter((s) => s.life > 0);

      ctx.globalAlpha = 0.85;
      for (const c of confetti) {
        c.y += c.speed * dt;
        c.spin += c.turn * dt;
        if (c.y > height + 10) Object.assign(c, piece(-10));
        ctx.save();
        ctx.translate(c.x + Math.sin(c.spin) * 10, c.y);
        ctx.rotate(c.spin / 2);
        ctx.fillStyle = c.color;
        ctx.fillRect(-4, -2.5 * Math.cos(c.spin), 8, 5 * Math.cos(c.spin));
        ctx.restore();
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    const parentEl = canvas.parentElement;
    const ro = contained && parentEl ? new ResizeObserver(resize) : null;
    if (ro && parentEl) ro.observe(parentEl);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      ro?.disconnect();
    };
  }, [contained]);

  return (
    <canvas
      ref={ref}
      className={contained ? 'ny-canvas--contained' : 'ny-canvas'}
      aria-hidden="true"
    />
  );
}

export default function NewYearDecor({ contained = false }: { contained?: boolean }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Celebration contained={contained} />
    </>
  );
}
