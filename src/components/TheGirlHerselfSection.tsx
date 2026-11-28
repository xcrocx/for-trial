import { motion } from 'framer-motion';
import { birthdayContent } from '../data/birthdayContent';
import { FloralDivider } from './BotanicalMotifs';
import { SecretSpot, useSecretMessages } from './SecretMessageContext';

export function TheGirlHerselfSection() {
  const { theGirlHerself, scatteredNotes } = birthdayContent;
  const { revealSecret } = useSecretMessages();

  return (
    <section
      id="the-girl-herself"
      className="relative overflow-hidden bg-[#F9EDE7] px-4 py-20 text-[#3F0D1B] sm:px-8 md:py-28"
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
              {theGirlHerself.eyebrow}
            </p>
            {/* Secret #3: tiny star */}
            <SecretSpot id={3} variant="star" />
          </div>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#3F0D1B] sm:text-5xl">
            {theGirlHerself.title}
          </h2>
          <FloralDivider />
          <p className="font-editorial text-2xl italic text-[#72172E]">
            {theGirlHerself.subtitle}
          </p>

          {/* Scattered Hinglish notes strip */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <span className="rounded-full border border-[#72172E]/20 bg-[#FFF7F2] px-4 py-1.5 font-hand text-lg text-[#72172E] shadow-xs">
              “{scatteredNotes[1]}”
            </span>
            <span className="rounded-full border border-[#72172E]/20 bg-[#FFF7F2] px-4 py-1.5 font-hand text-lg text-[#72172E] shadow-xs">
              “{scatteredNotes[15]}”
            </span>
          </div>
        </motion.div>

        <div className="mt-14 columns-1 gap-7 space-y-7 sm:columns-2 lg:columns-3">
          {theGirlHerself.photos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              whileHover={{
                rotate: 0,
                scale: 1.03,
                y: -4,
                transition: { type: 'spring', stiffness: 280, damping: 18 },
              }}
              style={{ rotate: `${photo.rotation ?? 0}deg` }}
              onClick={index === 1 ? () => revealSecret(4) : undefined}
              className={`group relative break-inside-avoid rounded-sm bg-white p-3 pb-6 polaroid-shadow transition-shadow hover:shadow-2xl ${index === 1 ? 'cursor-pointer' : ''
                }`}
            >
              {index % 2 === 0 && (
                <div
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-1 bg-[#72172E]/70"
                />
              )}
              <div className="relative overflow-hidden bg-[#FFF7F2]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
                {photo.hiddenHoverNote && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-[#2B0812]/90 via-[#3F0D1B]/75 to-transparent p-3 pt-8 text-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="font-hand text-lg text-[#FFF7F2]">
                      {photo.hiddenHoverNote}
                    </p>
                  </div>
                )}
              </div>
              {photo.caption && (
                <figcaption className="mt-3.5 text-center font-hand text-xl text-[#72172E]">
                  {photo.caption}
                </figcaption>
              )}
              {index === 1 && (
                <p className="mt-1 text-center text-[10px] tracking-widest text-[#9B2240]/70 uppercase">
                  (tap this Polaroid for a secret!)
                </p>
              )}
            </motion.figure>
          ))}
        </div>

        {/* Playful bottom sticky notes */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <span className="-rotate-1 rounded-xl border border-[#72172E]/20 bg-[#FFF7F2] px-4 py-2 font-hand text-xl text-[#72172E] shadow-sm">
            “{scatteredNotes[2]}”
          </span>
          <span className="rotate-1 rounded-xl border border-[#72172E]/20 bg-[#FFF7F2] px-4 py-2 font-hand text-xl text-[#72172E] shadow-sm">
            “{scatteredNotes[16]}”
          </span>
        </div>
      </div>
    </section>
  );
}
