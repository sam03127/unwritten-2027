import styles from './character.module.css';
import { Face } from './face.js';

const S = '#B8A2D6';
const CIRCLES: Array<[number, number, number]> = [
  [62, 116, 34],
  [104, 80, 42],
  [158, 90, 38],
  [190, 120, 30],
  [122, 122, 40]
];

/**
 * CLOUDY — the smiling little cloud who carries wishes and dreams.
 * Drawn as outlined circles first, then filled circles on top, so the outline merges into one soft cloud.
 */
export function Cloudy() {
  return (
    <svg viewBox="0 0 250 180" role="img" aria-label="Cloudy the cloud">
      <g className={styles.bob}>
        {CIRCLES.map(([cx, cy, r]) => (
          <circle key={`o${cx}`} cx={cx} cy={cy} r={r} fill="#fff" stroke={S} strokeWidth="3.500" />
        ))}
        <rect x="62" y="116" width="128" height="38" rx="19" fill="#fff" stroke={S} strokeWidth="3.500" />
        {CIRCLES.map(([cx, cy, r]) => (
          <circle key={`i${cx}`} cx={cx} cy={cy} r={r - 1} fill="#fff" />
        ))}
        <rect x="64" y="118" width="124" height="34" rx="17" fill="#fff" />
        <ellipse cx="96" cy="64" rx="18" ry="9" fill="#F3EAFB" transform="rotate(-24 96 64)" />
        <Face cx={125} cy={108} gap={26} mouthDy={19} cheek="#FFB5CC" />
        <path d="M222 54l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#FFD66B" />
        <path d="M30 70l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#F9A8C4" />
      </g>
    </svg>
  );
}
