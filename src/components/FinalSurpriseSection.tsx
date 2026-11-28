import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Heart, Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { DaisyFlower, FloralDivider, RoseBlossom } from './BotanicalMotifs';
import { SecretSpot } from './SecretMessageContext';

interface FinalSurpriseSectionProps {
  onOpenBox: () => void;
  onHugBurst: () => void;
}

export function FinalSurpriseSection({
  onOpenBox,
  onHugBurst,
}: FinalSurpriseSectionProps) {
  const { finalSurprise } = birthdayContent;
  const [boxOpened, setBoxOpened] = useState(false);
  const [hugSent, setHugSent] = useState(false);

  const handleOpen = () => {
    if (boxOpened) return;
    setBoxOpened(true);
    onOpenBox();
  };

  const handleHug = () => {
    setHugSent(true);
    onHugBurst();
  };

  return (
    <section
      aria-labelledby="final-surprise-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#3F0D1B] via-[#2B0812] to-[#1A040B] px-4 py-24 text-[#FFF7F2] sm:px-8 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9B2240]/30 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="text-xs font-medium tracking-[0.22em] text-[#F2D5D8] uppercase">
          {finalSurprise.eyebrow}
        </p>
        <h2
          id="final-surprise-heading"
          className="mt-3 font-serif text-3xl font-semibold text-[#FFF7F2] sm:text-5xl"
        >
          {finalSurprise.teaser}
        </h2>
        <FloralDivider dark />

        <AnimatePresence mode="wait">
          {!boxOpened ? (
            <motion.div
              key="closed-gift"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mt-12 flex flex-col items-center"
            >
              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={{ scale: 1.06, rotate: [-1, 1, 0] }}
                whileTap={{ scale: 0.96 }}
                aria-label="Open final birthday surprise"
                className="group relative flex h-44 w-44 cursor-pointer flex-col items-center justify-center rounded-3xl border border-[#F2D5D8]/40 bg-gradient-to-br from-[#72172E] to-[#3F0D1B] shadow-2xl transition hover:border-[#F2D5D8]"
              >
                <Gift className="h-16 w-16 text-[#F2D5D8] transition-transform duration-300 group-hover:scale-110" />
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#FFF7F2] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#F3C969]" />
                  Open Me
                </span>
              </motion.button>
              <p className="mt-5 font-hand text-2xl text-[#F2D5D8]">
                {finalSurprise.boxHint}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="opened-gift"
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="mt-12 flex flex-col items-center"
            >
              <motion.div
                initial={{ rotate: -3 }}
                whileHover={{ rotate: 0, scale: 1.02 }}
                className="relative w-64 rounded-sm bg-[#FFF7F2] p-3 pb-7 text-[#3F0D1B] polaroid-shadow-dark sm:w-72"
              >
                <DaisyFlower className="absolute -top-4 -left-4 h-9 w-9 drop-shadow-md" />
                <RoseBlossom className="absolute -right-4 -bottom-4 h-10 w-10 drop-shadow-md" />
                <div className="overflow-hidden bg-[#F9EDE7]">
                  <img
                    src={finalSurprise.photo.src}
                    alt={finalSurprise.photo.alt}
                    className="h-auto w-full object-contain"
                  />
                </div>
                <p className="mt-3 font-hand text-xl text-[#72172E]">
                  {finalSurprise.photo.caption}
                </p>
              </motion.div>

              <blockquote className="mt-10 max-w-xl font-editorial text-2xl leading-relaxed italic text-[#F2D5D8] sm:text-3xl">
                “{finalSurprise.quote}”
              </blockquote>

              <h3 className="mt-7 font-serif text-3xl font-semibold text-[#FFF7F2] sm:text-4xl">
                {finalSurprise.headline}
              </h3>
              <p className="mt-2 text-base text-[#F2D5D8]/85 sm:text-lg">
                {finalSurprise.subline}
              </p>

              <motion.button
                type="button"
                onClick={handleHug}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FFF7F2] to-[#F2D5D8] px-8 py-4 text-sm font-semibold tracking-wider text-[#3F0D1B] shadow-2xl transition hover:brightness-105"
              >
                <Heart className="h-4 w-4 fill-[#72172E] text-[#72172E]" />
                <span>{finalSurprise.hugButton}</span>
              </motion.button>

              <AnimatePresence>
                {hugSent && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="mt-6 rounded-2xl border border-[#F2D5D8]/35 bg-white/10 px-6 py-4 backdrop-blur-md"
                  >
                    <p className="font-hand text-2xl text-[#F2D5D8] sm:text-3xl">
                      {finalSurprise.hugMessage} ❤️
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="mt-20 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-8 text-xs tracking-widest text-[#F2D5D8]/65 uppercase">
          <span>
            Made with all my heart for {birthdayContent.recipient.fullName} (
            {birthdayContent.recipient.nickname}) · 29 November 2026
          </span>
          {/* Secret #10: final secret heart */}
          <SecretSpot id={10} variant="heart" dark />
        </footer>
      </div>
    </section>
  );
}
