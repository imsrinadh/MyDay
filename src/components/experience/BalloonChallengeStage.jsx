import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { BALLOON_WISHES } from '../../contracts/stagesConfig';
import { useAudio } from '../../context/AudioContext';
import { EditorialButton } from '../common/EditorialButton';
import {
  SPRING_BOUNCY,
  STORYBOOK_EASE,
  SparkleSvg,
} from '../common/StorybookMotion';
import {
  ArtisanBalloonSvg,
  WishMedallionTracker,
} from '../illustrations/BalloonArt';
import { FlutteringButterfly } from '../illustrations/StorybookScenery';
import './BalloonChallengeStage.css';

const POP_PARTICLES = [
  { id: 1, x: -52, y: -44, rotate: -38, kind: 'ribbon' },
  { id: 2, x: 52, y: -42, rotate: 44, kind: 'ribbon' },
  { id: 3, x: -62, y: 12, rotate: -18, kind: 'dot' },
  { id: 4, x: 62, y: 14, rotate: 22, kind: 'dot' },
  { id: 5, x: -30, y: 52, rotate: -24, kind: 'star' },
  { id: 6, x: 32, y: 50, rotate: 28, kind: 'star' },
  { id: 7, x: 0, y: -58, rotate: 12, kind: 'star' },
  { id: 8, x: 0, y: 56, rotate: -14, kind: 'dot' },
  { id: 9, x: -38, y: -22, rotate: 48, kind: 'dot' },
  { id: 10, x: 38, y: -20, rotate: -48, kind: 'dot' },
  { id: 11, x: -20, y: -48, rotate: -32, kind: 'ribbon' },
  { id: 12, x: 22, y: -46, rotate: 34, kind: 'ribbon' },
];

const BALLOON_STYLES = [
  { colorLight: '#FBECEE', colorDark: '#EBB6C0', strokeHex: '#B06978', ribbonHex: '#965261' },
  { colorLight: '#FFF6EA', colorDark: '#E6D0B5', strokeHex: '#A78E74', ribbonHex: '#866E65' },
  { colorLight: '#F4ECF6', colorDark: '#D8C0DF', strokeHex: '#95779E', ribbonHex: '#765980' },
  { colorLight: '#EBF4EE', colorDark: '#BDD5C4', strokeHex: '#638971', ribbonHex: '#466953' },
];

const FLOAT_OFFSETS = [
  { yKeys: [0, -14, -4, -18, 0], xKeys: [-3, 4, -2, 3, -3], rotateKeys: [-2.6, 1.5, -1, 2.4, -2.6], duration: 5.2, delay: 0 },
  { yKeys: [0, -10, -16, -5, 0], xKeys: [3, -4, 2, -3, 3], rotateKeys: [2.2, -1.8, 1.4, -2.2, 2.2], duration: 5.8, delay: 0.4 },
  { yKeys: [0, -16, -5, -13, 0], xKeys: [-4, 3, -3, 4, -4], rotateKeys: [-2, 2.4, -1.4, 2, -2], duration: 5.5, delay: 0.7 },
  { yKeys: [0, -11, -17, -6, 0], xKeys: [4, -3, 3, -4, 4], rotateKeys: [2.4, -1.6, 1.8, -2.4, 2.4], duration: 6.1, delay: 0.25 },
];

export function BalloonChallengeStage({
  recipientName,
  animatedSurprises,
  onContinue,
}) {
  const shouldReduceMotion = useReducedMotion();
  const { playSound } = useAudio();
  const [poppedIds, setPoppedIds] = useState([]);

  const poppedCount = poppedIds.length;
  const allPopped = poppedCount === BALLOON_WISHES.length;
  const allowFloat = animatedSurprises && !shouldReduceMotion;

  const handlePop = (id) => {
    if (poppedIds.includes(id)) return;
    playSound('balloonPop');
    setPoppedIds((prev) => [...prev, id]);
  };

  return (
    <section className="lm-balloons" aria-labelledby="balloon-stage-heading">
      <div className="lm-balloons__sky-scene">
        <div className="lm-balloons__sky-decor" aria-hidden="true">
          <FlutteringButterfly size={36} animate={allowFloat} />
          <SparkleSvg size={16} color="#E5C396" />
        </div>

        <p className="lm-eyebrow lm-balloons__eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          <span>Chapter Two · Balloon Challenge</span>
        </p>

        <h1 id="balloon-stage-heading" className="lm-heading-display lm-balloons__title">
          A Little Challenge Before the Surprise
        </h1>

        <p className="lm-balloons__subtitle">
          Pop all four balloons to discover your wishes!
        </p>

        <WishMedallionTracker
          total={BALLOON_WISHES.length}
          unlockedCount={poppedCount}
        />

        <div className="lm-balloons__stage">
          {BALLOON_WISHES.map((balloon, index) => {
            const isPopped = poppedIds.includes(balloon.id);
            const motionSpec = FLOAT_OFFSETS[index % FLOAT_OFFSETS.length];
            const palette = BALLOON_STYLES[index % BALLOON_STYLES.length];

            return (
              <div
                key={balloon.id}
                className={`lm-balloons__slot lm-balloons__slot--pos-${index + 1}`}
              >
                {!isPopped ? (
                  <motion.button
                    type="button"
                    onClick={() => handlePop(balloon.id)}
                    className="lm-balloon-btn"
                    aria-label={`Pop ${balloon.label} (${index + 1} of ${BALLOON_WISHES.length})`}
                    animate={
                      allowFloat
                        ? {
                            y: motionSpec.yKeys,
                            x: motionSpec.xKeys,
                            rotate: motionSpec.rotateKeys,
                          }
                        : undefined
                    }
                    transition={{
                      duration: motionSpec.duration,
                      delay: motionSpec.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.09, y: -16 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.84 }}
                  >
                    <ArtisanBalloonSvg
                      id={balloon.id}
                      colorLight={palette.colorLight}
                      colorDark={palette.colorDark}
                      strokeHex={palette.strokeHex}
                      ribbonHex={palette.ribbonHex}
                      shapeVariant={index}
                    />
                    <span className="lm-balloon-btn__hint">Tap to pop</span>
                  </motion.button>
                ) : (
                  <motion.div
                    className="lm-wish-keepsake"
                    initial={
                      shouldReduceMotion || !animatedSurprises
                        ? false
                        : { opacity: 0, scale: 0.72, y: 14 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={SPRING_BOUNCY}
                    style={{ borderColor: palette.strokeHex }}
                  >
                    {animatedSurprises && !shouldReduceMotion && (
                      <div className="lm-wish-burst" aria-hidden="true">
                        <motion.span
                          className="lm-wish-burst__ring"
                          initial={{ scale: 0.3, opacity: 0.96 }}
                          animate={{ scale: 1.85, opacity: 0 }}
                          transition={{ duration: 0.56, ease: 'easeOut' }}
                          style={{ borderColor: palette.strokeHex }}
                        />
                        {POP_PARTICLES.map((p) => (
                          <motion.span
                            key={p.id}
                            className={`lm-wish-burst__piece lm-wish-burst__piece--${p.kind}`}
                            style={
                              p.kind !== 'star'
                                ? { backgroundColor: palette.strokeHex }
                                : undefined
                            }
                            initial={{ x: 0, y: 0, scale: 1.15, opacity: 1, rotate: 0 }}
                            animate={{ x: p.x, y: p.y, scale: 0.28, opacity: 0, rotate: p.rotate }}
                            transition={{ duration: 0.54, ease: 'easeOut' }}
                          >
                            {p.kind === 'star' && <SparkleSvg size={11} color={palette.strokeHex} />}
                          </motion.span>
                        ))}
                      </div>
                    )}

                    <span className="lm-wish-keepsake__tag">Wish 0{index + 1}</span>
                    <p className="lm-handwritten lm-wish-keepsake__message">
                      &ldquo;{balloon.message}&rdquo;
                    </p>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {allPopped ? (
          <motion.div
            className="lm-balloons__complete"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: STORYBOOK_EASE }}
            role="status"
            aria-live="polite"
          >
            <div className="lm-balloons__complete-text">
              <CheckCircle2 size={20} aria-hidden="true" />
              <span>
                Every wish unlocked for {recipientName}! Ready for your next surprise?
              </span>
            </div>

            <EditorialButton variant="primary" size="lg" onClick={onContinue}>
              <span>Continue</span>
              <ArrowRight size={17} aria-hidden="true" />
            </EditorialButton>
          </motion.div>
        ) : (
          <div className="lm-balloons__skip-row">
            <button
              type="button"
              onClick={onContinue}
              className="lm-balloons__skip-btn"
            >
              Skip challenge for accessibility
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
