import { motion, useReducedMotion } from 'framer-motion';

const INK = '#4A332D';

export function ArtisanBalloonSvg({
  id,
  colorLight,
  colorDark,
  strokeHex,
  ribbonHex,
  shapeVariant = 0,
}) {
  const gradId = `balloon-grad-${id}`;
  const isRound = shapeVariant % 2 === 1;

  return (
    <svg
      width="142"
      height="224"
      viewBox="0 0 142 224"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="lm-balloon-svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="34%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.96" />
          <stop offset="25%" stopColor={colorLight} />
          <stop offset="100%" stopColor={colorDark} />
        </radialGradient>
      </defs>

      {/* Flowing Silk String */}
      <path
        d="M71 142C71 160 55 170 71 186C84 198 60 210 71 222"
        stroke={ribbonHex}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Tiny Silk Bow at Knot */}
      <path
        d="M71 140C61 134 54 140 60 145C64 147 69 143 71 140Z"
        fill={colorLight}
        stroke={strokeHex}
        strokeWidth="1.35"
      />
      <path
        d="M71 140C81 134 88 140 82 145C78 147 73 143 71 140Z"
        fill={colorLight}
        stroke={strokeHex}
        strokeWidth="1.35"
      />

      {/* Knot */}
      <path
        d="M63 136L71 127L79 136H63Z"
        fill={colorDark}
        stroke={strokeHex}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Sculpted Glossy Balloon Body */}
      {isRound ? (
        <ellipse
          cx="71"
          cy="71"
          rx="51"
          ry="56"
          fill={`url(#${gradId})`}
          stroke={strokeHex}
          strokeWidth="2.1"
        />
      ) : (
        <path
          d="M71 11C39 11 19 35 19 69C19 102 46 128 71 130C96 128 123 102 123 69C123 35 103 11 71 11Z"
          fill={`url(#${gradId})`}
          stroke={strokeHex}
          strokeWidth="2.1"
        />
      )}

      {/* Pearlized Specular Crescent + Soft Catchlight */}
      <path
        d="M41 38C34 50 33 65 37 78"
        stroke="#FFFDF9"
        strokeWidth="4.8"
        strokeLinecap="round"
        opacity="0.86"
      />
      <circle cx="46" cy="27" r="3.8" fill="#FFFDF9" opacity="0.94" />
      <path
        d="M96 98C105 90 110 78 111 66"
        stroke="#FFFDF9"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

/**
 * Illustrated golden star keepsake medallion tracker integrated directly into the sky scene.
 */
export function WishMedallionTracker({ total = 4, unlockedCount = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="lm-medallion-tracker" role="status" aria-live="polite">
      <div className="lm-medallion-tracker__cord" aria-hidden="true">
        {Array.from({ length: total }).map((_, idx) => {
          const isLit = idx < unlockedCount;
          return (
            <motion.span
              key={idx}
              className={`lm-medallion-tracker__star ${
                isLit ? 'lm-medallion-tracker__star--lit' : ''
              }`}
              animate={
                isLit && !shouldReduceMotion
                  ? { scale: [1, 1.24, 1], rotate: [0, 8, 0] }
                  : undefined
              }
              transition={{ duration: 0.45 }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2.4L14.7 8.2L21 9L16.3 13.4L17.5 19.7L12 16.5L6.5 19.7L7.7 13.4L3 9L9.3 8.2L12 2.4Z"
                  fill={isLit ? '#E9C896' : '#FFFBF5'}
                  stroke={isLit ? INK : '#B06978'}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
          );
        })}
      </div>
      <span className="lm-medallion-tracker__label">
        {unlockedCount} of {total} wishes discovered
      </span>
    </div>
  );
}
