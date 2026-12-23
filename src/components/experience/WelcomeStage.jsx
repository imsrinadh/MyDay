import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { WELCOME_LATER_RESPONSES } from '../../contracts/stagesConfig';
import { EditorialButton } from '../common/EditorialButton';
import { FloralSprigIllustration } from '../common/BotanicalAccent';
import {
  SPRING_SOFT,
  STORYBOOK_EASE,
  FloatingDecorCluster,
} from '../common/StorybookMotion';
import { PipBirthdayBear } from '../illustrations/StorybookCharacters';
import { BotanicalCornerGarland } from '../illustrations/StorybookScenery';
import './WelcomeStage.css';

export function WelcomeStage({
  recipientName,
  photoUrl,
  animatedSurprises,
  onContinue,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [laterClicks, setLaterClicks] = useState(0);
  const immediate = shouldReduceMotion || !animatedSurprises;
  const allowGentleFloat = animatedSurprises && !shouldReduceMotion;

  const laterPrompt =
    laterClicks > 0
      ? WELCOME_LATER_RESPONSES[(laterClicks - 1) % WELCOME_LATER_RESPONSES.length]
      : null;

  return (
    <section className="lm-welcome" aria-labelledby="welcome-stage-heading">
      <div className="lm-welcome__scene">
        <div className="lm-welcome__garland-bl" aria-hidden="true">
          <BotanicalCornerGarland side="left" />
        </div>
        <div className="lm-welcome__garland-tr" aria-hidden="true">
          <BotanicalCornerGarland side="right" />
        </div>

        <FloatingDecorCluster
          animatedSurprises={animatedSurprises}
          includeButterfly
        />

        <motion.p
          className="lm-eyebrow lm-welcome__eyebrow"
          initial={immediate ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: STORYBOOK_EASE }}
        >
          <Sparkles size={14} aria-hidden="true" />
          <span>Chapter One · Welcome</span>
        </motion.p>

        <motion.h1
          id="welcome-stage-heading"
          className="lm-heading-display lm-welcome__heading"
          initial={immediate ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: immediate ? 0 : 0.1, ease: STORYBOOK_EASE }}
        >
          Hey, {recipientName}!
        </motion.h1>

        <motion.p
          className="lm-welcome__support"
          initial={immediate ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: immediate ? 0 : 0.18, ease: STORYBOOK_EASE }}
        >
          Someone has prepared a little surprise just for you.
        </motion.p>

        <div className="lm-welcome__showcase">
          <motion.div
            className="lm-welcome__character-spot"
            initial={immediate ? false : { opacity: 0, x: -22, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={immediate ? { duration: 0 } : { ...SPRING_SOFT, delay: 0.24 }}
          >
            <PipBirthdayBear
              mood={laterClicks > 0 ? 'nudged' : 'welcoming'}
              size={206}
              animate={allowGentleFloat}
            />
          </motion.div>

          <motion.div
            className="lm-welcome__portrait-stage"
            initial={immediate ? false : { opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.015 }}
            transition={{ duration: 0.65, delay: immediate ? 0 : 0.3, ease: STORYBOOK_EASE }}
          >
            <motion.div
              className="lm-welcome__portrait-glow"
              aria-hidden="true"
              animate={allowGentleFloat ? { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] } : undefined}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="lm-welcome__portrait-halo"
              aria-hidden="true"
              animate={allowGentleFloat ? { scale: [1, 1.025, 1], opacity: [0.65, 0.95, 0.65] } : undefined}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="lm-welcome__portrait-frame">
              {photoUrl && (
                <img
                  src={photoUrl}
                  alt={`Special birthday portrait of ${recipientName}`}
                  className="lm-welcome__portrait"
                />
              )}
            </div>
            <div className="lm-welcome__portrait-sprig" aria-hidden="true">
              <FloralSprigIllustration size={48} />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="lm-welcome__prompt-box"
          initial={immediate ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: immediate ? 0 : 0.38, ease: STORYBOOK_EASE }}
        >
          <p className="lm-handwritten lm-welcome__question">
            Are you ready for your special surprise?
          </p>

          {laterPrompt && (
            <motion.p
              key={laterClicks}
              className="lm-welcome__later-note"
              role="status"
              aria-live="polite"
              initial={immediate ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
            >
              {laterPrompt}
            </motion.p>
          )}

          <div className="lm-welcome__actions">
            <EditorialButton variant="primary" size="lg" onClick={onContinue}>
              <span>Yes, let&rsquo;s go!</span>
              <ArrowRight size={17} aria-hidden="true" />
            </EditorialButton>

            <EditorialButton
              variant="secondary"
              size="lg"
              onClick={() => setLaterClicks((count) => count + 1)}
            >
              Maybe later...
            </EditorialButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
