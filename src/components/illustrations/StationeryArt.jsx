import { motion, useReducedMotion } from 'framer-motion';

const INK = '#4A332D';

/**
 * Heirloom Linen Envelope with stamped botanical seal, miniature postage stamp,
 * and interactive hinged upper flap + emerging keepsake paper for Stage 4 reveal.
 */
export function HeirloomEnvelopeSvg({
  allowBreathe = true,
  isOpening = false,
  size = 380,
}) {
  const shouldReduceMotion = useReducedMotion();
  const canAnimate = allowBreathe && !shouldReduceMotion && !isOpening;

  return (
    <motion.svg
      width={size}
      height={Math.round(size * 0.72)}
      viewBox="0 0 380 274"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="lm-letter__envelope-svg"
      aria-hidden="true"
      animate={
        canAnimate ? { y: [0, -6, 0], rotate: [-0.5, 0.5, -0.5] } : undefined
      }
      transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id="envBodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F5E6D5" />
        </linearGradient>
        <linearGradient id="envInsideGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6C5CC" />
          <stop offset="100%" stopColor="#F5E5E7" />
        </linearGradient>
        <linearGradient id="envFlapGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCEEEF" />
          <stop offset="100%" stopColor="#EDC6CE" />
        </linearGradient>
        <radialGradient id="waxSealGrad" cx="36%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#CF8898" />
          <stop offset="68%" stopColor="#B06978" />
          <stop offset="100%" stopColor="#844050" />
        </radialGradient>
      </defs>

      {/* Soft Ground Shadow */}
      <ellipse cx="190" cy="256" rx="150" ry="11.5" fill="#DCC9B6" opacity="0.76" />

      {/* Envelope Back Interior Cavity (visible when flap lifts) */}
      <rect
        x="24"
        y="46"
        width="332"
        height="198"
        rx="12"
        fill="url(#envInsideGrad)"
        stroke={INK}
        strokeWidth="2"
      />

      {/* Rising Keepsake Letter Sheet During Open Animation */}
      <motion.g
        initial={{ y: 22, opacity: 0.7 }}
        animate={isOpening ? { y: -32, opacity: 1 } : { y: 12, opacity: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <rect
          x="44"
          y="58"
          width="292"
          height="148"
          rx="8"
          fill="#FFFCF7"
          stroke="#D5B58B"
          strokeWidth="1.4"
        />
        <line x1="72" y1="86" x2="210" y2="86" stroke="#D99BA8" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
        <line x1="72" y1="104" x2="300" y2="104" stroke="#E5D2C3" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="72" y1="118" x2="280" y2="118" stroke="#E5D2C3" strokeWidth="1.6" strokeLinecap="round" />
      </motion.g>

      {/* Front Envelope Pocket */}
      <path
        d="M24 54L190 166L356 54V232C356 238.6 350.6 244 344 244H36C29.4 244 24 238.6 24 232V54Z"
        fill="url(#envBodyGrad)"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Scalloped Inner Border */}
      <rect
        x="34"
        y="62"
        width="312"
        height="172"
        rx="8"
        stroke="#D99BA8"
        strokeWidth="1.15"
        strokeDasharray="5 4"
        opacity="0.72"
      />

      {/* Vintage Botanical Postage Stamp + Postmark */}
      <g>
        <rect
          x="292"
          y="64"
          width="42"
          height="50"
          rx="3"
          fill="#FAF0F0"
          stroke="#B06978"
          strokeWidth="1.2"
        />
        <circle cx="313" cy="87" r="10.5" fill="#F7E4E5" stroke="#B06978" strokeWidth="1.1" />
        <circle cx="313" cy="87" r="3.6" fill="#B06978" />
        <path d="M300 105H326" stroke="#D99BA8" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M276 76Q284 72 292 76" stroke="#B06978" strokeWidth="1" opacity="0.5" />
        <path d="M274 83Q282 79 290 83" stroke="#B06978" strokeWidth="1" opacity="0.5" />
      </g>

      {/* Pocket Diagonal Folds */}
      <path d="M26 242L158 148" stroke="#C98A97" strokeWidth="1.45" />
      <path d="M354 242L222 148" stroke="#C98A97" strokeWidth="1.45" />

      {/* Hinged Upper Triangular Flap — flips open convincingly on emergence */}
      <motion.path
        d={isOpening ? 'M24 46L190 4L356 46' : 'M24 46L190 166L356 46'}
        initial={
          isOpening && !shouldReduceMotion
            ? { d: 'M24 46L190 166L356 46' }
            : false
        }
        animate={{
          d: isOpening
            ? 'M24 46L190 4L356 46'
            : 'M24 46L190 166L356 46',
        }}
        fill="url(#envFlapGrad)"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
        transition={{ duration: shouldReduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Embossed Wax Seal */}
      <motion.g
        initial={{ scale: 1, opacity: 1, y: 0 }}
        animate={
          isOpening
            ? { scale: 0.72, opacity: 0, y: -14 }
            : canAnimate
              ? { scale: [1, 1.09, 1], opacity: 1 }
              : { scale: 1, opacity: 1 }
        }
        transition={{
          duration: isOpening ? 0.24 : 2.2,
          repeat: canAnimate ? Infinity : 0,
          ease: 'easeInOut',
        }}
        style={{ originX: '190px', originY: '162px' }}
      >
        <circle cx="190" cy="162" r="25" fill="url(#waxSealGrad)" stroke="#7B3A49" strokeWidth="1.7" />
        <circle cx="190" cy="162" r="20" stroke="#F7E4E5" strokeWidth="1.05" opacity="0.62" />
        <path
          d="M190 172C190 172 180.5 166 180.5 159.8C180.5 156.7 182.8 154.5 185.6 154.5C187.5 154.5 189 155.5 190 157C191 155.5 192.5 154.5 194.4 154.5C197.2 154.5 199.5 156.7 199.5 159.8C199.5 166 190 172 190 172Z"
          fill="#FFF8F1"
        />
      </motion.g>
    </motion.svg>
  );
}
