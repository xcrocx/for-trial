import { useEffect, useRef } from 'react';

export interface ParticleBurstProps {
  trigger: number;
  variant?: 'celebration' | 'hearts';
  originY?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  shape: 'heart' | 'star' | 'petal';
  alpha: number;
  decay: number;
}

const COLORS = [
  '#72172E', // Wine red
  '#9B2240', // Velvet crimson
  '#D88A96', // Pink daisy
  '#F2D5D8', // Blush petal
  '#FFF7F2', // White daisy
  '#F3C969', // Daisy gold
];

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  const s = size * 0.6;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.4);
  ctx.bezierCurveTo(-s * 1.2, -s * 0.4, -s * 0.6, -s * 1.3, 0, -s * 0.5);
  ctx.bezierCurveTo(s * 0.6, -s * 1.3, s * 1.2, -s * 0.4, 0, s * 0.4);
  ctx.closePath();
  ctx.fill();
}

function drawStar(ctx: CanvasRenderingContext2D, size: number) {
  const spikes = 4;
  const outer = size * 0.7;
  const inner = size * 0.28;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (i * Math.PI) / spikes;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function drawPetal(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.55, size * 0.28, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function ParticleBurst({
  trigger,
  variant = 'celebration',
  originY = 0.5,
}: ParticleBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (trigger <= 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isMobile = width < 640;
    const count = isMobile ? 55 : 95;
    const cx = width / 2;
    const cy = height * originY;

    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = (isMobile ? 4 : 6) + Math.random() * 9;
      const shapes: Particle['shape'][] =
        variant === 'hearts'
          ? ['heart', 'heart', 'petal']
          : ['heart', 'star', 'petal'];
      return {
        x: cx + (Math.random() - 0.5) * 32,
        y: cy + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: 7 + Math.random() * 9,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        alpha: 1,
        decay: 0.009 + Math.random() * 0.008,
      };
    });

    let rafId = 0;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (const p of particles) {
        if (p.alpha <= 0.02) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.vx *= 0.985;
        p.rotation += p.vRot;
        p.alpha = Math.max(0, p.alpha - p.decay);

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'heart') {
          drawHeart(ctx, p.size);
        } else if (p.shape === 'star') {
          drawStar(ctx, p.size);
        } else {
          drawPetal(ctx, p.size);
        }
        ctx.restore();
      }

      if (alive) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [trigger, variant, originY]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] h-full w-full"
    />
  );
}
