import { motion, useReducedMotion } from 'framer-motion';
import { DelicateHeartIllustration, FloralSprigIllustration } from './BotanicalAccent';
import { FlutteringButterfly } from '../illustrations/StorybookScenery';
import './StorybookMotion.css';

export const STORYBOOK_EASE = [0.22, 1, 0.36, 1];
export const SPRING_SOFT = { type: 'spring', stiffness: 190, damping: 18 };
export const SPRING_BOUNCY = { type: 'spring', stiffness: 250, damping: 16 };

export function SparkleSvg({ size = 16, color = '#D99BA8' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 1.2L14.2 9.4L22.8 12L14.2 14.6L12 22.8L9.8 14.6L1.2 12L9.8 9.4L12 1.2Z"
        fill={color}
        opacity="0.88"
      />
      <circle cx="12" cy="12" r="2.1" fill="#FFFDF8" opacity="0.85" />
    </svg>
  );
}

/**
 * Ambient twinkling golden/blush light glints for storybook depth without petal clutter.
 */
export function AmbientAtmosphereMotes({
  animatedSurprises = true,
  density = 'normal',
}) {
  const shouldReduceMotion = useReducedMotion();
  const canAnimate = animatedSurprises && !shouldReduceMotion;

  const glints =
    density === 'rich'
      ? [
          { x: '10%', y: '22%', size: 12, color: '#DFB87E', dur: 3.6, delay: 0 },
          { x: '88%', y: '20%', size: 13, color: '#D99BA8', dur: 4.1, delay: 0.6 },
          { x: '15%', y: '72%', size: 11, color: '#DFB87E', dur: 3.9, delay: 0.9 },
          { x: '85%', y: '74%', size: 12, color: '#D99BA8', dur: 4.4, delay: 0.3 },
        ]
      : [
          { x: '12%', y: '24%', size: 11, color: '#DFB87E', dur: 3.8, delay: 0 },
          { x: '86%', y: '22%', size: 12, color: '#D99BA8', dur: 4.2, delay: 0.5 },
        ];

  return (
    <div className="lm-atmosphere-motes" aria-hidden="true">
      {glints.map((glint, idx) => (
        <motion.span
          key={idx}
          className="lm-atmosphere-glint"
          style={{ left: glint.x, top: glint.y }}
          animate={
            canAnimate
              ? {
                  scale: [0.85, 1.25, 0.85],
                  opacity: [0.35, 0.9, 0.35],
                }
              : undefined
          }
          transition={{
            duration: glint.dur,
            delay: glint.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <SparkleSvg size={glint.size} color={glint.color} />
        </motion.span>
      ))}
    </div>
  );
}

/**
 * Ambient storybook decor layer visible across both mobile and desktop.
 */
export function FloatingDecorCluster({
  animatedSurprises = true,
  includeButterfly = false,
}) {
  const shouldReduceMotion = useReducedMotion();
  const canAnimate = animatedSurprises && !shouldReduceMotion;

  return (
    <div className="lm-decor-cluster" aria-hidden="true">
      <AmbientAtmosphereMotes animatedSurprises={animatedSurprises} />

      <motion.div
        className="lm-decor-cluster__item lm-decor-cluster__item--tl"
        animate={canAnimate ? { y: [0, -9, 0], rotate: [0, 5, 0] } : undefined}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <DelicateHeartIllustration size={24} />
      </motion.div>

      <motion.div
        className="lm-decor-cluster__item lm-decor-cluster__item--tr"
        animate={canAnimate ? { y: [0, 7, 0], rotate: [0, -3, 0] } : undefined}
        transition={{ duration: 5.7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <FloralSprigIllustration size={44} />
      </motion.div>

      <motion.div
        className="lm-decor-cluster__item lm-decor-cluster__item--ml"
        animate={
          canAnimate
            ? { scale: [1, 1.26, 1], opacity: [0.55, 0.96, 0.55] }
            : undefined
        }
        transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <SparkleSvg size={18} color="#D99BA8" />
      </motion.div>

      <motion.div
        className="lm-decor-cluster__item lm-decor-cluster__item--mr"
        animate={
          canAnimate
            ? { scale: [1, 1.28, 1], opacity: [0.5, 0.94, 0.5] }
            : undefined
        }
        transition={{ duration: 4.1, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <SparkleSvg size={15} color="#DFB87E" />
      </motion.div>

      <motion.div
        className="lm-decor-cluster__item lm-decor-cluster__item--bl"
        animate={canAnimate ? { y: [0, -7, 0], rotate: [0, -5, 0] } : undefined}
        transition={{ duration: 5.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <DelicateHeartIllustration size={18} />
      </motion.div>

      {includeButterfly && (
        <div className="lm-decor-cluster__item lm-decor-cluster__item--butterfly">
          <FlutteringButterfly size={44} animate={canAnimate} />
        </div>
      )}
    </div>
  );
}
