import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayContent } from '../data/birthdayContent';
import { musicBoxSynth } from '../utils/audioSynth';

export interface MusicPlayerProps {
  externalTriggerPlay?: boolean;
  darkSurface?: boolean;
}

export function MusicPlayer({
  externalTriggerPlay = false,
  darkSurface = false,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [expanded, setExpanded] = useState(false);
  const [useSynthFallback, setUseSynthFallback] = useState(false);

  useEffect(() => {
    const audio = new Audio(birthdayContent.audio.backgroundMusicSrc);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    const onLoadedMetadata = () => {
      if (!Number.isFinite(audio.duration) || audio.duration < 2.5) {
        setUseSynthFallback(true);
      } else {
        setUseSynthFallback(false);
      }
    };

    const onError = () => {
      setUseSynthFallback(true);
    };

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('error', onError);
      musicBoxSynth.stop();
    };
  }, []);

  useEffect(() => {
    const effectiveVolume = isMuted ? 0 : volume;
    if (audioRef.current) {
      audioRef.current.volume = effectiveVolume;
      audioRef.current.muted = isMuted;
    }
    musicBoxSynth.setVolume(effectiveVolume);
  }, [volume, isMuted]);

  useEffect(() => {
    if (externalTriggerPlay && !isPlaying) {
      void startPlayback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalTriggerPlay]);

  const startPlayback = async () => {
    try {
      if (useSynthFallback) {
        musicBoxSynth.setVolume(isMuted ? 0 : volume);
        musicBoxSynth.start();
        setIsPlaying(true);
      } else if (audioRef.current) {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch {
      setIsPlaying(false);
    }
  };

  const pausePlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    musicBoxSynth.stop();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      void startPlayback();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex items-end gap-2 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`flex items-center gap-3 rounded-2xl border px-4 py-2.5 shadow-xl backdrop-blur-md ${darkSurface
                ? 'border-[#F2D5D8]/20 bg-[#2B0812]/90 text-[#FFF7F2]'
                : 'border-[#72172E]/25 bg-[#FFF7F2]/95 text-[#3F0D1B]'
              }`}
          >
            <div className="hidden sm:block">
              <p className="text-xs font-medium tracking-wide">
                {birthdayContent.audio.backgroundMusicTitle}
              </p>
              <p className="text-[10px] opacity-65">
                {isPlaying ? 'Playing softly' : 'Paused'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
              className="rounded-full p-1.5 transition hover:bg-[#72172E]/15"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>

            <label className="flex items-center">
              <span className="sr-only">Background music volume</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setVolume(next);
                  if (next > 0 && isMuted) setIsMuted(false);
                }}
                className="h-1.5 w-20 cursor-pointer accent-[#72172E]"
              />
            </label>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`flex items-center gap-1 rounded-full border p-1 shadow-lg backdrop-blur-md ${darkSurface
            ? 'border-[#F2D5D8]/20 bg-[#2B0812]/90 text-[#FFF7F2]'
            : 'border-[#72172E]/25 bg-[#FFF7F2]/95 text-[#3F0D1B]'
          }`}
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          className="flex items-center gap-2 rounded-full bg-[#72172E] px-3.5 py-2 text-xs font-medium text-[#FFF7F2] transition hover:bg-[#3F0D1B]"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[1px]" />
          )}
          <span className="hidden sm:inline">
            {isPlaying ? 'Pause' : 'Music'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-label="Toggle music volume controls"
          aria-expanded={expanded}
          className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-[#72172E]/15"
        >
          <Music className={`h-4 w-4 ${isPlaying ? 'animate-pulse text-[#9B2240]' : ''}`} />
        </button>
      </div>
    </div>
  );
}
