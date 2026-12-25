import { useEffect, useRef } from 'react';
import { clampParticleCount, MAX_ACTIVE_PARTICLES } from '../utils/portfolioLogic';

export interface BurstEventDetail {
  x: number;
  y: number;
  count?: number;
}

interface Petal {
  kind: 'ambient' | 'trail' | 'burst' | 'sparkle';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  alpha: number;
  life: number;
  decay: number;
  color: string;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  color: string;
  speed: number;
}

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

export const PETAL_BURST_EVENT = 'binoti:petal-burst';

export function dispatchPetalBurst(x: number, y: number, count = 10) {
  window.dispatchEvent(
    new CustomEvent<BurstEventDetail>(PETAL_BURST_EVENT, {
      detail: { x, y, count },
    })
  );
}

interface PetalCanvasProps {
  enabled: boolean;
}

export function PetalCanvas({ enabled }: PetalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const enabledRef = useRef(enabled);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: Petal[] = [];
    const ripples: Ripple[] = [];
    const trailPoints: TrailPoint[] = [];

    const addParticle = (p: Petal) => {
      if (particles.length >= MAX_ACTIVE_PARTICLES) {
        particles.shift();
      }
      particles.push(p);
    };

    const addTrailPoint = (x: number, y: number) => {
      trailPoints.push({ x, y, life: 1 });
      if (trailPoints.length > 14) {
        trailPoints.shift();
      }
    };

    const spawnAmbientPetal = (startY = -16) => {
      const allowed = clampParticleCount(particles.length, MAX_ACTIVE_PARTICLES);
      if (allowed <= 0) return;
      addParticle({
        kind: 'ambient',
        x: Math.random() * width,
        y: startY,
        vx: (Math.random() - 0.5) * 0.55,
        vy: 0.65 + Math.random() * 0.85,
        size: 5 + Math.random() * 4.5,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.03,
        alpha: 0.52 + Math.random() * 0.28,
        life: 1,
        decay: 0,
        color: Math.random() > 0.35 ? '#FFB7C5' : '#FFD9DF',
      });
    };

    // Seed gentle petals immediately on load
    const initialAmbient = width < 640 ? 9 : 14;
    for (let i = 0; i < initialAmbient; i++) {
      spawnAmbientPetal(Math.random() * height);
    }

    const spawnTrailPetal = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i++) {
        addParticle({
          kind: 'trail',
          x: x + (Math.random() - 0.5) * 16,
          y: y + (Math.random() - 0.5) * 16,
          vx: (Math.random() - 0.5) * 1.4,
          vy: 0.85 + Math.random() * 1.15,
          size: 4.5 + Math.random() * 3.5,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.1,
          alpha: 0.92,
          life: 1,
          decay: 0.021,
          color: Math.random() > 0.35 ? '#FFB7C5' : '#F48FB1',
        });
      }
    };

    const spawnRipple = (x: number, y: number) => {
      if (ripples.length > 8) ripples.shift();
      ripples.push({
        x,
        y,
        radius: 6,
        alpha: 0.68,
        color: '194, 24, 91',
        speed: 2.2,
      });
      ripples.push({
        x,
        y,
        radius: 12,
        alpha: 0.6,
        color: '255, 183, 197',
        speed: 3.0,
      });
    };

    const spawnBurst = (x: number, y: number, count = 10) => {
      if (!enabledRef.current || prefersReduced) return;
      spawnRipple(x, y);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / Math.max(count, 1) + (Math.random() - 0.5) * 0.3;
        const speed = 2.3 + Math.random() * 2.5;
        const isSparkle = i % 3 === 0;
        addParticle({
          kind: isSparkle ? 'sparkle' : 'burst',
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.55,
          size: isSparkle ? 3.2 : 5 + Math.random() * 3,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          alpha: 1,
          life: 1,
          decay: 0.026,
          color: isSparkle ? '#C2185B' : '#FFB7C5',
        });
      }
    };

    let lastMoveTime = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (!enabledRef.current || prefersReduced || e.pointerType === 'touch') return;
      addTrailPoint(e.clientX, e.clientY);
      const now = performance.now();
      if (now - lastMoveTime < 38) return;
      lastMoveTime = now;
      spawnTrailPetal(e.clientX, e.clientY, Math.random() > 0.55 ? 2 : 1);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!enabledRef.current || prefersReduced || e.pointerType === 'touch') return;
      spawnRipple(e.clientX, e.clientY);
      spawnTrailPetal(e.clientX, e.clientY, 4);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (!enabledRef.current || prefersReduced) return;
      const t = e.touches[0];
      if (!t) return;
      addTrailPoint(t.clientX, t.clientY);
      spawnRipple(t.clientX, t.clientY);
      spawnTrailPetal(t.clientX, t.clientY, 5);
    };

    let lastTouchMove = 0;
    const handleTouchMove = (e: TouchEvent) => {
      if (!enabledRef.current || prefersReduced) return;
      const t = e.touches[0];
      if (!t) return;
      addTrailPoint(t.clientX, t.clientY);
      const now = performance.now();
      if (now - lastTouchMove < 50) return;
      lastTouchMove = now;
      spawnTrailPetal(t.clientX, t.clientY, 2);
    };

    const handleBurstEvent = (e: Event) => {
      const custom = e as CustomEvent<BurstEventDetail>;
      if (!custom.detail) return;
      spawnBurst(custom.detail.x, custom.detail.y, custom.detail.count ?? 10);
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced) {
        ctx.clearRect(0, 0, width, height);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener(PETAL_BURST_EVENT, handleBurstEvent);
    motionQuery.addEventListener('change', handleMotionChange);

    const drawPetalShape = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = Math.max(0, p.alpha * p.life);
      ctx.fillStyle = p.color;

      if (p.kind === 'sparkle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(
          p.size * 0.9,
          -p.size * 0.5,
          p.size * 0.8,
          p.size * 0.8,
          0,
          p.size
        );
        ctx.bezierCurveTo(
          -p.size * 0.8,
          p.size * 0.8,
          -p.size * 0.9,
          -p.size * 0.5,
          0,
          -p.size
        );
        ctx.fill();
      }

      ctx.restore();
    };

    let frameId = 0;
    let frameTick = 0;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      if (enabledRef.current && !prefersReduced) {
        frameTick += 1;
        const maxAmbient = width < 640 ? 9 : 14;
        if (
          frameTick % 26 === 0 &&
          particles.filter((p) => p.kind === 'ambient').length < maxAmbient
        ) {
          spawnAmbientPetal(-16);
        }

        // Radial pink glow trail
        for (let i = trailPoints.length - 1; i >= 0; i--) {
          const tp = trailPoints[i];
          tp.life -= 0.055;
          if (tp.life <= 0) {
            trailPoints.splice(i, 1);
            continue;
          }
          const r = 18 * tp.life;
          const grad = ctx.createRadialGradient(tp.x, tp.y, 0, tp.x, tp.y, r);
          grad.addColorStop(0, `rgba(255, 183, 197, ${0.4 * tp.life})`);
          grad.addColorStop(0.6, `rgba(244, 143, 177, ${0.18 * tp.life})`);
          grad.addColorStop(1, 'rgba(255, 183, 197, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(tp.x, tp.y, r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Petals & burst sparkles
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.vRot;
          if (p.kind === 'ambient') {
            p.x += Math.sin(frameTick * 0.02 + i) * 0.25;
            if (p.y > height + 20) {
              particles.splice(i, 1);
              continue;
            }
          } else {
            p.vy += 0.03;
            p.life -= p.decay;
            if (p.life <= 0) {
              particles.splice(i, 1);
              continue;
            }
          }
          drawPetalShape(p);
        }

        // Dual-ring blossom ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          r.radius += r.speed;
          r.alpha -= 0.024;
          if (r.alpha <= 0) {
            ripples.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${r.color}, ${r.alpha})`;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        }

        frameId = window.requestAnimationFrame(tick);
      } else {
        frameId = 0;
      }
    };

    if (!prefersReduced && enabledRef.current) {
      frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener(PETAL_BURST_EVENT, handleBurstEvent);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="petal-canvas"
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-40"
    />
  );
}
