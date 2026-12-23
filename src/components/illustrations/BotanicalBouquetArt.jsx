import { motion, useReducedMotion } from 'framer-motion';

/**
 * Soft-shaded watercolor garden rose with overlapping translucent silk petals
 * and zero harsh cartoon outlines.
 */
function WatercolorRose({
  cx,
  cy,
  scale = 1,
  rotation = 0,
  idSuffix,
  palette = 'rose',
  skipMotion = false,
  delay = 0.2,
  allowSway = true,
}) {
  const palettes = {
    rose: { outer: '#F6CCD4', mid: '#E897A8', inner: '#C96A7E', core: '#9E465A' },
    blush: { outer: '#FCE8EA', mid: '#F4BCC6', inner: '#DF8A9C', core: '#B65D71' },
    cream: { outer: '#FFF9F2', mid: '#F9E6DA', inner: '#E9BFB9', core: '#C88D88' },
    peach: { outer: '#FCEEE4', mid: '#F3CBB9', inner: '#DF9B89', core: '#B86E5E' },
  };
  const c = palettes[palette] || palettes.rose;

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <motion.g
        initial={skipMotion ? false : { opacity: 0, scale: 0.2, rotate: rotation - 18 }}
        animate={
          allowSway && !skipMotion
            ? {
                opacity: 1,
                scale: [scale, scale * 1.03, scale],
                rotate: [rotation - 1.6, rotation + 1.6, rotation - 1.6],
              }
            : { opacity: 1, scale, rotate: rotation }
        }
        transition={
          skipMotion
            ? { duration: 0 }
            : allowSway
              ? {
                  opacity: { duration: 0.35, delay },
                  scale: { duration: 4.2, delay: delay + 0.3, repeat: Infinity, ease: 'easeInOut' },
                  rotate: { duration: 4.8, delay: delay + 0.3, repeat: Infinity, ease: 'easeInOut' },
                }
              : { type: 'spring', stiffness: 180, damping: 14, delay }
        }
        style={{ transformOrigin: '0px 0px' }}
      >
        <defs>
          <radialGradient id={`rose-glow-${idSuffix}`} cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="42%" stopColor={c.outer} />
            <stop offset="100%" stopColor={c.mid} />
          </radialGradient>
        </defs>

        {/* Soft Outer Ruffled Petals */}
        <path
          d="M0 -34C13 -37 25 -30 29 -18C37 -11 39 5 30 18C27 31 13 37 0 33C-13 37 -27 31 -30 18C-39 5 -37 -11 -29 -18C-25 -30 -13 -37 0 -34Z"
          fill={`url(#rose-glow-${idSuffix})`}
          stroke={c.inner}
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        {/* Sculpted Overlapping Mid Petals */}
        <path
          d="M-28 -4C-28 -22 -11 -32 4 -25C-8 -16 -14 -4 -11 10C-21 8 -28 3 -28 -4Z"
          fill={c.mid}
          opacity="0.88"
        />
        <path
          d="M28 -4C28 -22 11 -32 -4 -25C8 -16 14 -4 11 10C21 8 28 3 28 -4Z"
          fill={c.mid}
          opacity="0.82"
        />
        <path
          d="M-21 15C-11 30 11 30 21 15C10 21 -10 21 -21 15Z"
          fill={c.mid}
          opacity="0.92"
        />
        {/* Deep Velvety Inner Rose Cup */}
        <path
          d="M0 -16C12 -16 19 -7 16 5C13 15 -12 16 -16 5C-19 -6 -11 -16 0 -16Z"
          fill={c.inner}
        />
        <path
          d="M-8 -5C-7 -12 5 -13 10 -6C13 1 6 8 -3 7C-9 6 -11 -1 -6 -5"
          fill={c.core}
          opacity="0.72"
        />
        {/* Luminous Highlight Swirl & Golden Pollen Heart */}
        <path
          d="M-5 -2C-4 -7 4 -8 6 -3C8 1 3 5 -2 4"
          fill="none"
          stroke="#FFF8F6"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.82"
        />
        <circle cx="0" cy="-1" r="2.6" fill="#F6DFB2" opacity="0.9" />
      </motion.g>
    </g>
  );
}

/**
 * Tilted watercolor tulip bud accent for organic silhouette variety.
 */
function WatercolorTulip({
  cx,
  cy,
  rotation = 0,
  scale = 1,
  colorLight = '#FBE2E6',
  colorDeep = '#DF95A4',
  skipMotion = false,
  delay = 0.22,
}) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <motion.g
        initial={skipMotion ? false : { opacity: 0, scale: 0.2, rotate: rotation - 10 }}
        animate={{ opacity: 1, scale, rotate: rotation }}
        transition={
          skipMotion ? { duration: 0 } : { type: 'spring', stiffness: 185, damping: 14, delay }
        }
        style={{ transformOrigin: '0px 18px' }}
      >
        <path
          d="M0 18C-14 14 -19 -4 -12 -18C-6 -12 -2 -6 0 -2C2 -6 6 -12 12 -18C19 -4 14 14 0 18Z"
          fill={colorDeep}
        />
        <path
          d="M0 18C-10 14 -12 -2 -4 -18C0 -10 4 -10 8 -16C12 -2 10 14 0 18Z"
          fill={colorLight}
          opacity="0.9"
        />
      </motion.g>
    </g>
  );
}

export function GrandStorybookBouquet({
  immediate = false,
  allowSway = true,
  bloomComplete = false,
}) {
  const shouldReduceMotion = useReducedMotion();
  const skipMotion = immediate || shouldReduceMotion;

  const wrapTransition = (delay) =>
    skipMotion ? { duration: 0 } : { duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] };

  const leafTransition = (delay) =>
    skipMotion ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 15, delay };

  return (
    <motion.svg
      width="520"
      height="460"
      viewBox="0 0 520 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="lm-flower__bouquet-svg"
      role="img"
      aria-label={
        bloomComplete
          ? 'A lush watercolor birthday bouquet of layered blush, cream, and dusty-rose garden roses, tulip buds, baby’s breath, and sage eucalyptus wrapped in vellum paper with a flowing silk ribbon'
          : 'A birthday bouquet blooming'
      }
      animate={
        allowSway && !skipMotion
          ? { rotate: [-2.2, 2.2, -2.2], y: [0, -6, 0] }
          : undefined
      }
      transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
      style={{ originX: '260px', originY: '415px' }}
    >
      <defs>
        <radialGradient id="bouquetSunAura" cx="50%" cy="38%" r="54%">
          <stop offset="0%" stopColor="#F8DCE0" stopOpacity="0.95" />
          <stop offset="56%" stopColor="#FBEEDF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFF7EF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vellumWrapOuter" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="52%" stopColor="#F5E7D7" />
          <stop offset="100%" stopColor="#DFC6AC" />
        </linearGradient>
        <linearGradient id="vellumWrapFold" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#F9EFE4" />
          <stop offset="100%" stopColor="#E6D0B8" />
        </linearGradient>
        <linearGradient id="tissueInner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCEEF0" />
          <stop offset="100%" stopColor="#ECCFD5" />
        </linearGradient>
        <linearGradient id="silkRibbonGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E5A2B0" />
          <stop offset="100%" stopColor="#B86B7C" />
        </linearGradient>
      </defs>

      {/* Warm Sunlit Glow */}
      <circle cx="260" cy="184" r="196" fill="url(#bouquetSunAura)" />

      {/* Soft Layered Back Tissue Paper */}
      <motion.path
        d="M112 224C138 158 194 128 260 132C326 128 382 158 408 224L260 422L112 224Z"
        fill="url(#tissueInner)"
        opacity="0.92"
        initial={skipMotion ? false : { opacity: 0, scale: 0.88 }}
        animate={{ opacity: 0.92, scale: 1 }}
        transition={wrapTransition(0)}
        style={{ originX: '260px', originY: '330px' }}
      />

      {/* Curving Organic Botanical Stems */}
      {[
        { d: 'M208 240C160 190 120 144 98 98', stroke: '#6E8E75', delay: 0.04 },
        { d: 'M312 240C360 190 400 144 422 98', stroke: '#6E8E75', delay: 0.06 },
        { d: 'M260 236C256 172 252 114 256 54', stroke: '#5B7C62', delay: 0.03 },
      ].map((stem, i) => (
        <motion.path
          key={i}
          d={stem.d}
          stroke={stem.stroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={skipMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={wrapTransition(stem.delay)}
        />
      ))}

      {/* Soft Watercolor Sage & Eucalyptus Leaves */}
      {[
        { d: 'M146 226C106 202 78 206 72 228C96 246 128 242 146 226Z', fill: '#BBD1BF', delay: 0.1 },
        { d: 'M374 226C414 202 442 206 448 228C424 246 392 242 374 226Z', fill: '#BBD1BF', delay: 0.12 },
        { d: 'M140 166C102 132 74 136 66 160C92 182 122 180 140 166Z', fill: '#CDE0D0', delay: 0.14 },
        { d: 'M380 166C418 132 446 136 454 160C428 182 398 180 380 166Z', fill: '#CDE0D0', delay: 0.16 },
        { d: 'M200 108C178 70 152 68 144 88C162 110 184 116 200 108Z', fill: '#C4DAC8', delay: 0.16 },
        { d: 'M320 108C342 70 368 68 376 88C358 110 336 116 320 108Z', fill: '#C4DAC8', delay: 0.18 },
      ].map((leaf, i) => (
        <motion.path
          key={i}
          d={leaf.d}
          fill={leaf.fill}
          stroke="#6A8A71"
          strokeWidth="1"
          strokeOpacity="0.55"
          initial={skipMotion ? false : { opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={leafTransition(leaf.delay)}
          style={{ originX: '260px', originY: '205px' }}
        />
      ))}

      {/* Graceful Tilted Tulip Buds at Outer Silhouette */}
      <WatercolorTulip cx={112} cy={126} rotation={-34} scale={0.95} colorLight="#FCE8EB" colorDeep="#DC8E9E" skipMotion={skipMotion} delay={0.18} />
      <WatercolorTulip cx={408} cy={126} rotation={34} scale={0.95} colorLight="#FFF4EC" colorDeep="#E8B4AE" skipMotion={skipMotion} delay={0.2} />

      {/* Back Layer Watercolor Roses */}
      <WatercolorRose cx={196} cy={118} scale={0.94} rotation={-14} idSuffix="tl" palette="cream" skipMotion={skipMotion} delay={0.2} allowSway={allowSway} />
      <WatercolorRose cx={324} cy={118} scale={0.94} rotation={16} idSuffix="tr" palette="blush" skipMotion={skipMotion} delay={0.22} allowSway={allowSway} />

      {/* Mid Side Roses */}
      <WatercolorRose cx={150} cy={176} scale={1.08} rotation={-20} idSuffix="ml" palette="rose" skipMotion={skipMotion} delay={0.26} allowSway={allowSway} />
      <WatercolorRose cx={370} cy={176} scale={1.08} rotation={20} idSuffix="mr" palette="peach" skipMotion={skipMotion} delay={0.28} allowSway={allowSway} />

      {/* Grand Center Hero Rose */}
      <WatercolorRose cx={260} cy={148} scale={1.32} rotation={-3} idSuffix="hero" palette="rose" skipMotion={skipMotion} delay={0.31} allowSway={allowSway} />

      {/* Foreground Nestled Roses Bridging Into Wrap */}
      <WatercolorRose cx={208} cy={210} scale={0.98} rotation={-10} idSuffix="bl" palette="blush" skipMotion={skipMotion} delay={0.35} allowSway={allowSway} />
      <WatercolorRose cx={312} cy={210} scale={0.98} rotation={12} idSuffix="br" palette="cream" skipMotion={skipMotion} delay={0.37} allowSway={allowSway} />

      {/* Baby's Breath Sprigs & Chamomile */}
      {[
        { cx: 260, cy: 84, r: 4.2, fill: '#FFFDF9' },
        { cx: 247, cy: 90, r: 3.4, fill: '#FFFDF9' },
        { cx: 273, cy: 90, r: 3.4, fill: '#FFFDF9' },
        { cx: 122, cy: 196, r: 4, fill: '#F5DFB6' },
        { cx: 398, cy: 196, r: 4, fill: '#F5DFB6' },
        { cx: 260, cy: 214, r: 5, fill: '#FFFDF9' },
      ].map((dot, idx) => (
        <motion.circle
          key={idx}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill={dot.fill}
          stroke="#C893A0"
          strokeWidth="0.9"
          initial={skipMotion ? false : { opacity: 0, scale: 0 }}
          animate={{ opacity: 0.95, scale: 1 }}
          transition={leafTransition(0.4 + idx * 0.02)}
        />
      ))}

      {/* Sculpted Layered Vellum Paper Sleeve + Flowing Silk Bow */}
      <motion.g
        initial={skipMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={wrapTransition(0.08)}
      >
        {/* Left Folded Vellum Wing */}
        <path
          d="M142 232L260 422L218 248C190 245 164 239 142 232Z"
          fill="url(#vellumWrapFold)"
          stroke="#A68B74"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Right Folded Vellum Wing */}
        <path
          d="M378 232L260 422L302 248C330 245 356 239 378 232Z"
          fill="url(#vellumWrapFold)"
          stroke="#A68B74"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Front Center Vellum Cone */}
        <path
          d="M168 242C200 256 230 262 260 262C290 262 320 256 352 242L260 422L168 242Z"
          fill="url(#vellumWrapOuter)"
          stroke="#9A7E68"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Silk Satin Bow & Flowing Tails */}
        <path
          d="M216 336C194 316 184 340 206 348L260 342L314 348C336 340 326 316 304 336L260 342Z"
          fill="url(#silkRibbonGrad)"
          stroke="#8E4B5B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M254 344C244 368 232 386 224 402" stroke="#B86B7C" strokeWidth="4.6" strokeLinecap="round" />
        <path d="M266 344C276 368 288 386 296 402" stroke="#B86B7C" strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="260" cy="342" r="8" fill="#CE7F90" stroke="#8E4B5B" strokeWidth="1.2" />
      </motion.g>
    </motion.svg>
  );
}
