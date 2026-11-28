import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Gift, Heart, Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { DaisyFlower, RoseBlossom } from './BotanicalMotifs';
import { SecretSpot, useSecretMessages } from './SecretMessageContext';

interface HeroSectionProps {
  onReplayReveal?: () => void;
}

export function HeroSection({ onReplayReveal }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const { hero } = birthdayContent;
  const { revealSecret } = useSecretMessages();

  const scrollToNext = () => {
    const next = document.getElementById('the-girl-herself');
    next?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="paper-texture relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#FFF7F2] px-4 pt-24 pb-14 text-[#3F0D1B] sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#F2D5D8]/60 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-[#72172E]/12 blur-[110px]"
      />

      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-28 left-[10%]"
          >
            <DaisyFlower className="h-8 w-8 opacity-85" />
          </motion.div>
          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-32 right-[12%]"
          >
            <RoseBlossom className="h-9 w-9 opacity-85" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute bottom-32 left-[14%]"
          >
            <DaisyFlower className="h-7 w-7 opacity-80" petals="#F2D5D8" />
          </motion.div>
        </div>
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:col-span-6 lg:text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#72172E]/25 bg-[#F9EDE7] px-4 py-1.5 text-xs font-medium tracking-widest text-[#72172E] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#9B2240]" />
            <span>{hero.eyebrow}</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl leading-[1.1] font-semibold text-[#3F0D1B] sm:text-6xl lg:text-7xl">
            {hero.heading}
          </h1>

          <p className="mt-5 font-editorial text-2xl italic text-[#72172E] sm:text-3xl">
            {hero.subheading}
          </p>

          <p className="mt-3 font-hand text-2xl text-[#9B2240]">
            “{birthdayContent.scatteredNotes[17]}”
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <button
              type="button"
              onClick={scrollToNext}
              className="inline-flex items-center gap-2 rounded-full bg-[#72172E] px-7 py-3.5 text-sm font-medium text-[#FFF7F2] shadow-lg transition hover:bg-[#3F0D1B]"
            >
              <Heart className="h-4 w-4 fill-[#F2D5D8] text-[#F2D5D8]" />
              <span>Begin Exploring</span>
            </button>

            {onReplayReveal && (
              <button
                type="button"
                onClick={onReplayReveal}
                className="inline-flex items-center gap-2 rounded-full border border-[#72172E]/30 bg-[#F9EDE7] px-5 py-3.5 text-sm font-medium text-[#72172E] transition hover:bg-[#F2D5D8]/45"
              >
                <Gift className="h-4 w-4" />
                <span>Rewatch Midnight Reveal</span>
              </button>
            )}

            {/* Secret #1: tiny clickable heart */}
            <SecretSpot id={1} variant="heart" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 1.5 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="relative mx-auto flex w-full max-w-sm justify-center lg:col-span-6"
        >
          {/* Sticky note 1 */}
          <motion.div
            whileHover={{ rotate: 0, scale: 1.04 }}
            className="absolute -top-6 -left-2 z-20 -rotate-4 rounded-lg border border-[#72172E]/25 bg-[#FFF7F2] px-3.5 py-2 shadow-md sm:-left-10"
          >
            <p className="font-hand text-lg font-semibold text-[#72172E]">
              {hero.stickyNotes[0]}
            </p>
          </motion.div>

          {/* Sticky note 2 */}
          <motion.div
            whileHover={{ rotate: 0, scale: 1.04 }}
            className="absolute -right-2 bottom-16 z-20 rotate-4 rounded-lg border border-[#72172E]/25 bg-[#3F0D1B] px-3.5 py-2 shadow-md sm:-right-12"
          >
            <p className="font-hand text-lg font-semibold text-[#FFF7F2]">
              {hero.stickyNotes[1]}
            </p>
          </motion.div>

          <motion.div
            whileHover={{ rotate: 0, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="group relative w-full rounded-sm bg-white p-3.5 pb-9 polaroid-shadow sm:p-4 sm:pb-11"
          >
            <div
              aria-hidden="true"
              className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-[#72172E]/75 backdrop-blur-xs"
            />
            {/* Secret #2: clickable Daisy */}
            <button
              type="button"
              onClick={() => revealSecret(2)}
              aria-label="Open secret daisy note"
              title="Tap the daisy ♡"
              className="absolute -right-4 -top-4 z-20 cursor-pointer rounded-full p-0.5 transition-transform hover:scale-115"
            >
              <DaisyFlower className="h-9 w-9 drop-shadow-sm" />
            </button>

            <RoseBlossom className="pointer-events-none absolute -bottom-4 -left-4 z-20 h-10 w-10 drop-shadow-sm" />

            <div className="relative overflow-hidden rounded-[2px] bg-[#F9EDE7]">
              <img
                src={hero.featuredPhoto.src}
                alt={hero.featuredPhoto.alt}
                className="h-auto w-full object-contain"
              />
              {hero.featuredPhoto.hiddenHoverNote && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-[#2B0812]/90 via-[#3F0D1B]/75 to-transparent p-3 pt-8 text-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-hand text-lg text-[#FFF7F2]">
                    {hero.featuredPhoto.hiddenHoverNote}
                  </p>
                </div>
              )}
            </div>
            <p className="mt-4 text-center font-hand text-2xl text-[#72172E]">
              {hero.featuredPhoto.caption}
            </p>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="relative z-10 mt-14 flex flex-col items-center gap-2 text-center text-sm text-[#72172E]/90 transition hover:text-[#3F0D1B]"
      >
        <span className="font-hand text-xl sm:text-2xl">{hero.scrollPrompt}</span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#72172E]/35 bg-[#F9EDE7]"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
}
