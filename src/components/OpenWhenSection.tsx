import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen, X } from 'lucide-react';
import { OpenWhenEnvelope } from '../data/birthdayContent';
import { birthdayContent } from '../data/birthdayContent';
import { DaisyFlower, FloralDivider, RoseBlossom } from './BotanicalMotifs';
import { SecretSpot } from './SecretMessageContext';

export function OpenWhenSection() {
  const { openWhenSection, scatteredNotes } = birthdayContent;
  const [activeEnvelope, setActiveEnvelope] = useState<OpenWhenEnvelope | null>(
    null,
  );
  const [openedIds, setOpenedIds] = useState<Record<number, boolean>>({});

  const openEnvelope = (env: OpenWhenEnvelope) => {
    setActiveEnvelope(env);
    setOpenedIds((prev) => ({ ...prev, [env.id]: true }));
  };

  useEffect(() => {
    if (!activeEnvelope) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEnvelope(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeEnvelope]);

  return (
    <section
      id="letters"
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
              {openWhenSection.eyebrow}
            </p>
            {/* Secret #9: tiny decorative envelope */}
            <SecretSpot id={9} variant="envelope" />
          </div>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#3F0D1B] sm:text-5xl">
            {openWhenSection.title}
          </h2>
          <FloralDivider />
          <p className="font-editorial text-xl italic text-[#72172E] sm:text-2xl">
            {openWhenSection.subtitle}
          </p>
          <p className="mt-3 font-hand text-2xl text-[#9B2240]">
            “{scatteredNotes[13]}”
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {openWhenSection.envelopes.map((env, idx) => {
            const isOpened = Boolean(openedIds[env.id]);
            return (
              <motion.button
                key={env.id}
                type="button"
                onClick={() => openEnvelope(env)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 5) * 0.06 }}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative flex min-h-[195px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#72172E]/25 bg-gradient-to-b from-[#FBF2EC] to-[#F4E3DC] p-5 text-left shadow-md transition-shadow hover:shadow-xl"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-20 border-b border-[#72172E]/20 bg-gradient-to-b from-[#FFF7F2]/85 to-transparent"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 82%)',
                  }}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-[#72172E]/75">
                    No. {String(env.id).padStart(2, '0')}
                  </span>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-transform duration-300 group-hover:scale-110 ${isOpened
                        ? 'border-[#B55B6A] bg-[#B55B6A] text-[#FFF7F2]'
                        : 'border-[#3F0D1B] bg-[#72172E] text-[#F2D5D8]'
                      }`}
                  >
                    {isOpened ? (
                      <MailOpen className="h-4 w-4" />
                    ) : (
                      <span className="font-serif text-sm">{env.sealText}</span>
                    )}
                  </span>
                </div>

                <div className="relative z-10 mt-6">
                  <p className="font-serif text-lg leading-snug font-semibold text-[#3F0D1B]">
                    {env.prompt}
                  </p>
                </div>

                <div className="relative z-10 mt-3 flex items-center justify-between text-[11px] font-medium tracking-wider text-[#72172E]/80 uppercase">
                  <span>{isOpened ? 'Read again' : 'Break seal'}</span>
                  <Heart className="h-3.5 w-3.5 fill-[#72172E]/45 text-[#72172E]" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeEnvelope && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeEnvelope.prompt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveEnvelope(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#2B0812]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.94, rotateX: 12 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="letter-paper relative w-full max-w-lg rounded-2xl border border-[#72172E]/35 p-7 text-[#3F0D1B] shadow-2xl sm:p-10"
            >
              <button
                type="button"
                onClick={() => setActiveEnvelope(null)}
                aria-label="Close letter"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#72172E]/25 bg-[#FFF7F2]/90 text-[#72172E] transition hover:bg-[#F2D5D8]/50"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#72172E]/10 px-3 py-1 text-xs font-medium tracking-wider text-[#72172E] uppercase">
                  <span>Letter No. {String(activeEnvelope.id).padStart(2, '0')}</span>
                </div>
                <DaisyFlower className="h-5 w-5" />
                <RoseBlossom className="h-5 w-5" />
              </div>

              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#3F0D1B]">
                {activeEnvelope.prompt}
              </h3>

              <p className="mt-5 font-hand text-2xl font-semibold text-[#72172E]">
                {activeEnvelope.salutation}
              </p>

              <p className="mt-3 font-editorial text-xl leading-relaxed text-[#3F0D1B]">
                {activeEnvelope.message}
              </p>

              <p className="mt-6 text-right font-hand text-2xl text-[#72172E]">
                — {activeEnvelope.closing} ♡
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
