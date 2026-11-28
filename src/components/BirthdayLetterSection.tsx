import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Feather } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { DaisyFlower, RoseBlossom } from './BotanicalMotifs';
import { SecretSpot } from './SecretMessageContext';

export function BirthdayLetterSection() {
  const { birthdayLetter, scatteredNotes } = birthdayContent;
  const total = birthdayLetter.paragraphs.length;
  const [revealedCount, setRevealedCount] = useState(total);
  const [isAnimatingReveal, setIsAnimatingReveal] = useState(false);

  useEffect(() => {
    if (!isAnimatingReveal) return;
    if (revealedCount >= total) {
      setIsAnimatingReveal(false);
      return;
    }

    const id = window.setTimeout(() => {
      setRevealedCount((c) => Math.min(total, c + 1));
    }, 520);
    return () => window.clearTimeout(id);
  }, [isAnimatingReveal, revealedCount, total]);

  const replayReveal = () => {
    setRevealedCount(1);
    setIsAnimatingReveal(true);
  };

  return (
    <section
      id="birthday-letter"
      aria-labelledby="birthday-letter-heading"
      className="paper-texture relative overflow-hidden bg-[#FFF7F2] px-4 py-24 text-[#3F0D1B] sm:px-8 md:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#72172E] uppercase">
            {birthdayLetter.eyebrow}
          </p>
          <h2
            id="birthday-letter-heading"
            className="mt-3 font-hand text-4xl font-bold text-[#72172E] sm:text-6xl"
          >
            {birthdayLetter.title}
          </h2>
          <p className="mt-2 font-hand text-2xl text-[#9B2240]">
            “{scatteredNotes[10]}”
          </p>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="letter-paper relative mt-10 rounded-2xl border border-[#72172E]/30 px-6 py-10 shadow-2xl sm:px-14 sm:py-14"
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#72172E]/20 pb-4">
            <div className="flex items-center gap-2">
              <RoseBlossom className="h-6 w-6" />
              <DaisyFlower className="h-5 w-5" />
              <span className="font-hand text-xl text-[#72172E]">
                {birthdayLetter.dateStamp}
              </span>
              {/* Secret #12 */}
              <SecretSpot id={12} variant="star" />
            </div>
            <div className="flex items-center gap-2">
              {revealedCount < total ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsAnimatingReveal(false);
                    setRevealedCount(total);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#72172E]/30 bg-[#FFF7F2] px-3 py-1 text-xs font-medium text-[#72172E] transition hover:bg-[#F2D5D8]/45"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Read all
                </button>
              ) : (
                <button
                  type="button"
                  onClick={replayReveal}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#72172E]/30 bg-[#FFF7F2] px-3 py-1 text-xs font-medium text-[#72172E] transition hover:bg-[#F2D5D8]/45"
                >
                  <Feather className="h-3.5 w-3.5" />
                  Animate letter
                </button>
              )}
            </div>
          </div>

          <div className="space-y-5 font-editorial text-xl leading-[1.78] text-[#3F0D1B] sm:text-[22px]">
            {birthdayLetter.paragraphs.slice(0, revealedCount).map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className={i === 0 ? 'font-hand text-3xl font-bold text-[#72172E]' : ''}
              >
                {para}
              </motion.p>
            ))}
          </div>

          {revealedCount >= total && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="mt-10 text-right font-hand text-3xl font-semibold text-[#72172E]"
            >
              {birthdayLetter.signature}
            </motion.p>
          )}
        </motion.article>
      </div>
    </section>
  );
}
