import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Mail, Sparkles, Star, X } from 'lucide-react';
import { SecretMessageItem } from '../data/birthdayContent';
import { birthdayContent } from '../data/birthdayContent';

interface SecretMessageContextValue {
  revealSecret: (id: number) => void;
  foundIds: Record<number, boolean>;
  foundCount: number;
  totalSecrets: number;
}

const SecretMessageContext = createContext<SecretMessageContextValue | null>(
  null,
);

export function useSecretMessages() {
  const ctx = useContext(SecretMessageContext);
  if (!ctx) {
    throw new Error(
      'useSecretMessages must be used inside SecretMessageProvider',
    );
  }
  return ctx;
}

export function SecretMessageProvider({ children }: { children: ReactNode }) {
  const [activeSecret, setActiveSecret] = useState<SecretMessageItem | null>(
    null,
  );
  const [foundIds, setFoundIds] = useState<Record<number, boolean>>({});

  const revealSecret = useCallback((id: number) => {
    const found = birthdayContent.secretMessages.find((s) => s.id === id);
    if (!found) return;
    setActiveSecret(found);
    setFoundIds((prev) => ({ ...prev, [id]: true }));
  }, []);

  useEffect(() => {
    if (!activeSecret) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveSecret(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeSecret]);

  const foundCount = Object.values(foundIds).filter(Boolean).length;
  const totalSecrets = birthdayContent.secretMessages.length;

  return (
    <SecretMessageContext.Provider
      value={{ revealSecret, foundIds, foundCount, totalSecrets }}
    >
      {children}

      {/* Floating Secret Discovery Pill (bottom-left) */}
      <div className="fixed bottom-4 left-4 z-[58] sm:bottom-6 sm:left-6">
        <div
          aria-live="polite"
          className="inline-flex items-center gap-2 rounded-full border border-[#72172E]/30 bg-[#FFF7F2]/92 px-3.5 py-2 text-xs font-medium text-[#72172E] shadow-lg backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#9B2240]" />
          <span>
            Secrets found: {foundCount}/{totalSecrets}
          </span>
        </div>
      </div>

      {/* Floating Secret Note Toast */}
      <AnimatePresence>
        {activeSecret && (
          <motion.div
            key={activeSecret.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-16 left-4 right-4 z-[85] mx-auto max-w-md rounded-2xl border border-[#F2D5D8]/40 bg-gradient-to-br from-[#3F0D1B] via-[#591124] to-[#2B0812] p-5 text-[#FFF7F2] shadow-2xl backdrop-blur-lg sm:bottom-20 sm:left-6 sm:right-auto"
          >
            <button
              type="button"
              onClick={() => setActiveSecret(null)}
              aria-label="Close secret message"
              className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-[#F2D5D8] transition hover:bg-white/20"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#F3C969] uppercase">
              <span>Secret #{String(activeSecret.id).padStart(2, '0')} of {totalSecrets}</span>
              <span>·</span>
              <span>{foundCount}/{totalSecrets} found</span>
            </div>

            <p className="mt-2.5 pr-6 font-hand text-2xl leading-snug text-[#FFF7F2]">
              “{activeSecret.message}”
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </SecretMessageContext.Provider>
  );
}

/**
 * Reusable small clickable secret trigger (tiny heart, star, or mini envelope).
 */
export function SecretSpot({
  id,
  variant = 'heart',
  dark = false,
  className = '',
}: {
  id: number;
  variant?: 'heart' | 'star' | 'envelope';
  dark?: boolean;
  className?: string;
}) {
  const { revealSecret, foundIds } = useSecretMessages();
  const isFound = Boolean(foundIds[id]);
  const meta = birthdayContent.secretMessages.find((s) => s.id === id);

  return (
    <motion.button
      type="button"
      onClick={() => revealSecret(id)}
      whileHover={{ scale: 1.2, rotate: [0, -8, 8, 0] }}
      whileTap={{ scale: 0.9 }}
      aria-label={meta ? `Open secret message: ${meta.label}` : `Open secret ${id}`}
      title="Psst... tap me!"
      className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-all ${isFound
          ? dark
            ? 'border-[#F3C969]/60 bg-[#F3C969]/20 text-[#F3C969]'
            : 'border-[#72172E]/50 bg-[#72172E] text-[#FFF7F2]'
          : dark
            ? 'border-[#F2D5D8]/30 bg-white/10 text-[#F2D5D8] hover:bg-white/20'
            : 'border-[#72172E]/25 bg-[#FFF7F2]/90 text-[#72172E] hover:bg-[#F2D5D8]/55'
        } ${className}`}
    >
      {variant === 'heart' && (
        <Heart className={`h-3.5 w-3.5 ${isFound ? 'fill-current' : ''}`} />
      )}
      {variant === 'star' && (
        <Star className={`h-3.5 w-3.5 ${isFound ? 'fill-current' : ''}`} />
      )}
      {variant === 'envelope' && <Mail className="h-3.5 w-3.5" />}
    </motion.button>
  );
}

/**
 * Subtle romantic Hinglish whisper strip placed naturally between sections.
 */
export function WhisperRibbon({
  note,
  dark = false,
  secretId,
  secretVariant = 'heart',
}: {
  note: string;
  dark?: boolean;
  secretId?: number;
  secretVariant?: 'heart' | 'star' | 'envelope';
}) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-3 px-4 py-5 text-center ${dark ? 'bg-[#2B0812] text-[#F2D5D8]' : 'bg-[#F9EDE7] text-[#72172E]'
        }`}
    >
      <span className="font-hand text-2xl sm:text-3xl">“{note}”</span>
      {secretId !== undefined && (
        <SecretSpot id={secretId} variant={secretVariant} dark={dark} />
      )}
    </div>
  );
}
