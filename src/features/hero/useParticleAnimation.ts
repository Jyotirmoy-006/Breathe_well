/**
 * @file useParticleAnimation.ts
 * @description Hook managing canvas particle animation frame loop and intersection visibility.
 */

'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

const MIN_PARTICLES = 15;
const MAX_PARTICLES = 100;
const PM25_DIVISOR = 3.5;

function initParticles(count: number, width: number, height: number): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: Math.random() * 0.3 + 0.1,
      size: Math.random() * 2 + 1,
      alpha: Math.random() * 0.4 + 0.2,
    });
  }
  return particles;
}

function updateAndDrawParticles(
  ctx: CanvasRenderingContext2D,
  particles: Particle[],
  w: number,
  h: number,
): void {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(160, 140, 120, 0.5)';
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = w;
    if (p.x > w) p.x = 0;
    if (p.y > h) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function syncCanvasSize(canvas: HTMLCanvasElement): { width: number; height: number } {
  const width = canvas.offsetWidth;
  const height = canvas.offsetHeight;
  canvas.width = width;
  canvas.height = height;
  return { width, height };
}

export function useParticleAnimation(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  pm25: number,
) {
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const { width, height } = syncCanvasSize(canvas);
    const count = Math.min(MAX_PARTICLES, Math.max(MIN_PARTICLES, Math.floor(pm25 / PM25_DIVISOR)));
    const particles = initParticles(count, width, height);
    let animId = 0;

    const render = (): void => {
      if (isVisibleRef.current && document.visibilityState !== 'hidden') {
        updateAndDrawParticles(ctx, particles, width, height);
      }
      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(([entry]) => {
        isVisibleRef.current = entry?.isIntersecting ?? false;
      });
      observer.observe(canvas);
    }

    return () => {
      cancelAnimationFrame(animId);
      observer?.disconnect();
    };
  }, [canvasRef, pm25]);
}
