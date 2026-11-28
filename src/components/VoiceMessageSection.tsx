import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, Pause, Play, RotateCcw } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { RoseBlossom } from './BotanicalMotifs';
import { useSecretMessages } from './SecretMessageContext';

const WAVE_BARS = [24, 42, 65, 38, 80, 52, 92, 48, 72, 34, 62, 85, 44, 68, 36, 56, 76, 40, 58, 28];

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function VoiceMessageSection() {
  const { audio } = birthdayContent;
  const { revealSecret } = useSecretMessages();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(18);
  const [isPlaceholderAudio, setIsPlaceholderAudio] = useState(false);

  useEffect(() => {
    const el = new Audio(audio.voiceMessageSrc);
    audioRef.current = el;

    const onLoaded = () => {
      if (!Number.isFinite(el.duration) || el.duration < 2) {
        setIsPlaceholderAudio(true);
        setDuration(18);
      } else {
        setIsPlaceholderAudio(false);
        setDuration(el.duration);
      }
    };

    const onTimeUpdate = () => {
      if (!isPlaceholderAudio) {
        setProgress(el.currentTime);
      }
    };

    const onEnded = () => {
      setIsPlaying(false);
    };

    const onError = () => {
      setIsPlaceholderAudio(true);
      setDuration(18);
    };

    el.addEventListener('loadedmetadata', onLoaded);
    el.addEventListener('timeupdate', onTimeUpdate);
    el.addEventListener('ended', onEnded);
    el.addEventListener('error', onError);

    return () => {
      el.pause();
      el.removeEventListener('loadedmetadata', onLoaded);
      el.removeEventListener('timeupdate', onTimeUpdate);
      el.removeEventListener('ended', onEnded);
      el.removeEventListener('error', onError);
    };
  }, [audio.voiceMessageSrc, isPlaceholderAudio]);

  useEffect(() => {
    if (!isPlaying || !isPlaceholderAudio) return;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + 0.25 >= duration) {
          setIsPlaying(false);
          return duration;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => window.clearInterval(id);
  }, [isPlaying, isPlaceholderAudio, duration]);

  const togglePlay = async () => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
      return;
    }

    if (progress >= duration) {
      setProgress(0);
      if (audioRef.current) audioRef.current.currentTime = 0;
    }

    if (isPlaceholderAudio) {
      setIsPlaying(true);
      return;
    }

    try {
      await audioRef.current?.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const replay = async () => {
    setProgress(0);
    if (audioRef.current && !isPlaceholderAudio) {
      audioRef.current.currentTime = 0;
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      setIsPlaying(true);
    }
  };

  const pct = duration > 0 ? Math.min(100, (progress / duration) * 100) : 0;

  return (
    <section
      aria-labelledby="voice-message-heading"
      className="relative overflow-hidden bg-[#F9EDE7] px-4 py-20 text-[#3F0D1B] sm:px-8 md:py-24"
    >
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-[#72172E]/25 bg-[#FFF7F2] p-7 text-center shadow-xl sm:p-10"
        >
          {/* Secret #14: clickable wine rose */}
          <button
            type="button"
            onClick={() => revealSecret(14)}
            aria-label="Tap the wine rose for a secret message"
            title="Tap the rose ♡"
            className="absolute top-4 right-4 cursor-pointer rounded-full p-1 transition-transform hover:scale-115"
          >
            <RoseBlossom className="h-8 w-8" />
          </button>

          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#72172E]/10 px-4 py-1 text-xs font-medium tracking-widest text-[#72172E] uppercase">
            <Mic className="h-3.5 w-3.5" />
            <span>Voice Note</span>
          </div>

          <h2
            id="voice-message-heading"
            className="mt-4 font-serif text-2xl font-semibold text-[#3F0D1B] sm:text-4xl"
          >
            {audio.voiceMessageHeading}
          </h2>
          <p className="mt-2 text-sm text-[#72172E]/85 sm:text-base">
            {audio.voiceMessageSubtext}
          </p>

          <div className="mt-8 flex flex-col items-center gap-6">
            <div className="flex items-center gap-4">
              <motion.button
                type="button"
                onClick={togglePlay}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                aria-label={isPlaying ? 'Pause voice message' : 'Play voice message'}
                className="flex h-18 w-18 items-center justify-center rounded-full bg-gradient-to-br from-[#72172E] to-[#3F0D1B] text-[#FFF7F2] shadow-xl transition hover:brightness-110"
              >
                {isPlaying ? (
                  <Pause className="h-7 w-7" />
                ) : (
                  <Play className="h-7 w-7 translate-x-[2px]" />
                )}
              </motion.button>

              <button
                type="button"
                onClick={replay}
                aria-label="Replay voice message"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#72172E]/30 bg-[#F9EDE7] text-[#72172E] transition hover:bg-[#F2D5D8]/45"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            <div
              aria-hidden="true"
              className="flex h-12 w-full max-w-md items-center justify-center gap-1.5"
            >
              {WAVE_BARS.map((heightPct, i) => {
                const barProgress = (i / WAVE_BARS.length) * 100;
                const active = barProgress <= pct;
                return (
                  <motion.span
                    key={i}
                    animate={
                      isPlaying ? { scaleY: [0.55, 1.15, 0.7, 1] } : { scaleY: 0.75 }
                    }
                    transition={
                      isPlaying
                        ? {
                          duration: 0.75 + (i % 4) * 0.15,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: i * 0.04,
                        }
                        : { duration: 0.25 }
                    }
                    style={{ height: `${heightPct}%` }}
                    className={`w-1.5 origin-center rounded-full transition-colors ${active ? 'bg-[#72172E]' : 'bg-[#72172E]/25'
                      }`}
                  />
                );
              })}
            </div>

            <div className="w-full max-w-md">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#72172E]/15">
                <div
                  style={{ width: `${pct}%` }}
                  className="h-full rounded-full bg-[#72172E] transition-all duration-150"
                />
              </div>
              <div className="mt-2 flex justify-between font-mono text-xs text-[#72172E]/80">
                <span>{formatTime(progress)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {isPlaceholderAudio && (
              <p className="rounded-xl bg-[#F9EDE7] px-4 py-2 text-xs text-[#72172E]/85">
                Placeholder audio active — drop your recording at{' '}
                <code className="font-mono text-[#3F0D1B]">
                  public/audio/birthday-voice.mp3
                </code>{' '}
                to replace it.
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
