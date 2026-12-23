/**
 * Hand-crafted editorial SVG botanical & heart illustrations.
 * Kept minimal, warm, and crisp in dusty rose and espresso ink.
 */

export function FloralSprigIllustration({ className = '', size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 40C17.5 31 23 23 34 12"
        stroke="#866E65"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M20 29C15.5 27.5 13 23.5 13.5 19.5C17.5 19.8 20.8 23.5 20 29Z"
        fill="#F7E4E5"
        stroke="#B06978"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M25 22C29.5 23.5 34 21 35.5 17C31.5 15.8 27.2 17.8 25 22Z"
        fill="#E9DCCB"
        stroke="#866E65"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle
        cx="35"
        cy="11"
        r="3.2"
        fill="#F7E4E5"
        stroke="#B06978"
        strokeWidth="1.2"
      />
      <circle cx="35" cy="11" r="1.1" fill="#B06978" />
    </svg>
  );
}

export function DelicateHeartIllustration({ className = '', size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 19.4C12 19.4 4.5 14.3 4.5 8.9C4.5 6.4 6.4 4.6 8.7 4.6C10.2 4.6 11.4 5.4 12 6.6C12.6 5.4 13.8 4.6 15.3 4.6C17.6 4.6 19.5 6.4 19.5 8.9C19.5 14.3 12 19.4 12 19.4Z"
        fill="#F7E4E5"
        stroke="#B06978"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BotanicalDivider({ className = '' }) {
  return (
    <svg
      width="160"
      height="18"
      viewBox="0 0 160 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="0" y1="9" x2="62" y2="9" stroke="#E9DCCB" strokeWidth="1" />
      <path
        d="M80 14C80 14 74.5 10.4 74.5 6.7C74.5 5 75.8 3.8 77.4 3.8C78.5 3.8 79.5 4.4 80 5.3C80.5 4.4 81.5 3.8 82.6 3.8C84.2 3.8 85.5 5 85.5 6.7C85.5 10.4 80 14 80 14Z"
        fill="#F7E4E5"
        stroke="#D99BA8"
        strokeWidth="1.15"
      />
      <line x1="98" y1="9" x2="160" y2="9" stroke="#E9DCCB" strokeWidth="1" />
    </svg>
  );
}
