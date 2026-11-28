import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CountdownParts, getQuickCountdown } from './utils/istTime';
import { ParticleBurst } from './components/ParticleBurst';
import { FloatingAmbient } from './components/FloatingAmbient';
import { MusicPlayer } from './components/MusicPlayer';
import { FloatingNav } from './components/FloatingNav';
import { GiftLockScreen } from './components/GiftLockScreen';
import { GiftOpeningModal } from './components/GiftOpeningModal';
import { HeroSection } from './components/HeroSection';
import { TheGirlHerselfSection } from './components/TheGirlHerselfSection';
import { ReasonsSection } from './components/ReasonsSection';
import { GallerySection } from './components/GallerySection';
import { WishYouKnewSection } from './components/WishYouKnewSection';
import { OpenWhenSection } from './components/OpenWhenSection';
import { SkyOfWishesSection } from './components/SkyOfWishesSection';
import { BirthdayCakeSection } from './components/BirthdayCakeSection';
import { BirthdayLetterSection } from './components/BirthdayLetterSection';
import { VoiceMessageSection } from './components/VoiceMessageSection';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { SecretMessageProvider } from './components/SecretMessageContext';

type ExperiencePhase = 'locked' | 'reveal' | 'main';

const INITIAL_COUNTDOWN_SECONDS = 9;

export function App() {
  const [sessionStartTime] = useState(() => Date.now());
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getQuickCountdown(sessionStartTime, INITIAL_COUNTDOWN_SECONDS, sessionStartTime),
  );
  const [phase, setPhase] = useState<ExperiencePhase>('locked');
  const [isUnwrapping, setIsUnwrapping] = useState(false);
  const [burstState, setBurstState] = useState<{
    trigger: number;
    variant: 'celebration' | 'hearts';
  }>({ trigger: 0, variant: 'celebration' });
  const [musicAutoTrigger, setMusicAutoTrigger] = useState(false);

  const autoUnwrapStartedRef = useRef(false);

  const fireBurst = useCallback(
    (variant: 'celebration' | 'hearts' = 'celebration') => {
      setBurstState((prev) => ({ trigger: prev.trigger + 1, variant }));
    },
    [],
  );

  const triggerGiftUnwrap = useCallback(() => {
    if (autoUnwrapStartedRef.current) return;
    autoUnwrapStartedRef.current = true;
    setIsUnwrapping(true);
    fireBurst('celebration');

    window.setTimeout(() => {
      setPhase('reveal');
      setIsUnwrapping(false);
    }, 1150);
  }, [fireBurst]);

  useEffect(() => {
    if (phase !== 'locked') return;

    const tick = () => {
      const next = getQuickCountdown(sessionStartTime, INITIAL_COUNTDOWN_SECONDS);
      setCountdown(next);

      if (next.isUnlocked && !autoUnwrapStartedRef.current) {
        triggerGiftUnwrap();
      }
    };

    tick();
    const id = window.setInterval(tick, 200);
    return () => window.clearInterval(id);
  }, [phase, sessionStartTime, triggerGiftUnwrap]);

  const handleEnterUniverse = () => {
    setPhase('main');
    fireBurst('celebration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayReveal = () => {
    setPhase('reveal');
    fireBurst('celebration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip">
        <FloatingAmbient />
        <ParticleBurst
          trigger={burstState.trigger}
          variant={burstState.variant}
        />

        <MusicPlayer
          externalTriggerPlay={musicAutoTrigger}
          darkSurface={phase === 'locked' || phase === 'reveal'}
        />

        <AnimatePresence mode="wait">
          {phase === 'locked' && (
            <motion.main
              key="locked"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <GiftLockScreen
                countdown={countdown}
                isUnwrapping={isUnwrapping}
                onManualUnwrap={triggerGiftUnwrap}
              />
            </motion.main>
          )}

          {phase === 'reveal' && (
            <motion.main
              key="reveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GiftOpeningModal onEnterUniverse={handleEnterUniverse} />
            </motion.main>
          )}

          {phase === 'main' && (
            <SecretMessageProvider>
              <motion.div
                key="main"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <FloatingNav />
                <main>
                  <HeroSection onReplayReveal={handleReplayReveal} />
                  <TheGirlHerselfSection />
                  <ReasonsSection />
                  <GallerySection />
                  <WishYouKnewSection />
                  <OpenWhenSection />
                  <SkyOfWishesSection />
                  <BirthdayCakeSection
                    onWishMade={() => fireBurst('celebration')}
                  />
                  <BirthdayLetterSection />
                  <VoiceMessageSection />
                  <FinalSurpriseSection
                    onOpenBox={() => {
                      fireBurst('celebration');
                      setMusicAutoTrigger(true);
                    }}
                    onHugBurst={() => fireBurst('hearts')}
                  />
                </main>
              </motion.div>
            </SecretMessageProvider>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
