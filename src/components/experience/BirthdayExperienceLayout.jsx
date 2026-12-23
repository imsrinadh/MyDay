import { ArrowLeft, Home } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { STAGE_SEQUENCE } from '../../contracts/stagesConfig';
import { DelicateHeartIllustration } from '../common/BotanicalAccent';
import { EditorialButton } from '../common/EditorialButton';
import {
  IllustratedSkyClouds,
  StorybookRollingMeadow,
} from '../illustrations/StorybookScenery';
import { StageProgress } from './StageProgress';
import { MusicController } from './MusicController';
import { SoundController } from './SoundController';
import './BirthdayExperienceLayout.css';

export function BirthdayExperienceLayout({
  currentStageIndex,
  highestUnlockedIndex,
  onSelectStage,
  onPreviousStage,
  onExitToPreview,
  onGoHome,
  children,
}) {
  const shouldReduceMotion = useReducedMotion();
  const currentStage = STAGE_SEQUENCE[currentStageIndex];

  return (
    <div className={`lm-exp-shell lm-exp-shell--${currentStage.key}`}>
      <a href="#experience-stage" className="lm-skip-link">
        Skip to birthday stage
      </a>

      {/* Warm diagonal sunlit conservatory rays */}
      <div className="lm-exp-sunbeams" aria-hidden="true" />

      {/* Soft luminous rising bokeh motes */}
      {!shouldReduceMotion && (
        <div className="lm-exp-bokeh" aria-hidden="true">
          <span className="lm-exp-bokeh__orb lm-exp-bokeh__orb--1" />
          <span className="lm-exp-bokeh__orb lm-exp-bokeh__orb--2" />
          <span className="lm-exp-bokeh__orb lm-exp-bokeh__orb--3" />
          <span className="lm-exp-bokeh__orb lm-exp-bokeh__orb--4" />
          <span className="lm-exp-bokeh__orb lm-exp-bokeh__orb--5" />
        </div>
      )}

      {/* Atmospheric layered sky clouds across top horizon with gentle breeze */}
      <motion.div
        className="lm-exp-sky-clouds"
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { x: [-12, 12, -12] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      >
        <IllustratedSkyClouds />
      </motion.div>

      {/* Multi-layered illustrated rolling hills meadow horizon */}
      <div className="lm-exp-meadow-horizon" aria-hidden="true">
        <StorybookRollingMeadow />
      </div>

      <header className="lm-exp-topbar">
        <div className="lm-container lm-exp-topbar__inner">
          <div className="lm-exp-topbar__left">
            {typeof onGoHome === 'function' && (
              <EditorialButton
                variant="secondary"
                onClick={onGoHome}
                aria-label="Go to Home page"
                className="lm-exp-topbar__home"
              >
                <Home size={15} aria-hidden="true" />
                <span>Home</span>
              </EditorialButton>
            )}

            <EditorialButton
              variant="ghost"
              onClick={onExitToPreview}
              aria-label="Back to Creator Preview"
              className="lm-exp-topbar__back"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Creator Preview</span>
            </EditorialButton>

            <span className="lm-exp-topbar__brand">
              <DelicateHeartIllustration size={15} />
              <span>Little Moments</span>
            </span>
          </div>

          <div className="lm-exp-topbar__audio">
            <MusicController />
            <SoundController />
          </div>
        </div>

        <div className="lm-container lm-exp-topbar__progress">
          <StageProgress
            currentStageIndex={currentStageIndex}
            highestUnlockedIndex={highestUnlockedIndex}
            onSelectStage={onSelectStage}
          />
        </div>
      </header>

      <main id="experience-stage" className="lm-container lm-exp-main">
        <motion.div
          key={currentStage.key}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.52, ease: [0.22, 1, 0.36, 1] }
          }
          className="lm-exp-stage-frame"
        >
          {children}
        </motion.div>

        {currentStageIndex > 0 && (
          <div className="lm-exp-nav-footer">
            <EditorialButton variant="ghost" onClick={onPreviousStage}>
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Previous stage</span>
            </EditorialButton>
          </div>
        )}
      </main>
    </div>
  );
}
