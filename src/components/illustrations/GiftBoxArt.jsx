import { motion, useReducedMotion } from 'framer-motion';

const INK = '#4A332D';

export function ThreeDGiftBoxSvg({
  isOpened = false,
  immediate = false,
  size = 276,
}) {
  const shouldReduceMotion = useReducedMotion();
  const skip = immediate || shouldReduceMotion;

  return (
    <svg
      width={size}
      height={Math.round(size * 0.94)}
      viewBox="0 0 276 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="lm-gift__box-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="giftFrontGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F7E8D8" />
        </linearGradient>
        <linearGradient id="giftSideGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F3E2D1" />
          <stop offset="100%" stopColor="#E1C9B2" />
        </linearGradient>
        <linearGradient id="giftLidGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCEEEF" />
          <stop offset="100%" stopColor="#E6B6C2" />
        </linearGradient>
        <linearGradient id="giftRaysGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#F5D39E" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#F7E4E5" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#FFF7EF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Ground Shadow */}
      <ellipse cx="138" cy="240" rx="94" ry="13" fill="#DCC9B6" opacity="0.8" />

      {/* Warm Celebration Light Rays */}
      {isOpened && (
        <motion.path
          d="M54 114L138 12L222 114L138 140Z"
          fill="url(#giftRaysGrad)"
          initial={skip ? false : { opacity: 0, scaleY: 0.25 }}
          animate={{ opacity: 0.94, scaleY: 1 }}
          transition={{ duration: 0.45 }}
          style={{ originX: '138px', originY: '124px' }}
        />
      )}

      {/* 3D Box Front Face */}
      <path
        d="M52 112L138 144V230L52 198V112Z"
        fill="url(#giftFrontGrad)"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="70" cy="144" r="2.3" fill="#E8C2CA" opacity="0.7" />
      <circle cx="120" cy="186" r="2.3" fill="#E8C2CA" opacity="0.7" />

      {/* 3D Box Right Face */}
      <path
        d="M224 112L138 144V230L224 198V112Z"
        fill="url(#giftSideGrad)"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="158" cy="182" r="2.3" fill="#D5B58B" opacity="0.65" />
      <circle cx="206" cy="148" r="2.3" fill="#D5B58B" opacity="0.65" />

      {/* Box Interior Rim */}
      <path
        d="M52 112L138 80L224 112L138 144L52 112Z"
        fill={isOpened ? '#D5B58B' : '#FFF7EF'}
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      {/* Satin Cross Ribbons */}
      <path d="M85 124L104 131V217L85 210V124Z" fill="#F7E4E5" stroke="#B06978" strokeWidth="1.5" />
      <path d="M172 131L191 124V210L172 217V131Z" fill="#EAC0CA" stroke="#B06978" strokeWidth="1.5" />

      {/* Keepsake Tag Hanging from Ribbon */}
      <path
        d="M104 164L118 175L112 188L98 178Z"
        fill="#FFFBF5"
        stroke="#B06978"
        strokeWidth="1.2"
      />
      <circle cx="106" cy="171" r="1.5" fill="#B06978" />

      {/* 3D Lid + Double Satin Bow */}
      <motion.g
        animate={
          isOpened
            ? { y: -56, x: -18, rotate: -20 }
            : { y: 0, x: 0, rotate: 0 }
        }
        transition={
          skip ? { duration: 0 } : { type: 'spring', stiffness: 165, damping: 14 }
        }
        style={{ originX: '138px', originY: '92px' }}
      >
        <path
          d="M40 82L138 46L236 82L138 118L40 82Z"
          fill="url(#giftLidGrad)"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M40 82L138 118V137L40 101V82Z"
          fill="#F5D3D9"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M236 82L138 118V137L236 101V82Z"
          fill="#E5B2BE"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />

        <path d="M77 69L176 105L193 99L94 63Z" fill="#FFF7EF" stroke="#B06978" strokeWidth="1.4" />
        <path d="M199 69L100 105L83 99L182 63Z" fill="#FFF7EF" stroke="#B06978" strokeWidth="1.4" />

        {/* 4-Loop Silk Bow */}
        <path
          d="M138 76C117 48 90 60 102 76C113 89 129 83 138 76Z"
          fill="#F7E4E5"
          stroke={INK}
          strokeWidth="1.9"
        />
        <path
          d="M138 76C159 48 186 60 174 76C163 89 147 83 138 76Z"
          fill="#F3C7D0"
          stroke={INK}
          strokeWidth="1.9"
        />
        <path
          d="M138 78C121 72 110 83 121 87C129 90 136 83 138 78Z"
          fill="#F9ECEF"
          stroke="#B06978"
          strokeWidth="1.4"
        />
        <path
          d="M138 78C155 72 166 83 155 87C147 90 140 83 138 78Z"
          fill="#EDC4CE"
          stroke="#B06978"
          strokeWidth="1.4"
        />
        <circle cx="138" cy="77" r="9" fill="#D5B58B" stroke={INK} strokeWidth="1.9" />
      </motion.g>
    </svg>
  );
}
