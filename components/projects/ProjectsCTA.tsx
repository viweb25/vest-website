'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const VERT_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAG_SHADER = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform float u_scale;

  vec2 rotate2D(vec2 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  }

  float neuroWeb(vec2 uv, float t) {
    vec2 p = uv;
    float accum = 0.0;
    vec2 n = vec2(0.0);
    for (int i = 0; i < 6; i++) {
      p = rotate2D(p, 1.15);
      n = rotate2D(n, 1.15);
      vec2 q = p * 1.35 + n * 0.6 + vec2(t * 0.24, -t * 0.18);
      float s = sin(q.x + sin(q.y * 1.15 + t * 0.18));
      accum += exp(-abs(s) * 4.0);
      n += cos(q);
      p *= 1.18;
    }
    return clamp(accum * 0.24, 0.0, 1.0);
  }

  void main() {
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 uv = (v_uv - 0.5) * aspect * (2.3 / max(u_scale, 0.2));
    float t = u_time * 0.75;

    float web1 = neuroWeb(uv, t);
    float web2 = neuroWeb(uv * 1.3 + vec2(1.9, -1.1), -t * 0.6);
    float intensity = clamp(web1 * 0.7 + web2 * 0.45, 0.0, 1.0);

    float midLine = smoothstep(0.24, 0.76, intensity);
    float hotCore = smoothstep(0.68, 0.98, intensity);

    vec3 backCol = vec3(0.18, 0.24, 0.34);
    vec3 midCol = vec3(0.08, 0.16, 0.28);

    vec3 rgb = mix(backCol, midCol, midLine);
    float alpha = clamp(0.015 + midLine * 0.14 + hotCore * 0.08, 0.0, 0.24);
    gl_FragColor = vec4(rgb * alpha, alpha);
  }
`;

function NeuroNoiseCanvas({ scale = 0.62, speed = 0.85 }: { scale?: number; speed?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
    });
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERT_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const scaleLoc = gl.getUniformLocation(program, 'u_scale');

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : canvas.clientWidth;
      const h = parent ? parent.clientHeight : canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (w > 0 && h > 0) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      if (canvas.width === 0 || canvas.height === 0) resize();
      const elapsed = ((now - start) / 1000) * speed;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(scaleLoc, scale);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [scale, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 block h-full w-full"
      style={{
        WebkitMaskImage:
          'linear-gradient(to right, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.55) 45%, black 88%)',
        maskImage:
          'linear-gradient(to right, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.55) 45%, black 88%)',
      }}
    />
  );
}

export default function ProjectsCTA() {
  return (
    <section className="relative w-full overflow-hidden border-y border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
      <NeuroNoiseCanvas scale={0.62} speed={0.85} />

      <div className="relative isolate mx-auto w-full max-w-[1440px] px-6 sm:px-8 lg:px-12 xl:px-14">
        <div className="max-w-2xl">
          <p className="text-balance text-base leading-relaxed text-[#536578] sm:text-xl lg:text-[1.25rem]/normal">
            Partner with VEST Innovations to engineer custom LabVIEW ATE systems,
            industrial automation, AI vision, and production-ready digital platforms.
          </p>
          <div className="mt-8 flex items-center">
            <Button
              asChild
              size="lg"
              className="rounded-lg border-[#0B2340] bg-[#0B2340] px-7 py-3.5 text-white hover:border-[#E7651A] hover:bg-[#E7651A] hover:text-white"
            >
              <Link href="/book" className="inline-flex items-center gap-2">
                Get Started
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
