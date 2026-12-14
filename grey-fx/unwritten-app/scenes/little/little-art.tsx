/** Small hand-drawn objects hidden around "The Little Things". All share the same outline + palette. */
const S = '#C98F9E';

/** A glowing wish star. */
export function StarArt({ size = 54 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">
      <path d="M30 4l7.600 16.800 18.200 2.200 -13.500 12.400 3.600 18L30 44l-15.900 9.400 3.600-18L4.200 23l18.200-2.200z" fill="#FFE29A" stroke="#E0A93C" strokeWidth="3" strokeLinejoin="round" />
      <path d="M30 12l4 9" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" opacity=".85" />
    </svg>
  );
}

/** A plump pastel heart. */
export function HeartArt({ size = 60 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 56" aria-hidden="true">
      <path d="M30 52C12 38 4 29 4 18A13 13 0 0 1 30 12a13 13 0 0 1 26 6c0 11-8 20-26 34z" fill="#F7A0BC" stroke="#D9799A" strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="17" cy="17" rx="5" ry="8" fill="#fff" opacity=".6" transform="rotate(35 17 17)" />
    </svg>
  );
}

/** A wrapped gift box with a ribbon bow. */
export function GiftArt({ size = 78, open = false }: { size?: number; open?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
      <rect x="10" y="34" width="60" height="40" rx="5" fill="#F9A8C4" stroke="#D9799A" strokeWidth="3" />
      <g transform={open ? 'translate(8 -14) rotate(18 40 30)' : undefined}>
        <rect x="6" y="22" width="68" height="16" rx="5" fill="#FBC3D6" stroke="#D9799A" strokeWidth="3" />
        <path d="M40 22c-8 -14 -22 -4 -10 0 M40 22c8 -14 22 -4 10 0" fill="#F5C451" stroke="#D9A93C" strokeWidth="2.500" strokeLinejoin="round" />
      </g>
      <path d="M40 34v40" stroke="#F5C451" strokeWidth="8" />
      <path d="M40 22v14" stroke="#F5C451" strokeWidth="8" />
    </svg>
  );
}

/** A spotted magic mushroom. */
export function MushroomArt({ size = 70 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 70 70" aria-hidden="true">
      <path d="M24 38c-2 14 0 26 11 26s13 -12 11 -26z" fill="#FFF1D9" stroke={S} strokeWidth="3" strokeLinejoin="round" />
      <path d="M35 10C14 10 5 26 5 38h60c0 -12 -9 -28 -30 -28z" fill="#C9A9EE" stroke="#A98BD6" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="22" cy="26" r="5" fill="#fff" />
      <circle cx="42" cy="22" r="6" fill="#fff" />
      <circle cx="53" cy="32" r="3.500" fill="#fff" />
      <circle cx="33" cy="33" r="3" fill="#fff" />
    </svg>
  );
}

/** A little heart locket on a chain, found by following Flutter. */
export function LocketArt({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M12 4c8 18 12 18 20 18s12 0 20 -18" stroke="#E0A93C" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M32 58C16 46 9 38 9 30a11 11 0 0 1 23 -3 11 11 0 0 1 23 3c0 8 -7 16 -23 28z" fill="#F4D58B" stroke="#D9A93C" strokeWidth="3" strokeLinejoin="round" />
      <path d="M32 50c-9 -7 -14 -12 -14 -17a6 6 0 0 1 14 -2 6 6 0 0 1 14 2c0 5 -5 10 -14 17z" fill="#F7A0BC" />
    </svg>
  );
}
