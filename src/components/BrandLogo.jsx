import { useId } from 'react';

/**
 * Custom geometric interlocking "AT" monogram logo mark for Aditya Tamta.
 * Uses crisp vector paths and a blue-to-cyan gradient tailored to the theme.
 */
export default function BrandLogo({ className = 'h-9 w-9' }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `at-grad-${uid}`;
  const borderId = `at-border-${uid}`;
  const glowId = `at-glow-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id={borderId} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#1D4ED8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.7" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="22%" r="70%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#03060E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dark squircle base + radial sky glow + gradient hairline border */}
      <rect x="1" y="1" width="38" height="38" rx="11" fill="#070D1A" />
      <rect x="1" y="1" width="38" height="38" rx="11" fill={`url(#${glowId})`} />
      <rect x="1" y="1" width="38" height="38" rx="11" stroke={`url(#${borderId})`} strokeWidth="1.25" />

      {/* Geometric A (left/center) */}
      <path
        d="M9.5 28.5L16.2 12.2C16.55 11.35 17.65 11.35 18 12.2L22.2 22.5"
        stroke="#F0F6FF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Shared crossbar forming the A bridge and T top */}
      <path
        d="M12.6 21.8H30.5"
        stroke={`url(#${gradId})`}
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* T stem rising right of A */}
      <path
        d="M25.6 13.5V28.5"
        stroke="#F0F6FF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* T top bar */}
      <path
        d="M21.2 13.5H30.2"
        stroke={`url(#${gradId})`}
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Accent apex node */}
      <circle cx="17.1" cy="11.8" r="1.75" fill="#38BDF8" />
    </svg>
  );
}

