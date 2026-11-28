import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { FloralDivider } from './BotanicalMotifs';
import { SecretSpot } from './SecretMessageContext';

const CARD_ACCENTS = [
  'bg-[#FFF7F2] border-[#72172E]/25',
  'bg-[#F9EDE7] border-[#9B2240]/25',
  'bg-[#FDF3F4] border-[#D88A96]/55',
  'bg-[#FFF9F4] border-[#B55B6A]/35',
];

export function ReasonsSection() {
  const { reasonsSection, scatteredNotes } = birthdayContent;
  const [flippedIds, setFlippedIds] = useState<Record<number, boolean>>({});

  const flippedCount = Object.values(flippedIds).filter(Boolean).length;

  const toggleCard = (id: number) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAll = () => {
    const all: Record<number, boolean> = {};
    for (const r of reasonsSection.reasons) all[r.id] = true;
    setFlippedIds(all);
  };

  const resetAll = () => setFlippedIds({});

  return (
    <section
      id="reasons"
      className="paper-texture relative overflow-hidden bg-[#FFF7F2] px-4 py-20 text-[#3F0D1B] sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="flex items-center justify-center gap-2">
            <p className="text-xs font-medium tracking-[0.22em] text-[#72172E] uppercase">
              {reasonsSection.eyebrow}
            </p>
            {/* Secret #5: tiny heart */}
            <SecretSpot id={5} variant="heart" />
          </div>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#3F0D1B] sm:text-5xl">
            {reasonsSection.title}
          </h2>
          <FloralDivider />
          <p className="font-editorial text-xl italic text-[#72172E] sm:text-2xl">
            {reasonsSection.subtitle}
          </p>

          <p className="mt-4 font-hand text-2xl text-[#9B2240]">
            “{scatteredNotes[3]}”
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs">
            <span className="rounded-full border border-[#72172E]/25 bg-[#F9EDE7] px-3.5 py-1.5 font-medium text-[#72172E]">
              {flippedCount} / {reasonsSection.reasons.length} opened
            </span>
            {flippedCount < reasonsSection.reasons.length ? (
              <button
                type="button"
                onClick={revealAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#72172E]/30 px-3.5 py-1.5 font-medium text-[#72172E] transition hover:bg-[#F2D5D8]/45"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Flip all
              </button>
            ) : (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#72172E]/30 px-3.5 py-1.5 font-medium text-[#72172E] transition hover:bg-[#F2D5D8]/45"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset cards
              </button>
            )}
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {reasonsSection.reasons.map((item, idx) => {
            const isFlipped = Boolean(flippedIds[item.id]);
            const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
            const tilt = idx % 2 === 0 ? '-0.6deg' : '0.6deg';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
                style={{ rotate: isFlipped ? '0deg' : tilt }}
                className="perspective-1200 h-56 w-full"
              >
                <button
                  type="button"
                  onClick={() => toggleCard(item.id)}
                  aria-pressed={isFlipped}
                  aria-label={`${item.title}: ${isFlipped ? item.message : 'Click to reveal reason'}`}
                  className="preserve-3d relative h-full w-full cursor-pointer text-left transition-transform duration-600 ease-out focus-visible:ring-2 focus-visible:ring-[#D88A96]"
                  style={{
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  <div
                    className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border p-5 shadow-md transition-shadow hover:shadow-lg ${accent}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold tracking-widest text-[#72172E]/80">
                        #{String(item.id).padStart(2, '0')}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#72172E]/10 text-base text-[#72172E]"
                      >
                        {item.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#3F0D1B]">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-hand text-xl text-[#72172E]">
                        {item.frontHint}
                      </p>
                    </div>

                    <p className="text-[11px] font-medium tracking-wider text-[#9B2240]/75 uppercase">
                      Tap to flip ✿
                    </p>
                  </div>

                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#F2D5D8]/25 bg-gradient-to-br from-[#591124] via-[#3F0D1B] to-[#2B0812] p-5 text-[#FFF7F2] shadow-xl">
                    <div className="flex items-center justify-between text-xs text-[#F2D5D8]">
                      <span>Reason {item.id} of 19</span>
                      <span>{item.badge}</span>
                    </div>
                    <p className="font-editorial text-xl leading-snug italic text-[#FFF7F2]">
                      “{item.message}”
                    </p>
                    <span className="text-[11px] tracking-wider text-[#F2D5D8]/70 uppercase">
                      Tap to flip back
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto mt-10 max-w-3xl rounded-3xl border border-[#F2D5D8]/30 bg-gradient-to-br from-[#3F0D1B] via-[#72172E] to-[#3F0D1B] p-8 text-center text-[#FFF7F2] shadow-xl sm:p-10"
        >
          {/* Secret #6: decorative mini envelope */}
          <div className="mb-3 flex items-center justify-center gap-2">
            <p className="text-xs font-medium tracking-[0.22em] text-[#F2D5D8] uppercase">
              And one more thing...
            </p>
            <SecretSpot id={6} variant="envelope" dark />
          </div>
          <p className="font-editorial text-2xl leading-relaxed italic sm:text-3xl">
            “{reasonsSection.finalCard}”
          </p>
          <p className="mt-4 font-hand text-2xl text-[#F2D5D8]">
            “{scatteredNotes[6]}”
          </p>
        </motion.div>
      </div>
    </section>
  );
}
