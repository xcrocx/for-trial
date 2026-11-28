import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Gift, Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { CountdownParts, formatCurrentIST } from '../utils/istTime';
import { DaisyFlower, RoseBlossom } from './BotanicalMotifs';

interface GiftLockScreenProps {
  countdown: CountdownParts;
  isUnwrapping: boolean;
  onManualUnwrap: () => void;
}

const AMBIENT_PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 94}%`,
  top: `${(i * 23 + 11) % 90}%`,
  delay: (i % 5) * 0.6,
  duration: 4 + (i % 4),
  symbol: i % 3 === 0 ? '✿' : i % 3 === 1 ? '✦' : '♡',
}));

export function GiftLockScreen({
  countdown,
  isUnwrapping,
  onManualUnwrap,
}: GiftLockScreenProps) {
  const prefersReduced = useReducedMotion();
  const [istClock, setIstClock] = useState(() => formatCurrentIST());

  useEffect(() => {
    const id = window.setInterval(() => {
      setIstClock(formatCurrentIST());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: String(countdown.days).padStart(2, '0') },
    { label: 'Hours', value: String(countdown.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(countdown.seconds).padStart(2, '0') },
  ];

  return (
    <section
      aria-label="Birthday countdown lock screen"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#2B0812] via-[#3F0D1B] to-[#591124] px-4 py-12 text-center text-[#FFF7F2]"
    >
      {/* Velvet wine ambient glow behind gift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9B2240]/45 blur-[110px]"
      />

      {/* Corner botanicals */}
      <div aria-hidden="true" className="pointer-events-none absolute top-6 left-6 hidden items-center gap-2 opacity-80 sm:flex">
        <DaisyFlower className="h-9 w-9" />
        <RoseBlossom className="h-10 w-10" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute right-6 bottom-6 hidden items-center gap-2 opacity-80 sm:flex">
        <RoseBlossom className="h-10 w-10" />
        <DaisyFlower className="h-9 w-9" petals="#F2D5D8" />
      </div>

      {/* Subtle floating floral/sparkle particles */}
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {AMBIENT_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              style={{ left: p.left, top: p.top }}
              animate={{ y: [0, -16, 0], opacity: [0.22, 0.72, 0.22] }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: 'easeInOut',
              }}
              className="absolute text-sm text-[#F2D5D8]/60 select-none"
            >
              {p.symbol}
            </motion.span>
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F2D5D8]/30 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-widest text-[#F2D5D8] uppercase backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#F3C969]" />
          <span>{birthdayContent.lockScreen.eyebrow}</span>
        </motion.div>

        {/* 3D-style Wine Red Velvet Gift Box */}
        <motion.div
          onClick={onManualUnwrap}
          role="button"
          tabIndex={0}
          aria-label="Tap to unwrap gift early"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onManualUnwrap();
            }
          }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{
            opacity: 1,
            scale: isUnwrapping ? 1.07 : 1,
            y: prefersReduced ? 0 : [0, -6, 0],
          }}
          transition={{
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            scale: { duration: 0.6 },
          }}
          className="relative my-4 flex cursor-pointer items-center justify-center transition-transform hover:scale-105 active:scale-95"
        >
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: countdown.isUnlocked || isUnwrapping ? [0.55, 1, 0.55] : 0.35,
              scale: countdown.isUnlocked || isUnwrapping ? [1, 1.18, 1] : 1,
            }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="absolute h-60 w-60 rounded-full bg-[#D88A96]/35 blur-2xl"
          />

          <div className="relative h-48 w-52 sm:h-56 sm:w-60 perspective-1200">
            {/* Ribbon Bow */}
            <motion.div
              animate={
                isUnwrapping
                  ? { y: -38, opacity: 0, scale: 0.8, rotate: -14 }
                  : { y: 0, opacity: 1, scale: 1, rotate: 0 }
              }
              transition={{ duration: 0.75, ease: 'easeInOut' }}
              className="relative z-30 mx-auto flex w-28 items-end justify-center"
            >
              <div className="h-9 w-12 -rotate-18 rounded-t-full rounded-bl-full border-4 border-[#FFF7F2]/85 bg-gradient-to-br from-[#F2D5D8] to-[#D88A96] shadow-md" />
              <div className="z-10 -mx-2 h-6 w-6 rounded-full border-2 border-[#FFF7F2] bg-[#F3C969] shadow-md" />
              <div className="h-9 w-12 rotate-18 rounded-t-full rounded-br-full border-4 border-[#FFF7F2]/85 bg-gradient-to-bl from-[#F2D5D8] to-[#D88A96] shadow-md" />
            </motion.div>

            {/* Box Lid */}
            <motion.div
              animate={
                isUnwrapping
                  ? { y: -64, rotateX: 35, rotateZ: -12, opacity: 0 }
                  : { y: 0, rotateX: 0, rotateZ: 0, opacity: 1 }
              }
              transition={{ duration: 0.85, delay: 0.25, ease: 'easeOut' }}
              className="relative z-20 mx-auto -mt-2 h-11 w-[104%] -translate-x-[2%] rounded-xl border border-[#F2D5D8]/35 bg-gradient-to-b from-[#9B2240] to-[#72172E] shadow-lg"
            >
              <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-b from-[#FFF7F2] to-[#F2D5D8]" />
              <div className="absolute inset-x-0 bottom-0 h-2 bg-black/20" />
            </motion.div>

            {/* Box Body */}
            <div className="relative z-10 mx-auto -mt-1 h-32 w-full overflow-hidden rounded-b-2xl border border-[#F2D5D8]/30 bg-gradient-to-br from-[#72172E] via-[#591124] to-[#3F0D1B] shadow-2xl sm:h-36">
              <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black/30 to-transparent" />
              {/* Vertical Satin Ribbon */}
              <motion.div
                animate={isUnwrapping ? { scaleY: 0, opacity: 0 } : { scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.55 }}
                className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 origin-top bg-gradient-to-b from-[#FFF7F2] via-[#F2D5D8] to-[#E5C0C6] shadow-inner"
              />
              {/* Horizontal Satin Ribbon */}
              <motion.div
                animate={isUnwrapping ? { scaleX: 0, opacity: 0 } : { scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.55 }}
                className="absolute inset-x-0 top-1/2 h-7 -translate-y-1/2 bg-gradient-to-r from-[#F2D5D8] via-[#FFF7F2] to-[#F2D5D8] opacity-95"
              />
              {/* Gift Tag with tiny daisy */}
              <div className="absolute right-3 bottom-3 flex rotate-[-6deg] items-center gap-1 rounded-lg border border-[#72172E]/30 bg-[#FFF7F2] px-2.5 py-1 shadow-md">
                <DaisyFlower className="h-4 w-4" />
                <p className="font-hand text-sm font-semibold text-[#72172E]">
                  For Deepa ♡
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-4 font-serif text-3xl leading-tight font-semibold text-[#FFF7F2] sm:text-4xl md:text-5xl"
        >
          {countdown.isUnlocked
            ? birthdayContent.lockScreen.unlockedHeading
            : birthdayContent.lockScreen.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-3 max-w-md font-editorial text-xl italic text-[#F2D5D8] sm:text-2xl"
        >
          {birthdayContent.lockScreen.subtext}
        </motion.p>

        {/* Live IST Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-8 grid w-full max-w-lg grid-cols-4 gap-2.5 sm:gap-4"
          role="timer"
          aria-live="off"
          aria-label="Countdown to Deepa's 19th birthday in IST"
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center justify-center rounded-2xl border border-[#F2D5D8]/25 bg-white/10 px-2 py-4 shadow-lg backdrop-blur-md sm:py-5"
            >
              <span className="font-serif text-3xl font-semibold tracking-tight text-[#FFF7F2] tabular-nums sm:text-5xl">
                {unit.value}
              </span>
              <span className="mt-1 text-[11px] font-medium tracking-widest text-[#F2D5D8]/85 uppercase sm:text-xs">
                {unit.label}
              </span>
            </div>
          ))}
        </motion.div>

        {countdown.isUnlocked ? (
          <motion.button
            type="button"
            onClick={onManualUnwrap}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FFF7F2] to-[#F2D5D8] px-8 py-4 text-sm font-semibold tracking-wider text-[#3F0D1B] shadow-2xl transition hover:brightness-105"
          >
            <Gift className="h-4 w-4 text-[#72172E]" />
            <span>{birthdayContent.lockScreen.unlockedButton}</span>
          </motion.button>
        ) : (
          <div className="mt-7 flex flex-col items-center gap-1 text-xs text-[#F2D5D8]/80">
            <p>{birthdayContent.lockScreen.timezoneNote}</p>
            <p className="font-mono text-[11px] opacity-80">IST now: {istClock}</p>
          </div>
        )}
      </div>
    </section>
  );
}
