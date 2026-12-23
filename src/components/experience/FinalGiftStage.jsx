import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Gift, RotateCcw, Sparkles } from 'lucide-react';
import { useAudio } from '../../context/AudioContext';
import { EditorialButton } from '../common/EditorialButton';
import {
  BotanicalDivider,
  DelicateHeartIllustration,
} from '../common/BotanicalAccent';
import {
  SPRING_SOFT,
  STORYBOOK_EASE,
  FloatingDecorCluster,
  SparkleSvg,
} from '../common/StorybookMotion';
import {
  MimiBunnyCompanion,
  PipBirthdayBear,
} from '../illustrations/StorybookCharacters';
import { ThreeDGiftBoxSvg } from '../illustrations/GiftBoxArt';
import {
  BotanicalCornerGarland,
  StorybookBunting,
} from '../illustrations/StorybookScenery';
import './FinalGiftStage.css';

const CELEBRATION_PARTICLES = [
  { id: 1, x: -182, y: -112, rotate: -42, color: '#D99BA8', kind: 'ribbon', delay: 0, dur: 1.05 },
  { id: 2, x: -140, y: -138, rotate: 48, color: '#E5C396', kind: 'star', delay: 0.04, dur: 1.15 },
  { id: 3, x: -96, y: -124, rotate: -26, color: '#B06978', kind: 'heart', delay: 0.02, dur: 1.0 },
  { id: 4, x: -46, y: -142, rotate: 64, color: '#F7E4E5', kind: 'dot', delay: 0.06, dur: 1.2 },
  { id: 5, x: 20, y: -138, rotate: -52, color: '#6F937C', kind: 'ribbon', delay: 0.03, dur: 1.12 },
  { id: 6, x: 78, y: -128, rotate: 34, color: '#D99BA8', kind: 'heart', delay: 0.05, dur: 1.08 },
  { id: 7, x: 136, y: -136, rotate: -62, color: '#E5C396', kind: 'star', delay: 0.01, dur: 1.18 },
  { id: 8, x: 180, y: -110, rotate: 54, color: '#B06978', kind: 'ribbon', delay: 0.07, dur: 1.02 },
  { id: 9, x: -160, y: -64, rotate: 24, color: '#6F937C', kind: 'dot', delay: 0.08, dur: 0.98 },
  { id: 10, x: 162, y: -62, rotate: -34, color: '#F7E4E5', kind: 'ribbon', delay: 0.04, dur: 1.04 },
  { id: 11, x: -66, y: -92, rotate: 20, color: '#D99BA8', kind: 'star', delay: 0.09, dur: 0.95 },
  { id: 12, x: 68, y: -92, rotate: -28, color: '#B06978', kind: 'dot', delay: 0.06, dur: 1.0 },
  { id: 13, x: -115, y: -146, rotate: 16, color: '#E9DCCB', kind: 'ribbon', delay: 0.05, dur: 1.22 },
  { id: 14, x: 118, y: -144, rotate: -20, color: '#D99BA8', kind: 'dot', delay: 0.02, dur: 1.24 },
  { id: 15, x: -18, y: -114, rotate: 40, color: '#E5C396', kind: 'heart', delay: 0.08, dur: 1.1 },
  { id: 16, x: 36, y: -112, rotate: -44, color: '#B06978', kind: 'star', delay: 0.05, dur: 1.06 },
  { id: 17, x: -195, y: -38, rotate: -18, color: '#E5C396', kind: 'star', delay: 0.06, dur: 1.1 },
  { id: 18, x: 195, y: -40, rotate: 26, color: '#D99BA8', kind: 'heart', delay: 0.04, dur: 1.08 },
];

export function FinalGiftStage({
  recipientName,
  animatedSurprises,
  onReplay,
}) {
  const shouldReduceMotion = useReducedMotion();
  const { playSound } = useAudio();
  const [isGiftOpened, setIsGiftOpened] = useState(false);

  const immediate = shouldReduceMotion || !animatedSurprises;
  const allowMotion = animatedSurprises && !shouldReduceMotion;

  const handleOpenGift = () => {
    if (isGiftOpened) return;
    playSound('giftOpen');
    playSound('celebration');
    setIsGiftOpened(true);
  };

  return (
    <section className="lm-gift" aria-labelledby="final-gift-heading">
      <div className="lm-gift__celebration-scene">
        <motion.div
          className="lm-gift__bunting"
          aria-hidden="true"
          animate={allowMotion ? { y: [0, 3, 0], rotate: [-0.7, 0.7, -0.7] } : undefined}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <StorybookBunting />
        </motion.div>

        <div className="lm-gift__garland-left" aria-hidden="true">
          <BotanicalCornerGarland side="left" />
        </div>
        <div className="lm-gift__garland-right" aria-hidden="true">
          <BotanicalCornerGarland side="right" />
        </div>

        <FloatingDecorCluster
          animatedSurprises={animatedSurprises}
          includeButterfly
        />

        <p className="lm-eyebrow lm-gift__eyebrow">
          <Gift size={14} aria-hidden="true" />
          <span>Chapter Five · Final Gift</span>
        </p>

        <h1 id="final-gift-heading" className="lm-heading-display lm-gift__title">
          One Last Little Surprise!
        </h1>

        {/* Two Cute Characters Together flanking the Dimensional 3D Gift Box */}
        <div className="lm-gift__stage-trio">
          <motion.div
            className="lm-gift__char lm-gift__char--left"
            initial={immediate ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={immediate ? { duration: 0 } : { ...SPRING_SOFT, delay: 0.12 }}
          >
            <PipBirthdayBear
              mood={isGiftOpened ? 'celebrating' : 'welcoming'}
              size={196}
              animate={allowMotion}
            />
          </motion.div>

          <div className="lm-gift__centerpiece">
            {!isGiftOpened ? (
              <motion.button
                type="button"
                onClick={handleOpenGift}
                className="lm-gift__trigger"
                aria-label="Tap to open your gift"
                animate={
                  allowMotion
                    ? { y: [0, -8, 0], rotate: [-1, 1, -1] }
                    : undefined
                }
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.06, rotate: [-1.5, 1.5, 0] }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              >
                <ThreeDGiftBoxSvg isOpened={false} immediate={immediate} size={276} />
                <span className="lm-gift__tap-prompt">
                  <Sparkles size={15} aria-hidden="true" />
                  <span>Tap to open your gift</span>
                </span>
              </motion.button>
            ) : (
              <div className="lm-gift__confetti-stage" aria-hidden="true" data-testid="gift-confetti">
                <motion.div
                  className="lm-gift__celebration-halo"
                  initial={immediate ? false : { scale: 0.4, opacity: 0 }}
                  animate={
                    allowMotion
                      ? { scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }
                      : { scale: 1, opacity: 0.9 }
                  }
                  transition={
                    allowMotion
                      ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.4 }
                  }
                />
                {CELEBRATION_PARTICLES.map((p) => (
                  <motion.span
                    key={p.id}
                    className={`lm-gift__particle lm-gift__particle--${p.kind}`}
                    style={
                      p.kind === 'ribbon' || p.kind === 'dot'
                        ? { backgroundColor: p.color }
                        : undefined
                    }
                    initial={
                      immediate
                        ? { x: p.x * 0.7, y: p.y * 0.52, opacity: 0.9, rotate: p.rotate }
                        : { x: 0, y: 0, opacity: 1, scale: 0.45, rotate: 0 }
                    }
                    animate={{
                      x: p.x,
                      y: p.y,
                      opacity: [1, 1, 0.84],
                      scale: 1,
                      rotate: p.rotate,
                    }}
                    transition={
                      immediate ? { duration: 0 } : { duration: p.dur, delay: p.delay, ease: STORYBOOK_EASE }
                    }
                  >
                    {p.kind === 'star' && <SparkleSvg size={15} color={p.color} />}
                    {p.kind === 'heart' && <DelicateHeartIllustration size={15} />}
                  </motion.span>
                ))}

                <ThreeDGiftBoxSvg isOpened immediate={immediate} size={276} />

                {allowMotion && (
                  <div className="lm-gift__ambient-sparkles" aria-hidden="true">
                    {[
                      { x: '-96px', y: '-118px', delay: 0 },
                      { x: '98px', y: '-114px', delay: 0.7 },
                      { x: '0px', y: '-142px', delay: 1.3 },
                    ].map((s, idx) => (
                      <motion.span
                        key={idx}
                        className="lm-gift__ambient-sparkle"
                        style={{ left: `calc(50% + ${s.x})`, top: `calc(50% + ${s.y})` }}
                        animate={{ scale: [0.6, 1.3, 0.6], opacity: [0.35, 1, 0.35], rotate: [0, 20, 0] }}
                        transition={{ duration: 2.4, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <SparkleSvg size={14} color="#DFB87E" />
                      </motion.span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <motion.div
            className="lm-gift__char lm-gift__char--right"
            initial={immediate ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={immediate ? { duration: 0 } : { ...SPRING_SOFT, delay: 0.18 }}
          >
            <MimiBunnyCompanion
              mood={isGiftOpened ? 'celebrating' : 'welcoming'}
              size={196}
              animate={allowMotion}
            />
          </motion.div>
        </div>

        {isGiftOpened && (
          <motion.div
            className="lm-gift__finale"
            role="status"
            aria-live="polite"
            initial={immediate ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: immediate ? 0 : 0.16, ease: STORYBOOK_EASE }}
          >
            <h2 className="lm-heading-display lm-gift__finale-heading">
              Happy Birthday, {recipientName}!
            </h2>

            <p className="lm-gift__finale-body">
              May your life always be filled with happiness, laughter, love and beautiful little moments.
            </p>

            <BotanicalDivider className="lm-gift__divider" />

            <p className="lm-handwritten lm-gift__closing">
              <DelicateHeartIllustration size={19} className="lm-gift__closing-heart" />
              <span>Made with love, just for you.</span>
            </p>

            <div className="lm-gift__actions">
              <EditorialButton variant="primary" size="lg" onClick={onReplay}>
                <RotateCcw size={16} aria-hidden="true" />
                <span>Replay Experience</span>
              </EditorialButton>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
