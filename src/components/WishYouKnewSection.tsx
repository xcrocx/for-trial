import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { FloralDivider } from './BotanicalMotifs';
import { SecretSpot } from './SecretMessageContext';

export function WishYouKnewSection() {
  const { wishYouKnew, scatteredNotes } = birthdayContent;

  return (
    <section
      aria-labelledby="wish-you-knew-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#2B0812] via-[#3F0D1B] to-[#2B0812] px-4 py-24 text-[#FFF7F2] sm:px-8 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#9B2240]/22 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2">
            <p className="text-xs font-medium tracking-[0.24em] text-[#F2D5D8] uppercase">
              {wishYouKnew.eyebrow}
            </p>
            {/* Secret #8 */}
            <SecretSpot id={8} variant="star" dark />
          </div>
          <h2
            id="wish-you-knew-heading"
            className="mt-3 font-serif text-3xl font-semibold text-[#FFF7F2] sm:text-5xl"
          >
            {wishYouKnew.title}
          </h2>
          <FloralDivider dark />
          <p className="font-editorial text-xl italic text-[#F2D5D8]/90 sm:text-2xl">
            {wishYouKnew.subtitle}
          </p>
          <p className="mt-3 font-hand text-2xl text-[#F3C969]">
            “{scatteredNotes[7]}”
          </p>
        </motion.div>

        <div className="mt-14 space-y-8">
          {wishYouKnew.cards.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="relative rounded-3xl border border-[#F2D5D8]/18 bg-white/[0.06] p-7 backdrop-blur-md transition-colors hover:border-[#F2D5D8]/40 sm:p-10"
            >
              <div className="flex items-center justify-between text-xs tracking-[0.22em] text-[#F2D5D8]/85">
                <span>{card.label}</span>
                <Heart className="h-3.5 w-3.5 fill-[#9B2240]/60 text-[#F2D5D8]" />
              </div>

              <h3 className="mt-4 font-serif text-xl font-semibold tracking-wide text-[#F2D5D8] sm:text-2xl">
                {card.title}
              </h3>

              <p className="mt-4 font-editorial text-xl leading-relaxed text-[#FFF7F2]/92 sm:text-2xl">
                {card.body}
              </p>

              {index < wishYouKnew.cards.length - 1 && (
                <div
                  aria-hidden="true"
                  className="mx-auto mt-8 h-px w-20 bg-gradient-to-r from-transparent via-[#F2D5D8]/40 to-transparent"
                />
              )}
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-center font-hand text-2xl text-[#F2D5D8]">
          “{scatteredNotes[19]}”
        </p>
      </div>
    </section>
  );
}
