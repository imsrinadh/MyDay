import { STORYBOOK_EASE, SPRING_SOFT, SPRING_BOUNCY } from '../common/StorybookMotion';

/**
 * Dedicated stage-by-stage motion language so every Little Moments chapter
 * feels emotionally distinct while staying smooth at 60fps.
 */
export const MOTION_TIMING = {
  easeEditorial: STORYBOOK_EASE,
  easeSilk: [0.32, 0.94, 0.6, 1],
  springSoft: SPRING_SOFT,
  springBouncy: SPRING_BOUNCY,
  springGentle: { type: 'spring', stiffness: 135, damping: 20 },
  springBalloon: { type: 'spring', stiffness: 170, damping: 14 },
};

export const STAGE_MOTION_MOODS = {
  welcome: {
    skyGlow: 'rgba(247, 228, 229, 0.85)',
    secondaryGlow: 'rgba(239, 224, 196, 0.52)',
  },
  balloons: {
    skyGlow: 'rgba(250, 232, 232, 0.82)',
    secondaryGlow: 'rgba(233, 220, 203, 0.6)',
  },
  flowers: {
    skyGlow: 'rgba(246, 233, 224, 0.86)',
    secondaryGlow: 'rgba(247, 228, 229, 0.72)',
  },
  letter: {
    skyGlow: 'rgba(251, 241, 230, 0.9)',
    secondaryGlow: 'rgba(217, 155, 168, 0.34)',
  },
  gift: {
    skyGlow: 'rgba(252, 234, 220, 0.88)',
    secondaryGlow: 'rgba(247, 228, 229, 0.78)',
  },
};

export function createStaggerContainer(staggerChildren = 0.08, delayChildren = 0.06) {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

export const storybookFadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.56, ease: STORYBOOK_EASE },
  },
};
