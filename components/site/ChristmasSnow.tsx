'use client';

import { useEffect, useRef } from 'react';

type BranchSpec = [pos: number, len: number];
type FlakeKind = 'dot' | 'crystal' | 'blur';

interface Flake {
  kind: FlakeKind;
  size: number;
  image: HTMLCanvasElement;
  alpha: number;
  speed: number;
  x: number;
  y: number;
  angle: number;
  turn: number;
  phase: number;
}

/**
 * Draws one six-armed ice crystal sprite onto an offscreen canvas.
 */
function createCrystal(branches: BranchSpec[]): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  if (!g) return c;

  g.translate(64, 64);
  g.lineCap = 'round';

  const traceCrystal = () => {
    g.beginPath();
    for (let a = 0; a < 6; a++) {
      const angle = (a * Math.PI) / 3;
      const at = (r: number): [number, number] => [Math.cos(angle) * r, Math.sin(angle) * r];
      const [tipX, tipY] = at(58);
      g.moveTo(0, 0);
      g.lineTo(tipX, tipY);

      for (const [pos, len] of branches) {
        const [x, y] = at(pos);
        for (const side of [-1, 1] as const) {
          g.moveTo(x, y);
          g.lineTo(
            x + Math.cos(angle + side * 0.9) * len,
            y + Math.sin(angle + side * 0.9) * len
          );
        }
      }
    }
  };

  // Deep blue edge, mid-blue body, white highlight
  const layers: Array<[string, number]> = [
    ['#2f6395', 9],
    ['#86b9e4', 5.5],
    ['#f2f9ff', 1.8],
  ];
  for (const [color, width] of layers) {
    traceCrystal();
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
  }

  g.fillStyle = '#f2f9ff';
  g.beginPath();
  g.arc(0, 0, 7, 0, Math.PI * 2);
  g.fill();
  return c;
}

/**
 * Draws a soft out-of-focus snow fleck sprite onto an offscreen canvas.
 */
function createFleck(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  if (!g) return c;

  const fill = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  fill.addColorStop(0, 'rgba(190,218,245,1)');
  fill.addColorStop(0.55, 'rgba(130,175,220,0.7)');
  fill.addColorStop(1, 'rgba(130,175,220,0)');
  g.fillStyle = fill;
  g.fillRect(0, 0, 64, 64);
  return c;
}

/**
 * Full-screen subtle snowfall overlay with ice crystals, bokeh flecks, and snow dots.
 */
export default function ChristmasSnow() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const crystals = [
      createCrystal([
        [24, 14],
        [42, 12],
      ]),
      createCrystal([
        [34, 20],
        [48, 9],
      ]),
      createCrystal([
        [18, 9],
        [32, 15],
        [46, 9],
      ]),
    ];
    const dot = createFleck();

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = performance.now();

    const random = (min: number, max: number) => min + Math.random() * (max - min);

    const make = (kind: FlakeKind): Flake => {
      const size =
        kind === 'crystal' ? random(8, 18) : kind === 'blur' ? random(9, 20) : random(2, 5);
      return {
        kind,
        size,
        image: kind === 'crystal' ? crystals[Math.floor(Math.random() * crystals.length)] : dot,
        alpha:
          kind === 'crystal'
            ? random(0.75, 1)
            : kind === 'blur'
              ? random(0.15, 0.35)
              : random(0.5, 0.9),
        speed: 25 + size * 3,
        x: Math.random() * width,
        y: Math.random() * height,
        angle: random(0, 6.28),
        turn: random(-0.6, 0.6),
        phase: random(0, 6.28),
      };
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const many = (kind: FlakeKind, per: number) =>
        Array.from({ length: Math.round(width / per) }, () => make(kind));
      flakes = [...many('dot', 14), ...many('crystal', 45), ...many('blur', 110)];
    };

    const draw = (now: number) => {
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      const t = now / 1000;
      const wind = Math.sin(t * 0.2) * 20;

      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.y += f.speed * dt;
        f.x += (wind + Math.sin(t + f.phase) * 18) * dt;
        f.angle += f.turn * dt;
        if (f.y > height + f.size) {
          f.y = -f.size;
          f.x = Math.random() * width;
        }
        if (f.x > width + f.size) f.x = -f.size;
        if (f.x < -f.size) f.x = width + f.size;

        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.translate(f.x, f.y);
        ctx.rotate(f.angle);
        ctx.drawImage(f.image, -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
}
