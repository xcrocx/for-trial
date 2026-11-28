import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { DaisyFlower, FloralDivider, RoseBlossom } from './BotanicalMotifs';
import { useSecretMessages } from './SecretMessageContext';

interface BirthdayCakeSectionProps {
  onWishMade?: () => void;
}

const CANDLES = Array.from({ length: 19 }, (_, i) => i);

export function BirthdayCakeSection({ onWishMade }: BirthdayCakeSectionProps) {
  const { cakeSection, scatteredNotes } = birthdayContent;
  const { revealSecret } = useSecretMessages();
  const [candlesLit, setCandlesLit] = useState(true);

  const blowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    onWishMade?.();
  };

  return (
    <section
      aria-labelledby="birthday-cake-heading"
      className="relative overflow-hidden bg-[#F9EDE7] px-4 py-20 text-[#3F0D1B] sm:px-8 md:py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#72172E] uppercase">
            {cakeSection.eyebrow}
          </p>
          <h2
            id="birthday-cake-heading"
            className="mt-3 font-serif text-3xl font-semibold text-[#3F0D1B] sm:text-5xl"
          >
            {cakeSection.title}
          </h2>
          <FloralDivider />
          <p className="font-editorial text-xl italic text-[#72172E] sm:text-2xl">
            {cakeSection.subtitle}
          </p>
          <p className="mt-2 font-hand text-2xl text-[#9B2240]">
            “{scatteredNotes[18]}”
          </p>
        </motion.div>

        {/* Illustrated Red Velvet Cake with 19 Candles (clickable cake reveals Secret #13) */}
        <div className="relative mt-14 flex w-full max-w-md flex-col items-center">
          <div className="relative z-10 -mb-2 flex flex-col items-center gap-1">
            <div className="flex items-end justify-center gap-2 sm:gap-2.5">
              {CANDLES.slice(0, 9).map((idx) => (
                <Candle key={idx} lit={candlesLit} delay={idx * 0.04} />
              ))}
            </div>
            <div className="flex items-end justify-center gap-2 sm:gap-2.5">
              {CANDLES.slice(9).map((idx) => (
                <Candle key={idx} lit={candlesLit} delay={idx * 0.04} />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => revealSecret(13)}
            aria-label="Tap the birthday cake for a funny secret message"
            title="Tap the cake!"
            className="group flex cursor-pointer flex-col items-center focus-visible:ring-2 focus-visible:ring-[#72172E]"
          >
            <div className="relative h-16 w-60 rounded-t-3xl border-2 border-[#72172E]/25 bg-gradient-to-b from-[#FFF7F2] to-[#F2D5D8] shadow-md transition-transform group-hover:scale-[1.01] sm:w-72">
              <div className="flex justify-around px-3">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-5 rounded-b-full bg-[#FFF7F2] shadow-xs"
                    style={{ height: i % 2 === 0 ? '18px' : '12px' }}
                  />
                ))}
              </div>
              <p className="mt-1 font-hand text-xl font-semibold text-[#72172E]">
                Happy 19th, Luv ♡
              </p>
            </div>

            <div className="relative flex h-20 w-72 items-center justify-center rounded-t-xl rounded-b-2xl border-2 border-[#3F0D1B]/25 bg-gradient-to-b from-[#9B2240] via-[#72172E] to-[#591124] shadow-lg transition-transform group-hover:scale-[1.01] sm:w-88">
              <div className="flex items-center gap-3 text-sm text-[#FFF7F2]/90">
                <DaisyFlower className="h-6 w-6" />
                <RoseBlossom className="h-6 w-6" outer="#F2D5D8" mid="#D88A96" inner="#FFF7F2" />
                <span className="font-serif font-semibold">19</span>
                <RoseBlossom className="h-6 w-6" outer="#F2D5D8" mid="#D88A96" inner="#FFF7F2" />
                <DaisyFlower className="h-6 w-6" petals="#F2D5D8" />
              </div>
            </div>
          </button>

          <div className="h-3.5 w-80 rounded-full bg-[#3F0D1B]/25 shadow-md sm:w-96" />
          <div className="h-5 w-24 rounded-b-xl bg-[#72172E]/35" />
        </div>

        <div className="mt-9 flex flex-col items-center gap-4">
          {candlesLit ? (
            <motion.button
              type="button"
              onClick={blowCandles}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#72172E] px-8 py-4 text-sm font-semibold tracking-wide text-[#FFF7F2] shadow-xl transition hover:bg-[#3F0D1B]"
            >
              <Flame className="h-4 w-4 text-[#F3C969]" />
              <span>{cakeSection.buttonLabel}</span>
            </motion.button>
          ) : (
            <button
              type="button"
              onClick={() => setCandlesLit(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#72172E]/30 bg-[#FFF7F2] px-5 py-2.5 text-xs font-medium text-[#72172E] transition hover:bg-[#F2D5D8]/40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{cakeSection.relightLabel}</span>
            </button>
          )}

          <AnimatePresence mode="wait">
            {!candlesLit && (
              <motion.div
                key="wish-message"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5 }}
                className="mt-2 max-w-lg rounded-2xl border border-[#72172E]/30 bg-[#FFF7F2] px-6 py-5 shadow-md"
              >
                <div className="mb-1 flex items-center justify-center gap-1.5 text-xs font-medium tracking-widest text-[#9B2240] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#F3C969]" />
                  <span>Wish sent to the universe</span>
                </div>
                <p className="font-editorial text-xl italic text-[#3F0D1B] sm:text-2xl">
                  “{cakeSection.wishGrantedMessage}”
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Candle({ lit, delay }: { lit: boolean; delay: number }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-5 w-3 items-end justify-center">
        {lit ? (
          <motion.div
            animate={{
              scale: [1, 1.15, 0.95, 1.1, 1],
              rotate: [-3, 3, -2, 2, 0],
            }}
            transition={{
              duration: 1.3,
              repeat: Infinity,
              delay,
              ease: 'easeInOut',
            }}
            className="h-4 w-2.5 rounded-full bg-gradient-to-t from-[#E87A54] via-[#F3C969] to-[#FFF7F2] shadow-[0_0_10px_rgba(243,201,105,0.95)]"
          />
        ) : (
          <motion.div
            initial={{ opacity: 0.7, y: 0, scale: 0.8 }}
            animate={{ opacity: 0, y: -14, scale: 1.4 }}
            transition={{ duration: 0.9, delay: delay * 0.6 }}
            className="h-2.5 w-1.5 rounded-full bg-[#72172E]/40 blur-[1px]"
          />
        )}
      </div>
      <div className="h-6 w-2 rounded-t-sm bg-gradient-to-b from-[#FFF7F2] via-[#F2D5D8] to-[#9B2240] ring-1 ring-[#72172E]/20 sm:h-7" />
    </div>
  );
}
