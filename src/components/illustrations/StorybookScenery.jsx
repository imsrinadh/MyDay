import { motion, useReducedMotion } from 'framer-motion';

const INK = '#4A332D';

export function FlutteringButterfly({
  size = 44,
  color = '#F7E4E5',
  accent = '#B06978',
  animate = true,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const canAnimate = animate && !shouldReduceMotion;

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      animate={
        canAnimate
          ? {
              y: [0, -18, -28, -8, 0],
              x: [0, 24, -8, 16, 0],
              rotate: [-6, 8, -4, 6, -6],
            }
          : undefined
      }
      transition={{ duration: 7.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <motion.g
        animate={canAnimate ? { scaleX: [1, 0.42, 1] } : undefined}
        transition={{ duration: 0.72, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '28px', originY: '28px' }}
      >
        {/* Upper Wings */}
        <path
          d="M27 26C19 10 5 12 7.5 23.5C9.5 31 18.5 32 27 28Z"
          fill={color}
          stroke={accent}
          strokeWidth="1.35"
        />
        <path
          d="M29 26C37 10 51 12 48.5 23.5C46.5 31 37.5 32 29 28Z"
          fill={color}
          stroke={accent}
          strokeWidth="1.35"
        />
        {/* Inner Wing Shimmer */}
        <circle cx="15.5" cy="21.5" r="3.4" fill="#FFFDF9" opacity="0.72" />
        <circle cx="40.5" cy="21.5" r="3.4" fill="#FFFDF9" opacity="0.72" />
        <circle cx="19" cy="24.5" r="1.5" fill="#DFB87E" opacity="0.85" />
        <circle cx="37" cy="24.5" r="1.5" fill="#DFB87E" opacity="0.85" />

        {/* Lower Wings */}
        <path
          d="M27 29.5C18.5 31 12 39 17.5 43.5C22.2 46.2 26.8 40 27 30.5Z"
          fill="#EFE0C4"
          stroke={accent}
          strokeWidth="1.25"
        />
        <path
          d="M29 29.5C37.5 31 44 39 38.5 43.5C33.8 46.2 29.2 40 29 30.5Z"
          fill="#EFE0C4"
          stroke={accent}
          strokeWidth="1.25"
        />
      </motion.g>
      <line x1="28" y1="20" x2="28" y2="38" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
      <path d="M28 21C25.5 16 22 14.5 20.5 15" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M28 21C30.5 16 34 14.5 35.5 15" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="20.2" cy="15" r="1" fill={accent} />
      <circle cx="35.8" cy="15" r="1" fill={accent} />
    </motion.svg>
  );
}

export function IllustratedSkyClouds({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cloudBankWarm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#F8E7E6" stopOpacity="0.52" />
        </linearGradient>
        <radialGradient id="dawnSunGlow" cx="50%" cy="22%" r="48%">
          <stop offset="0%" stopColor="#F5DFC2" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#FFF7EF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="600" cy="40" rx="520" ry="150" fill="url(#dawnSunGlow)" />

      {/* Left Layered Cloud */}
      <path
        d="M-30 138C36 88 118 92 174 122C222 72 314 78 368 114C422 92 486 104 522 136V0H-30V138Z"
        fill="url(#cloudBankWarm)"
      />
      <path
        d="M28 118C74 96 126 102 158 122"
        stroke="#FFFDF9"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Right Layered Cloud */}
      <path
        d="M680 132C746 88 836 92 894 124C954 70 1062 76 1126 116C1168 98 1204 104 1230 124V0H680V132Z"
        fill="url(#cloudBankWarm)"
      />
      <path
        d="M960 116C1018 86 1084 92 1122 116"
        stroke="#FFFDF9"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function StorybookRollingMeadow({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1200 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="farHillGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4E2E1" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#EED9D4" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="nearHillGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EAE2CE" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#E2D5BE" stopOpacity="0.88" />
        </linearGradient>
      </defs>

      {/* Distant Blush Ridge */}
      <path
        d="M0 116C190 62 390 88 590 108C790 128 1005 56 1200 94V180H0V116Z"
        fill="url(#farHillGrad)"
      />
      {/* Mid Warm Meadow Ridge */}
      <path
        d="M0 134C220 152 410 92 645 112C860 130 1045 104 1200 128V180H0V134Z"
        fill="url(#nearHillGrad)"
      />
      {/* Swaying Wildflower Stems & Grass Tufts Along Horizon */}
      {[
        { x: 118, y: 152, flower: '#D99BA8', h: 24, delay: '0s' },
        { x: 248, y: 148, flower: '#E5C396', h: 20, delay: '0.7s' },
        { x: 392, y: 136, flower: '#FFFDF9', h: 22, delay: '1.3s' },
        { x: 642, y: 124, flower: '#D99BA8', h: 24, delay: '0.4s' },
        { x: 868, y: 140, flower: '#E5C396', h: 22, delay: '1.1s' },
        { x: 1038, y: 138, flower: '#FFFDF9', h: 24, delay: '0.8s' },
      ].map((stem, idx) => (
        <g
          key={idx}
          className="lm-meadow-stem"
          style={{
            transformOrigin: `${stem.x}px ${stem.y}px`,
            animationDelay: stem.delay,
          }}
        >
          <path
            d={`M${stem.x} ${stem.y}Q${stem.x + 3} ${stem.y - stem.h * 0.55} ${stem.x} ${stem.y - stem.h}`}
            stroke="#7B9781"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx={stem.x} cy={stem.y - stem.h} r="4.2" fill={stem.flower} opacity="0.88" />
          <circle cx={stem.x} cy={stem.y - stem.h} r="1.6" fill="#E5C396" opacity="0.9" />
        </g>
      ))}
    </svg>
  );
}

export function StorybookBunting({ className = '' }) {
  const colors = [
    '#F7E4E5',
    '#EFE0C4',
    '#EADDE8',
    '#DCE8DE',
    '#F9E1E4',
    '#EFE0C4',
    '#F7E4E5',
    '#DCE8DE',
  ];
  return (
    <svg
      viewBox="0 0 840 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M0 14Q420 56 840 14" stroke="#B06978" strokeWidth="1.6" opacity="0.62" />
      {colors.map((fill, i) => {
        const cx = 68 + i * 100;
        const t = cx / 840;
        const yTop = 14 + 4 * t * (1 - t) * 21;
        return (
          <g key={i}>
            <path
              d={`M${cx - 26} ${yTop + 2}L${cx + 26} ${yTop + 2}L${cx} ${yTop + 38}Z`}
              fill={fill}
              stroke="#B06978"
              strokeWidth="1.2"
              strokeLinejoin="round"
              opacity="0.95"
            />
            <path
              d={`M${cx - 17} ${yTop + 7}L${cx + 17} ${yTop + 7}L${cx} ${yTop + 28}Z`}
              stroke="#FFFDF9"
              strokeWidth="0.9"
              strokeDasharray="2.5 2.5"
              opacity="0.85"
            />
            <circle cx={cx} cy={yTop + 2} r="2.2" fill="#D5B58B" />
          </g>
        );
      })}
    </svg>
  );
}

export function BotanicalCornerGarland({ side = 'left', className = '' }) {
  return (
    <svg
      width="196"
      height="172"
      viewBox="0 0 196 172"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={side === 'right' ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {/* Sweeping Botanical Stem */}
      <path
        d="M10 158C44 114 90 74 156 36"
        stroke="#6B8771"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M52 114C62 128 84 140 112 138"
        stroke="#7D9883"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Eucalyptus & Sage Leaves */}
      <path
        d="M26 142C18 118 28 98 46 94C49 116 38 134 26 142Z"
        fill="#DCE8DF"
        stroke="#5E7863"
        strokeWidth="1.3"
      />
      <path
        d="M58 108C78 110 96 98 100 80C80 78 62 90 58 108Z"
        fill="#E6EFE8"
        stroke="#5E7863"
        strokeWidth="1.3"
      />
      <path
        d="M90 76C80 56 88 36 108 32C112 52 104 68 90 76Z"
        fill="#D6E4D9"
        stroke="#5E7863"
        strokeWidth="1.3"
      />
      <path
        d="M114 138C124 124 138 122 146 132C136 144 124 146 114 138Z"
        fill="#E6EFE8"
        stroke="#5E7863"
        strokeWidth="1.2"
      />

      {/* Layered Rose Peony Blossom */}
      <g>
        <circle cx="144" cy="40" r="14" fill="#FCEBED" stroke="#B06978" strokeWidth="1.3" />
        <circle cx="158" cy="34" r="11" fill="#F4D3DA" stroke="#B06978" strokeWidth="1.2" />
        <circle cx="149" cy="27" r="9.5" fill="#F9DFE4" stroke="#B06978" strokeWidth="1.2" />
        <circle cx="151" cy="35" r="5" fill="#EFE0C4" stroke="#B06978" strokeWidth="1.1" />
      </g>

      {/* Secondary Blossom & Buds */}
      <g>
        <circle cx="54" cy="68" r="8" fill="#F7E4E5" stroke="#B06978" strokeWidth="1.2" />
        <circle cx="54" cy="68" r="3" fill="#D5B58B" />
      </g>
      <circle cx="114" cy="54" r="4.5" fill="#F4D3DA" stroke="#B06978" strokeWidth="1.1" />
      <circle cx="122" cy="134" r="4" fill="#DFB87E" opacity="0.85" />
    </svg>
  );
}
