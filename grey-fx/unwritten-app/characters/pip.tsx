import styles from './character.module.css';
import { Face } from './face.js';
import type { Pose } from './pose.js';

const S = '#6FAF8F';

/**
 * PIP — the tiny pastel baby dragon who guards the secret gifts.
 * @param props.pose - idle | hold (cradles a gift) | cheer
 */
export function Pip({ pose = 'hold' }: { pose?: Pose }) {
  return (
    <svg viewBox="0 0 220 240" role="img" aria-label="Pip the baby dragon">
      <ellipse cx="108" cy="233" rx="58" ry="7" fill="rgba(150,90,110,.16)" />
      <g className={styles.breathe}>
        <g className={styles.sway}>
          <path d="M150 208c36 -2 56 -22 46 -42 -6 -10 -18 -8 -18 2 0 12 -14 24 -34 26z" fill="#BFE6CF" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <path d="M186 150l18 -2 -6 18z" fill="#F9A8C4" stroke="#D9799A" strokeWidth="2.500" strokeLinejoin="round" />
        </g>
        <g className={styles.flapL}>
          <path d="M62 150C28 120 14 138 22 166c8 22 34 14 48 2z" fill="#DCC9F3" stroke="#A98BD6" strokeWidth="3" strokeLinejoin="round" />
        </g>
        <g className={styles.flapR}>
          <path d="M158 150c34 -30 48 -12 40 16 -8 22 -34 14 -48 2z" fill="#DCC9F3" stroke="#A98BD6" strokeWidth="3" strokeLinejoin="round" />
        </g>
        <ellipse cx="108" cy="188" rx="52" ry="46" fill="#BFE6CF" stroke={S} strokeWidth="3" />
        <ellipse cx="108" cy="198" rx="32" ry="30" fill="#FFF3D6" />
        <path d="M86 192h44M88 204h40M92 216h32" stroke="#F2DDB1" strokeWidth="2.500" strokeLinecap="round" />
        <ellipse cx="78" cy="230" rx="21" ry="10" fill="#BFE6CF" stroke={S} strokeWidth="3" />
        <ellipse cx="138" cy="230" rx="21" ry="10" fill="#BFE6CF" stroke={S} strokeWidth="3" />
        <path d="M70 62l-8 -28 22 14z" fill="#FFD66B" stroke="#D9A93C" strokeWidth="2.500" strokeLinejoin="round" />
        <path d="M146 62l8 -28 -22 14z" fill="#FFD66B" stroke="#D9A93C" strokeWidth="2.500" strokeLinejoin="round" />
        <ellipse cx="108" cy="104" rx="58" ry="49" fill="#BFE6CF" stroke={S} strokeWidth="3" />
        <path d="M96 58l12 -14 12 14z" fill="#F9A8C4" stroke="#D9799A" strokeWidth="2.500" strokeLinejoin="round" />
        <ellipse cx="108" cy="122" rx="24" ry="16" fill="#D6F0E1" />
        <ellipse cx="100" cy="118" rx="2.500" ry="3" fill="#6FAF8F" />
        <ellipse cx="116" cy="118" rx="2.500" ry="3" fill="#6FAF8F" />
        <Face cx={108} cy={98} gap={27} mouthDy={32} />
        {pose === 'hold' ? (
          <>
            <g transform="rotate(-5 108 200)">
              <rect x="82" y="178" width="52" height="40" rx="5" fill="#F9A8C4" stroke="#D9799A" strokeWidth="3" />
              <rect x="78" y="172" width="60" height="14" rx="4" fill="#FBC3D6" stroke="#D9799A" strokeWidth="3" />
              <path d="M108 172v46" stroke="#F5C451" strokeWidth="7" />
              <path d="M108 172c-14 -16 -26 -2 -12 0z M108 172c14 -16 26 -2 12 0z" fill="#F5C451" stroke="#D9A93C" strokeWidth="2" />
            </g>
            <ellipse cx="76" cy="204" rx="12" ry="10" fill="#BFE6CF" stroke={S} strokeWidth="3" />
            <ellipse cx="140" cy="204" rx="12" ry="10" fill="#BFE6CF" stroke={S} strokeWidth="3" />
          </>
        ) : (
          <>
            <ellipse cx="58" cy="194" rx="12" ry="21" transform="rotate(16 58 194)" fill="#BFE6CF" stroke={S} strokeWidth="3" />
            <ellipse cx="158" cy="194" rx="12" ry="21" transform="rotate(-16 158 194)" fill="#BFE6CF" stroke={S} strokeWidth="3" />
          </>
        )}
      </g>
    </svg>
  );
}
