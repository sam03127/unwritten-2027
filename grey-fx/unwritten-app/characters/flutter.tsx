import styles from './character.module.css';
import { Face } from './face.js';

const S = '#D9799A';

/**
 * FLUTTER — the magical pink butterfly who leads visitors to hidden discoveries.
 * Wings flap continuously; the body gently bobs.
 */
export function Flutter() {
  return (
    <svg viewBox="0 0 220 210" role="img" aria-label="Flutter the butterfly">
      <defs>
        <linearGradient id="flutterWing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFC2D8" />
          <stop offset="1" stopColor="#F59EC0" />
        </linearGradient>
        <linearGradient id="flutterWing2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E7D4FA" />
          <stop offset="1" stopColor="#C9A9EE" />
        </linearGradient>
      </defs>
      <g className={styles.bob}>
        <g className={styles.flapL}>
          <path d="M104 96C80 24 8 18 12 70c2 32 58 42 92 34z" fill="url(#flutterWing)" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <path d="M104 110C70 112 28 130 44 166c14 26 52 -14 60 -50z" fill="url(#flutterWing2)" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="50" cy="62" r="9" fill="#fff" opacity=".65" />
          <circle cx="72" cy="42" r="5" fill="#fff" opacity=".6" />
          <circle cx="62" cy="140" r="6" fill="#fff" opacity=".6" />
        </g>
        <g className={styles.flapR}>
          <path d="M116 96c24 -72 96 -78 92 -26 -2 32 -58 42 -92 34z" fill="url(#flutterWing)" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <path d="M116 110c34 2 76 20 60 56 -14 26 -52 -14 -60 -50z" fill="url(#flutterWing2)" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="170" cy="62" r="9" fill="#fff" opacity=".65" />
          <circle cx="148" cy="42" r="5" fill="#fff" opacity=".6" />
          <circle cx="158" cy="140" r="6" fill="#fff" opacity=".6" />
        </g>
        <path d="M100 52C94 30 84 22 76 20M120 52c6 -22 16 -30 24 -32" stroke={S} strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="76" cy="20" r="5" fill="#FFD66B" stroke={S} strokeWidth="2" />
        <circle cx="144" cy="20" r="5" fill="#FFD66B" stroke={S} strokeWidth="2" />
        <ellipse cx="110" cy="128" rx="13" ry="42" fill="#F27AA0" stroke={S} strokeWidth="3" />
        <path d="M99 118h22M98 134h24M100 150h20" stroke="#FFC2D8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="110" cy="78" r="29" fill="#FFD3E0" stroke={S} strokeWidth="3" />
        <Face cx={110} cy={77} gap={11} eye={4.600} mouthDy={13} />
      </g>
    </svg>
  );
}
