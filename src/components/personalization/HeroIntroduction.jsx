import { motion, useReducedMotion } from 'framer-motion';
import { DelicateHeartIllustration } from '../common/BotanicalAccent';
import {
  BotanicalCornerGarland,
  FlutteringButterfly,
  StorybookBunting,
} from '../illustrations/StorybookScenery';
import { PipBirthdayBear } from '../illustrations/StorybookCharacters';
import { AmbientAtmosphereMotes } from '../common/StorybookMotion';
import './HeroIntroduction.css';

export function HeroIntroduction() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="top"
      className="lm-hero"
      aria-labelledby="hero-heading"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="lm-hero__frame">
        <div className="lm-hero__sunbeam" aria-hidden="true" />
        <AmbientAtmosphereMotes animatedSurprises={!shouldReduceMotion} density="rich" />

        <motion.div
          className="lm-hero__bunting"
          aria-hidden="true"
          animate={shouldReduceMotion ? undefined : { y: [0, 3, 0], rotate: [-0.5, 0.5, -0.5] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <StorybookBunting />
        </motion.div>

        <div className="lm-hero__garland-left" aria-hidden="true">
          <BotanicalCornerGarland side="left" />
        </div>

        <div className="lm-hero__garland-right" aria-hidden="true">
          <BotanicalCornerGarland side="right" />
        </div>

        <div className="lm-hero__butterfly" aria-hidden="true">
          <FlutteringButterfly size={44} animate={!shouldReduceMotion} />
        </div>

        <div className="lm-hero__content">
          <div className="lm-hero__crest" aria-hidden="true">
            <PipBirthdayBear size={96} animate={!shouldReduceMotion} />
          </div>

          <p className="lm-eyebrow lm-hero__eyebrow">
            <DelicateHeartIllustration size={15} />
            <span>A Personalized Birthday Keepsake</span>
          </p>

          <h1 id="hero-heading" className="lm-heading-display lm-hero__title">
            A Little Moment, Made Just for Someone Special
          </h1>

          <p className="lm-hero__subtitle">
            Create a beautiful birthday surprise filled with little memories,
            heartfelt wishes and unforgettable moments.
          </p>

          <div className="lm-hero__note-wrap">
            <span className="lm-hero__rule" aria-hidden="true" />
            <p className="lm-handwritten lm-hero__note">
              Two thoughtful steps to begin their five-stage birthday story
            </p>
            <span className="lm-hero__rule" aria-hidden="true" />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
