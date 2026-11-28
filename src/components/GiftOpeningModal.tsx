import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { DaisyFlower, RoseBlossom } from './BotanicalMotifs';

interface GiftOpeningModalProps {
  onEnterUniverse: () => void;
}

export function GiftOpeningModal({ onEnterUniverse }: GiftOpeningModalProps) {
  const { giftReveal } = birthdayContent;

  return (
    <section
      aria-label="Birthday reveal"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#2B0812] via-[#4A0F1F] to-[#2B0812] px-4 py-14 text-[#FFF7F2]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9B2240]/35 blur-[110px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center"
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#F2D5D8]/35 bg-white/10 px-5 py-1.5 text-xs font-semibold tracking-[0.25em] text-[#F2D5D8] uppercase backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#F3C969]" />
          {giftReveal.badge}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mt-5 font-serif text-4xl leading-tight font-semibold text-[#FFF7F2] sm:text-5xl md:text-6xl"
        >
          {giftReveal.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mt-3 font-editorial text-2xl italic text-[#F2D5D8] sm:text-3xl"
        >
          {giftReveal.subtitle}
        </motion.p>

        {/* Featured Polaroid Reveal with Daisy & Rose corners */}
        <motion.div
          initial={{ opacity: 0, rotate: -4, y: 18 }}
          animate={{ opacity: 1, rotate: -2, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          whileHover={{ rotate: 0, scale: 1.02 }}
          className="relative mt-8 w-64 rounded-sm bg-[#FFF7F2] p-3 pb-7 text-[#3F0D1B] polaroid-shadow-dark sm:w-72"
        >
          <DaisyFlower className="absolute -top-4 -left-4 h-9 w-9 drop-shadow-md" />
          <RoseBlossom className="absolute -right-4 -bottom-4 h-10 w-10 drop-shadow-md" />
          <div className="overflow-hidden bg-[#F9EDE7]">
            <img
              src={giftReveal.photo.src}
              alt={giftReveal.photo.alt}
              className="h-auto w-full object-contain"
            />
          </div>
          <p className="mt-3 font-hand text-xl text-[#72172E]">
            {giftReveal.photo.caption}
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={onEnterUniverse}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.55 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#FFF7F2] to-[#F2D5D8] px-8 py-4 text-sm font-semibold tracking-wider text-[#3F0D1B] shadow-2xl transition hover:brightness-105"
        >
          <span>{giftReveal.ctaLabel}</span>
          <ArrowRight className="h-4 w-4 text-[#72172E]" />
        </motion.button>
      </motion.div>
    </section>
  );
}
