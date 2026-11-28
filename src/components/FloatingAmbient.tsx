import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SparkleDot {
  id: number;
  x: number;
  y: number;
}

export function FloatingAmbient() {
  const prefersReduced = useReducedMotion();
  const [dots, setDots] = useState<SparkleDot[]>([]);

  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let idCounter = 0;
    let lastTime = 0;

    const handleMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTime < 55) return;
      lastTime = now;

      const id = ++idCounter;
      setDots((prev) => [...prev.slice(-10), { id, x: e.clientX, y: e.clientY }]);

      window.setTimeout(() => {
        setDots((prev) => prev.filter((d) => d.id !== id));
      }, 650);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[55] overflow-hidden">
      {dots.map((dot, idx) => (
        <motion.span
          key={dot.id}
          initial={{ opacity: 0.78, scale: 1, y: 0 }}
          animate={{ opacity: 0, scale: 0.3, y: -14 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          style={{ left: dot.x - 4, top: dot.y - 4 }}
          className={`fixed text-xs drop-shadow-sm select-none ${
            idx % 2 === 0 ? 'text-[#9B2240]' : 'text-[#F3C969]'
          }`}
        >
          {idx % 3 === 0 ? '✿' : '✦'}
        </motion.span>
      ))}
    </div>
  );
}
