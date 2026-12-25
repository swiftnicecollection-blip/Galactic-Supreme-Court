import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface StarfieldHandle {
  spawnBurst: (xRatio?: number, yRatio?: number, color?: string, count?: number) => void;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  speed: number;
  alpha: number;
  twinklePhase: number;
  layer: 1 | 2 | 3;
}

interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

const STAR_COUNT = 180;
const MAX_PARTICLES = 120;
const LENS_RADIUS = 125;

/**
 * Full-viewport parallax starfield canvas with subtle mouse gravitational lensing
 * and a zero-GC pooled radial particle ring buffer for Objection bursts.
 */
export const StarfieldCanvas = forwardRef<StarfieldHandle>(function StarfieldCanvas(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const cursorRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const poolIndexRef = useRef(0);
  const sizeRef = useRef({ width: 1440, height: 900 });

  useImperativeHandle(ref, () => ({
    spawnBurst: (xRatio = 0.5, yRatio = 0.45, color = '#00F0FF', count = 28) => {
      const pool = particlesRef.current;
      if (pool.length === 0) return;
      const { width, height } = sizeRef.current;
      const originX = width * xRatio;
      const originY = height * yRatio;

      for (let i = 0; i < count; i += 1) {
        const p = pool[poolIndexRef.current];
        poolIndexRef.current = (poolIndexRef.current + 1) % MAX_PARTICLES;

        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 150 + Math.random() * 340;
        p.active = true;
        p.x = originX;
        p.y = originY;
        p.vx = Math.cos(angle) * speed;
        p.vy = Math.sin(angle) * speed;
        p.size = 2.5 + Math.random() * 4;
        p.life = 0;
        p.maxLife = 0.45 + Math.random() * 0.38;
        p.color = color;
      }
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    // Pre-allocate pooled particles
    const pool: Particle[] = [];
    for (let i = 0; i < MAX_PARTICLES; i += 1) {
      pool.push({
        active: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        size: 3,
        life: 0,
        maxLife: 0.6,
        color: '#00F0FF',
      });
    }
    particlesRef.current = pool;

    const stars: Star[] = [];
    const initStars = (w: number, h: number) => {
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i += 1) {
        const layer: 1 | 2 | 3 = i % 5 === 0 ? 3 : i % 2 === 0 ? 2 : 1;
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          radius: layer === 3 ? 1.85 : layer === 2 ? 1.2 : 0.75,
          speed: layer === 3 ? 20 : layer === 2 ? 11 : 5,
          alpha: 0.35 + Math.random() * 0.6,
          twinklePhase: Math.random() * Math.PI * 2,
          layer,
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      sizeRef.current = { width: w, height: h };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (stars.length === 0) initStars(w, h);
    };

    resize();

    const handleMouseMove = (event: MouseEvent) => {
      cursorRef.current.x = event.clientX;
      cursorRef.current.y = event.clientY;
      cursorRef.current.active = true;
    };

    const handleMouseLeave = () => {
      cursorRef.current.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;
    let lastTime = performance.now();

    const draw = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(rawDt, 0.05);
      const { width, height } = sizeRef.current;

      ctx.clearRect(0, 0, width, height);

      // Subtle gravitational lensing halo near pointer
      const cursor = cursorRef.current;
      if (cursor.active && !prefersReducedMotion) {
        const halo = ctx.createRadialGradient(
          cursor.x,
          cursor.y,
          10,
          cursor.x,
          cursor.y,
          LENS_RADIUS,
        );
        halo.addColorStop(0, 'rgba(0, 240, 255, 0.05)');
        halo.addColorStop(0.55, 'rgba(125, 211, 252, 0.03)');
        halo.addColorStop(1, 'rgba(0, 240, 255, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cursor.x, cursor.y, LENS_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw parallax twinkling stars
      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];
        if (!prefersReducedMotion) {
          star.y += star.speed * dt;
          if (star.y > height + 4) {
            star.y = -4;
            star.x = Math.random() * width;
          }
          star.twinklePhase += dt * (1.2 + star.layer * 0.45);
        }

        let drawX = star.x;
        let drawY = star.y;

        if (cursor.active && !prefersReducedMotion) {
          const dx = star.x - cursor.x;
          const dy = star.y - cursor.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 4 && distSq < LENS_RADIUS * LENS_RADIUS) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / LENS_RADIUS) * (12 + star.layer * 5);
            drawX += (dx / dist) * force;
            drawY += (dy / dist) * force;
          }
        }

        const twinkle = prefersReducedMotion ? 1 : 0.72 + Math.sin(star.twinklePhase) * 0.28;
        ctx.fillStyle =
          star.layer === 3
            ? `rgba(186, 230, 253, ${star.alpha * twinkle})`
            : `rgba(241, 245, 249, ${star.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw burst particles in-place
      for (let i = 0; i < MAX_PARTICLES; i += 1) {
        const p = pool[i];
        if (!p.active) continue;
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.active = false;
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.94;
        p.vy *= 0.94;

        const alpha = 1 - p.life / p.maxLife;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="starfield-canvas"
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
});
