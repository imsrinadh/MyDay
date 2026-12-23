import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Flower2 } from 'lucide-react';
import { EditorialButton } from '../common/EditorialButton';
import { STORYBOOK_EASE } from '../common/StorybookMotion';
import { GrandStorybookBouquet } from '../illustrations/BotanicalBouquetArt';
import {
  BotanicalCornerGarland,
  FlutteringButterfly,
} from '../illustrations/StorybookScenery';
import './FlowerSurpriseStage.css';

const PETAL_DRIFTS = [
  { id: 1, left: '16%', delay: 0.2, duration: 6.4, rotate: -18, size: 'md' },
  { id: 2, left: '52%', delay: 1.4, duration: 7.0, rotate: 16, size: 'sm' },
  { id: 3, left: '82%', delay: 0.8, duration: 6.6, rotate: -22, size: 'md' },
];

export function FlowerSurpriseStage({
  recipientName,
  photoUrl,
  animatedSurprises,
  onContinue,
}) {
  const shouldReduceMotion = useReducedMotion();
  const immediate = shouldReduceMotion || !animatedSurprises;
  const allowSway = animatedSurprises && !shouldReduceMotion;
  const [bloomComplete, setBloomComplete] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setBloomComplete(true);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setBloomComplete(true);
    }, 650);

    return () => window.clearTimeout(timer);
  }, [immediate]);

  return (
    <section className="lm-flower" aria-labelledby="flower-stage-heading">
      <div className="lm-flower__conservatory">
        <div className="lm-flower__garland-left" aria-hidden="true">
          <BotanicalCornerGarland side="left" />
        </div>
        <div className="lm-flower__garland-right" aria-hidden="true">
          <BotanicalCornerGarland side="right" />
        </div>

        <div className="lm-flower__butterfly-a" aria-hidden="true">
          <FlutteringButterfly size={40} animate={allowSway} />
        </div>
        <div className="lm-flower__butterfly-b" aria-hidden="true">
          <FlutteringButterfly size={32} color="#FFF7EF" animate={allowSway} />
        </div>

        {/* Falling sculpted rose petals across both mobile & desktop */}
        {!immediate && (
          <div className="lm-flower__petals-layer" aria-hidden="true">
            {PETAL_DRIFTS.map((petal) => (
              <motion.svg
                key={petal.id}
                width={petal.size === 'md' ? 18 : 13}
                height={petal.size === 'md' ? 22 : 16}
                viewBox="0 0 20 24"
                fill="none"
                className="lm-flower__petal-svg"
                style={{ left: petal.left }}
                initial={{ y: -24, opacity: 0, rotate: petal.rotate }}
                animate={{
                  y: [0, 440],
                  x: [0, petal.id % 2 === 0 ? 28 : -24, petal.id % 2 === 0 ? -12 : 14],
                  opacity: [0, 0.9, 0.8, 0],
                  rotate: [petal.rotate, petal.rotate + 65, petal.rotate + 135],
                }}
                transition={{
                  duration: petal.duration,
                  delay: petal.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <path
                  d="M10 1C15 5 18 11 16 17C14 21 9 23 6 20C2 16 3 8 10 1Z"
                  fill={petal.size === 'md' ? '#F7DCE0' : '#FCEBED'}
                  stroke="#C98A97"
                  strokeWidth="1"
                />
              </motion.svg>
            ))}
          </div>
        )}

        <p className="lm-eyebrow lm-flower__eyebrow">
          <Flower2 size={14} aria-hidden="true" />
          <span>Chapter Three · Flower Surprise</span>
        </p>

        <h1 id="flower-stage-heading" className="lm-heading-display lm-flower__title">
          A Little Bouquet, Just for You
        </h1>

        <div className="lm-flower__stage">
          <div className="lm-flower__arch-halo" aria-hidden="true" />
          {!immediate && (
            <div className="lm-flower__pollen-layer" aria-hidden="true">
              {[
                { x: '44%', y: '34%', delay: 0 },
                { x: '54%', y: '28%', delay: 0.8 },
                { x: '48%', y: '42%', delay: 1.5 },
              ].map((dot, i) => (
                <motion.span
                  key={i}
                  className="lm-flower__pollen-dot"
                  style={{ left: dot.x, top: dot.y }}
                  animate={{ y: [0, -28, -42], opacity: [0, 0.9, 0], scale: [0.6, 1.15, 0.7] }}
                  transition={{ duration: 3.4, delay: dot.delay, repeat: Infinity, ease: 'easeOut' }}
                />
              ))}
            </div>
          )}
          <GrandStorybookBouquet
            immediate={immediate}
            allowSway={allowSway}
            bloomComplete={bloomComplete}
          />

          {photoUrl && (
            <motion.div
              className="lm-flower__cameo"
              initial={immediate ? false : { opacity: 0, scale: 0.88, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: 3.5 }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.06, rotate: 0 }}
              transition={{ duration: 0.55, delay: immediate ? 0 : 0.35, ease: STORYBOOK_EASE }}
            >
              <img
                src={photoUrl}
                alt={`${recipientName}'s keepsake portrait beside the bouquet`}
                className="lm-flower__cameo-img"
              />
            </motion.div>
          )}
        </div>

        <motion.div
          className="lm-flower__message-box"
          initial={immediate ? false : { opacity: 0, y: 12 }}
          animate={bloomComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.45, ease: STORYBOOK_EASE }}
        >
          <p className="lm-handwritten lm-flower__message">
            &ldquo;Like these flowers, may your life bloom with happiness, love and beautiful memories, {recipientName}.&rdquo;
          </p>

          {bloomComplete && (
            <div className="lm-flower__actions">
              <EditorialButton variant="primary" size="lg" onClick={onContinue}>
                <span>Continue</span>
                <ArrowRight size={17} aria-hidden="true" />
              </EditorialButton>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
