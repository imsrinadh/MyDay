import { motion, useReducedMotion } from 'framer-motion';

const INK = '#4A332D';

export function PipBirthdayBear({
  mood = 'welcoming',
  size = 200,
  animate = true,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const canAnimate = animate && !shouldReduceMotion;

  const isCelebrating = mood === 'celebrating';
  const isNudged = mood === 'nudged';

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      animate={
        canAnimate
          ? isCelebrating
            ? { y: [0, -14, 0], rotate: [-3.5, 3.5, -3.5] }
            : isNudged
              ? { y: [0, -16, 0], rotate: [-6, 6, 0] }
              : { y: [0, -10, 0], rotate: [-1.5, 1.5, -1.5] }
          : undefined
      }
      transition={{
        duration: isCelebrating ? 1.55 : isNudged ? 0.58 : 2.6,
        repeat: isNudged ? 0 : Infinity,
        ease: 'easeInOut',
      }}
    >
      <defs>
        <radialGradient id="pipBodyGrad" cx="40%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="56%" stopColor="#FAF0E4" />
          <stop offset="100%" stopColor="#E6CEB7" />
        </radialGradient>
        <radialGradient id="pipBellyGrad" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FCEEEF" />
        </radialGradient>
        <linearGradient id="pipHatGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCEBED" />
          <stop offset="100%" stopColor="#D48F9E" />
        </linearGradient>
        <linearGradient id="pipScarfGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#DF9FAE" />
          <stop offset="50%" stopColor="#C47889" />
          <stop offset="100%" stopColor="#A85A6C" />
        </linearGradient>
      </defs>

      {/* Soft Warm Ground Shadow */}
      <ellipse cx="100" cy="182" rx="52" ry="9.5" fill="#DCC8B4" opacity="0.78" />

      {/* Ears with Subtle Wiggle */}
      <motion.g
        animate={canAnimate ? { rotate: [-2.2, 2.2, -2.2] } : undefined}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '100px', originY: '66px' }}
      >
        <circle cx="58" cy="54" r="18.5" fill="url(#pipBodyGrad)" stroke={INK} strokeWidth="2.1" />
        <circle cx="58" cy="54" r="9.8" fill="#F4CFD5" />
        <circle cx="142" cy="54" r="18.5" fill="url(#pipBodyGrad)" stroke={INK} strokeWidth="2.1" />
        <circle cx="142" cy="54" r="9.8" fill="#F4CFD5" />
      </motion.g>

      {/* Party Hat with Gold Pom-Pom */}
      <path
        d="M80 45L100 10L120 45Z"
        fill="url(#pipHatGrad)"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M85 35L115 35" stroke="#FFF8F0" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
      <path d="M90 25L110 25" stroke="#EFE0C4" strokeWidth="2" strokeLinecap="round" opacity="0.92" />
      <circle cx="100" cy="10" r="6.4" fill="#E9C896" stroke={INK} strokeWidth="1.8" />
      <circle cx="98.2" cy="8.2" r="2" fill="#FFFDF9" opacity="0.75" />

      {/* Head */}
      <ellipse cx="100" cy="80" rx="40" ry="35" fill="url(#pipBodyGrad)" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="100" cy="91" rx="16.8" ry="12.6" fill="#FFFDF9" />
      <ellipse cx="73" cy="88" rx="7.6" ry="4.5" fill="#F2BAC4" opacity="0.84" />
      <ellipse cx="127" cy="88" rx="7.6" ry="4.5" fill="#F2BAC4" opacity="0.84" />

      {/* Gentle Eyebrows + Catchlight Eyes */}
      <path d="M78 67C81 65 85 65 88 67" stroke={INK} strokeWidth="1.35" strokeLinecap="round" opacity="0.65" />
      <path d="M112 67C115 65 119 65 122 67" stroke={INK} strokeWidth="1.35" strokeLinecap="round" opacity="0.65" />

      {isCelebrating ? (
        <>
          <path d="M77 76C80 71 86 71 89 76" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M111 76C114 71 120 71 123 76" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <motion.g
          animate={canAnimate ? { scaleY: [1, 1, 0.12, 1, 1] } : undefined}
          transition={{ duration: 4.4, times: [0, 0.45, 0.48, 0.51, 1], repeat: Infinity }}
          style={{ originX: '100px', originY: '76px' }}
        >
          <circle cx="83" cy="76" r="4" fill={INK} />
          <circle cx="81.6" cy="74.5" r="1.4" fill="#FFFDF9" />
          <circle cx="117" cy="76" r="4" fill={INK} />
          <circle cx="115.6" cy="74.5" r="1.4" fill="#FFFDF9" />
        </motion.g>
      )}

      {/* Nose & Warm Smile */}
      <ellipse cx="100" cy="86" rx="5.1" ry="3.7" fill={INK} />
      <ellipse cx="98.8" cy="85" rx="1.6" ry="0.85" fill="#FFF7EF" opacity="0.48" />
      <path
        d={isCelebrating ? 'M91 94C96 99.5 104 99.5 109 94' : 'M94 94C97.5 97.5 102.5 97.5 106 94'}
        stroke={INK}
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Torso */}
      <ellipse cx="100" cy="142" rx="37" ry="36" fill="url(#pipBodyGrad)" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="100" cy="145" rx="22" ry="23" fill="url(#pipBellyGrad)" />

      {/* Festive Silk Scarf */}
      <path
        d="M68 111C84 123 116 123 132 111C130 120 122 126 100 126C78 126 70 120 68 111Z"
        fill="url(#pipScarfGrad)"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M95 123L89 138L99 134L107 139L105 123Z"
        fill="#D99BA8"
        stroke={INK}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      {/* Left Arm */}
      <ellipse
        cx="60"
        cy="137"
        rx="11"
        ry="18"
        transform="rotate(24 60 137)"
        fill="url(#pipBodyGrad)"
        stroke={INK}
        strokeWidth="2.1"
      />

      {/* Right Waving Arm + Prop */}
      <motion.g
        animate={canAnimate ? { rotate: isCelebrating ? [-12, 16, -12] : [-5, 7, -5] } : undefined}
        transition={{ duration: isCelebrating ? 1.15 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '132px', originY: '128px' }}
      >
        <ellipse
          cx="142"
          cy="128"
          rx="11"
          ry="18"
          transform="rotate(-38 142 128)"
          fill="url(#pipBodyGrad)"
          stroke={INK}
          strokeWidth="2.1"
        />

        {!isCelebrating ? (
          <g>
            <path d="M148 118C153 106 160 101 164 94" stroke="#B06978" strokeWidth="1.6" strokeLinecap="round" />
            <path
              d="M167 96C167 96 154 88 154 79.5C154 75 157.8 72 162 72C164.6 72 166.2 73.4 167 75.5C167.8 73.4 169.4 72 172 72C176.2 72 180 75 180 79.5C180 88 167 96 167 96Z"
              fill="#E39CA9"
              stroke={INK}
              strokeWidth="1.5"
            />
          </g>
        ) : (
          <g>
            <line x1="145" y1="126" x2="162" y2="86" stroke="#866E65" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M162 86L184 95L164 106Z"
              fill="#E9C896"
              stroke={INK}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="182" cy="76" r="3" fill="#D99BA8" />
            <circle cx="190" cy="87" r="2.5" fill="#E5C396" />
          </g>
        )}
      </motion.g>

      {/* Feet with Soft Rose Paw Pads */}
      <ellipse cx="78" cy="175" rx="14.5" ry="10" fill="url(#pipBodyGrad)" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="78" cy="176" rx="7" ry="4.5" fill="#F2C8CE" />
      <ellipse cx="122" cy="175" rx="14.5" ry="10" fill="url(#pipBodyGrad)" stroke={INK} strokeWidth="2.1" />
      <ellipse cx="122" cy="176" rx="7" ry="4.5" fill="#F2C8CE" />
    </motion.svg>
  );
}

export function MimiBunnyCompanion({
  mood = 'celebrating',
  size = 200,
  animate = true,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const canAnimate = animate && !shouldReduceMotion;
  const isCelebrating = mood === 'celebrating';

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      animate={
        canAnimate
          ? isCelebrating
            ? { y: [0, -14, 0], rotate: [3.2, -3.2, 3.2] }
            : { y: [0, -9, 0], rotate: [1.2, -1.2, 1.2] }
          : undefined
      }
      transition={{
        duration: isCelebrating ? 1.65 : 2.8,
        delay: 0.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <defs>
        <radialGradient id="mimiBodyGrad" cx="45%" cy="35%" r="66%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#FAF1E8" />
          <stop offset="100%" stopColor="#E9D4C8" />
        </radialGradient>
        <linearGradient id="mimiDressGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F9E1E4" />
          <stop offset="100%" stopColor="#D694A2" />
        </linearGradient>
      </defs>

      {/* Ground Shadow */}
      <ellipse cx="100" cy="182" rx="48" ry="9" fill="#DCC8B4" opacity="0.74" />

      {/* Tall Storybook Bunny Ears with Subtle Twitch */}
      <motion.g
        animate={canAnimate ? { rotate: [2, -2, 2] } : undefined}
        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '100px', originY: '72px' }}
      >
        <ellipse cx="81" cy="42" rx="11.5" ry="30" transform="rotate(-11 81 42)" fill="url(#mimiBodyGrad)" stroke={INK} strokeWidth="2.1" />
        <ellipse cx="81" cy="43" rx="5.8" ry="20" transform="rotate(-11 81 43)" fill="#F5CCD3" />

        <ellipse cx="119" cy="42" rx="11.5" ry="30" transform="rotate(11 119 42)" fill="url(#mimiBodyGrad)" stroke={INK} strokeWidth="2.1" />
        <ellipse cx="119" cy="43" rx="5.8" ry="20" transform="rotate(11 119 43)" fill="#F5CCD3" />

        {/* Silk Hair Bow */}
        <path d="M123 64C116 56 108 61 114 67C118 70 122 67 123 64Z" fill="#DF9BA9" stroke={INK} strokeWidth="1.5" />
        <path d="M124 64C133 56 140 62 133 67C129 70 125 67 124 64Z" fill="#DF9BA9" stroke={INK} strokeWidth="1.5" />
        <circle cx="123.5" cy="64" r="3" fill="#E9C896" stroke={INK} strokeWidth="1.3" />
      </motion.g>

      {/* Head */}
      <ellipse cx="100" cy="86" rx="35" ry="31" fill="url(#mimiBodyGrad)" stroke={INK} strokeWidth="2.1" />

      {/* Cheeks & Brows */}
      <ellipse cx="77" cy="93" rx="7.2" ry="4.2" fill="#F2BAC4" opacity="0.82" />
      <ellipse cx="123" cy="93" rx="7.2" ry="4.2" fill="#F2BAC4" opacity="0.82" />
      <path d="M81 74C84 72 88 72 90 74" stroke={INK} strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
      <path d="M110 74C112 72 116 72 119 74" stroke={INK} strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />

      {/* Happy Eyes */}
      {isCelebrating ? (
        <>
          <path d="M80 83C83 78 88 78 91 83" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
          <path d="M109 83C112 78 117 78 120 83" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
        </>
      ) : (
        <motion.g
          animate={canAnimate ? { scaleY: [1, 1, 0.12, 1, 1] } : undefined}
          transition={{ duration: 4.8, times: [0, 0.45, 0.48, 0.51, 1], repeat: Infinity, delay: 0.4 }}
          style={{ originX: '100px', originY: '83px' }}
        >
          <circle cx="85" cy="83" r="3.6" fill={INK} />
          <circle cx="83.8" cy="81.8" r="1.2" fill="#FFFDF9" />
          <circle cx="115" cy="83" r="3.6" fill={INK} />
          <circle cx="113.8" cy="81.8" r="1.2" fill="#FFFDF9" />
        </motion.g>
      )}

      {/* Button Nose & Smile */}
      <ellipse cx="100" cy="90" rx="3.8" ry="2.8" fill="#D99BA8" stroke={INK} strokeWidth="1.3" />
      <path d="M94 96C97 99.5 103 99.5 106 96" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />

      {/* Scalloped Party Capelet */}
      <path
        d="M72 117C64 139 60 158 63 167H137C140 158 136 139 128 117Z"
        fill="url(#mimiDressGrad)"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M77 120C88 127 112 127 123 120" stroke="#FFFDF9" strokeWidth="2" strokeLinecap="round" opacity="0.88" />
      <path d="M74 156C88 161 112 161 126 156" stroke="#FFFDF9" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.72" />

      {/* Paws */}
      <ellipse cx="62" cy="138" rx="10" ry="15" transform="rotate(32 62 138)" fill="url(#mimiBodyGrad)" stroke={INK} strokeWidth="2" />
      <ellipse cx="138" cy="138" rx="10" ry="15" transform="rotate(-32 138 138)" fill="url(#mimiBodyGrad)" stroke={INK} strokeWidth="2" />

      {/* Feet */}
      <ellipse cx="81" cy="175" rx="13" ry="9" fill="url(#mimiBodyGrad)" stroke={INK} strokeWidth="2" />
      <ellipse cx="119" cy="175" rx="13" ry="9" fill="url(#mimiBodyGrad)" stroke={INK} strokeWidth="2" />

      {/* Golden Confetti Wand */}
      <motion.g
        animate={canAnimate ? { rotate: [-6, 8, -6] } : undefined}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '54px', originY: '132px' }}
      >
        <line x1="54" y1="132" x2="34" y2="95" stroke="#866E65" strokeWidth="2.1" strokeLinecap="round" />
        <path
          d="M32 76L36 86L47 86.8L38.5 93.2L41.5 103.5L32 97.5L22.5 103.5L25.5 93.2L17 86.8L28 86Z"
          fill="#E9C896"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </motion.g>
    </motion.svg>
  );
}
