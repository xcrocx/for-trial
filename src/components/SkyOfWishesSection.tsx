import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import { StarWish } from '../data/birthdayContent';
import { birthdayContent } from '../data/birthdayContent';
import { FloralDivider } from './BotanicalMotifs';
import { useSecretMessages } from './SecretMessageContext';

const BG_STARS = Array.from({ length: 42 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 98}%`,
  top: `${(i * 53 + 7) % 96}%`,
  size: i % 4 === 0 ? 3 : 2,
  duration: `${2.8 + (i % 5) * 0.7}s`,
  delay: `${(i % 6) * 0.45}s`,
}));

export function SkyOfWishesSection() {
  const { wishesSection, scatteredNotes } = birthdayContent;
  const { revealSecret } = useSecretMessages();
  const [activeWish, setActiveWish] = useState<StarWish>(wishesSection.wishes[0]);
  const [discoveredIds, setDiscoveredIds] = useState<Record<number, boolean>>({
    1: true,
  });

  const selectWish = (wish: StarWish) => {
    setActiveWish(wish);
    setDiscoveredIds((prev) => ({ ...prev, [wish.id]: true }));
  };

  const discoveredCount = Object.values(discoveredIds).filter(Boolean).length;

  return (
    <section
      id="wishes"
      aria-labelledby="sky-wishes-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#22060E] via-[#3F0D1B] to-[#2B0812] px-4 py-24 text-[#FFF7F2] sm:px-8 md:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {BG_STARS.map((s) => (
          <span
            key={s.id}
            style={
              {
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
                '--twinkle-duration': s.duration,
                '--twinkle-delay': s.delay,
              } as React.CSSProperties
            }
            className="animate-twinkle absolute rounded-full bg-[#FFF7F2]/75"
          />
        ))}
      </div>

      {/* Secret #11: Clickable Glowing Moon */}
      <motion.button
        type="button"
        onClick={() => revealSecret(11)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Tap the moon for a romantic secret message"
        title="Tap the moon ♡"
        className="group absolute top-8 right-6 z-20 h-20 w-20 cursor-pointer rounded-full bg-gradient-to-br from-[#FFF7F2] via-[#F2D5D8] to-[#D88A96]/85 opacity-95 shadow-[0_0_65px_rgba(216,138,150,0.65)] transition hover:ring-4 hover:ring-[#F3C969]/60 sm:top-12 sm:right-16 sm:h-28 sm:w-28"
      >
        <span className="sr-only">Secret moon message</span>
      </motion.button>

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#F2D5D8] uppercase">
            {wishesSection.eyebrow}
          </p>
          <h2
            id="sky-wishes-heading"
            className="mt-3 font-serif text-3xl font-semibold text-[#FFF7F2] sm:text-5xl"
          >
            {wishesSection.title}
          </h2>
          <FloralDivider dark />
          <p className="font-editorial text-xl italic text-[#F2D5D8] sm:text-2xl">
            {wishesSection.subtitle}
          </p>
          <p className="mt-3 text-xs tracking-widest text-[#F3C969] uppercase">
            {discoveredCount} / 19 stars lit
          </p>
        </motion.div>

        <div className="relative mt-12 hidden h-[400px] w-full rounded-3xl border border-[#F2D5D8]/15 bg-[#1B040A]/55 backdrop-blur-xs md:block">
          {wishesSection.wishes.map((star) => {
            const isActive = activeWish.id === star.id;
            const isLit = Boolean(discoveredIds[star.id]);
            const sizeClasses =
              star.size === 'lg'
                ? 'h-10 w-10'
                : star.size === 'md'
                  ? 'h-9 w-9'
                  : 'h-8 w-8';

            return (
              <motion.button
                key={star.id}
                type="button"
                onClick={() => selectWish(star)}
                aria-label={`Star wish ${star.id}: ${star.wish}`}
                aria-pressed={isActive}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.92 }}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  y: {
                    duration: 3 + (star.id % 3),
                    repeat: Infinity,
                    delay: star.delay,
                    ease: 'easeInOut',
                  },
                }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer flex items-center justify-center rounded-full transition-all ${sizeClasses} ${isActive
                    ? 'bg-[#F2D5D8]/25 ring-2 ring-[#F3C969] shadow-[0_0_24px_rgba(243,201,105,0.8)]'
                    : isLit
                      ? 'bg-white/10 shadow-[0_0_16px_rgba(255,247,242,0.45)]'
                      : 'hover:bg-white/15'
                  }`}
              >
                <Star
                  className={`h-4 w-4 transition-colors ${isActive
                      ? 'fill-[#F3C969] text-[#F3C969]'
                      : isLit
                        ? 'fill-[#FFF7F2] text-[#FFF7F2]'
                        : 'fill-[#F2D5D8]/55 text-[#F2D5D8]'
                    }`}
                />
                <span className="sr-only">Wish {star.id}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-5 gap-3 rounded-3xl border border-[#F2D5D8]/15 bg-[#1B040A]/55 p-4 md:hidden">
          {wishesSection.wishes.map((star) => {
            const isActive = activeWish.id === star.id;
            const isLit = Boolean(discoveredIds[star.id]);
            return (
              <button
                key={star.id}
                type="button"
                onClick={() => selectWish(star)}
                aria-label={`Star wish ${star.id}`}
                aria-pressed={isActive}
                className={`flex h-12 flex-col items-center justify-center rounded-2xl border transition ${isActive
                    ? 'border-[#F3C969] bg-[#F3C969]/18 shadow-[0_0_18px_rgba(243,201,105,0.45)]'
                    : isLit
                      ? 'border-white/20 bg-white/10'
                      : 'border-white/10 bg-white/5'
                  }`}
              >
                <Star
                  className={`h-4 w-4 ${isActive
                      ? 'fill-[#F3C969] text-[#F3C969]'
                      : isLit
                        ? 'fill-[#FFF7F2] text-[#FFF7F2]'
                        : 'text-[#F2D5D8]/70'
                    }`}
                />
                <span className="mt-0.5 text-[10px] text-[#F2D5D8]/85">
                  {star.id}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-8 max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWish.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl border border-[#F2D5D8]/30 bg-white/[0.08] px-6 py-7 text-center shadow-2xl backdrop-blur-md sm:px-10"
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.2em] text-[#F3C969] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Wish {String(activeWish.id).padStart(2, '0')} of 19</span>
              </div>
              <p className="mt-3 font-editorial text-2xl italic text-[#FFF7F2] sm:text-3xl">
                “{activeWish.wish}”
              </p>
            </motion.div>
          </AnimatePresence>

          <p className="mt-10 text-center font-editorial text-xl italic text-[#F2D5D8]/92 sm:text-2xl">
            {wishesSection.closingLine}
          </p>
          <p className="mt-3 text-center font-hand text-2xl text-[#F3C969]">
            “{scatteredNotes[12]}”
          </p>
        </div>
      </div>
    </section>
  );
}
