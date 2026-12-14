import styles from './character.module.css';
import { Face } from './face.js';
import type { Pose } from './pose.js';

const S = '#B57F5F';

/**
 * TEDDY — the cuddly teddy bear who keeps the personal letters.
 * @param props.pose - idle | wave | cheer | hold (holds a little love letter)
 */
export function Teddy({ pose = 'idle' }: { pose?: Pose }) {
  return (
    <svg viewBox="0 0 200 250" role="img" aria-label="Teddy the bear">
      <ellipse cx="100" cy="243" rx="58" ry="7" fill="rgba(150,90,110,.16)" />
      <g className={styles.breathe}>
        <circle cx="54" cy="62" r="23" fill="#D9A47A" stroke={S} strokeWidth="3" />
        <circle cx="54" cy="64" r="11" fill="#F2C9A3" />
        <circle cx="146" cy="62" r="23" fill="#D9A47A" stroke={S} strokeWidth="3" />
        <circle cx="146" cy="64" r="11" fill="#F2C9A3" />
        <ellipse cx="100" cy="194" rx="55" ry="49" fill="#D9A47A" stroke={S} strokeWidth="3" />
        <ellipse cx="100" cy="204" rx="34" ry="31" fill="#F4D3AE" />
        <ellipse cx="68" cy="237" rx="23" ry="11" fill="#D9A47A" stroke={S} strokeWidth="3" />
        <ellipse cx="132" cy="237" rx="23" ry="11" fill="#D9A47A" stroke={S} strokeWidth="3" />
        <ellipse cx="68" cy="239" rx="10" ry="5.500" fill="#F2C9A3" />
        <ellipse cx="132" cy="239" rx="10" ry="5.500" fill="#F2C9A3" />
        <circle cx="100" cy="108" r="58" fill="#D9A47A" stroke={S} strokeWidth="3" />
        <ellipse cx="100" cy="128" rx="27" ry="20" fill="#FBE3C8" />
        <Face cx={100} cy={102} gap={27} mouthDy={29} />
        <ellipse cx="100" cy="117" rx="8" ry="5.500" fill="#6B4350" />
        <path d="M100 122 v5" stroke="#6B4350" strokeWidth="2" strokeLinecap="round" />
        <path d="M100 168 l-27 -15 v30z" fill="#F6A5BF" stroke="#D9799A" strokeWidth="2.500" strokeLinejoin="round" />
        <path d="M100 168 l27 -15 v30z" fill="#F6A5BF" stroke="#D9799A" strokeWidth="2.500" strokeLinejoin="round" />
        <circle cx="100" cy="168" r="7" fill="#F27AA0" stroke="#D9799A" strokeWidth="2.500" />

        {pose === 'hold' ? (
          <>
            <g transform="rotate(5 100 208)">
              <rect x="76" y="192" width="48" height="32" rx="5" fill="#FFE3EC" stroke="#D9799A" strokeWidth="2.500" />
              <path d="M76 196 l24 17 l24 -17" fill="#FFD0DF" stroke="#D9799A" strokeWidth="2.500" strokeLinejoin="round" />
            </g>
            <ellipse cx="72" cy="214" rx="13" ry="11" fill="#D9A47A" stroke={S} strokeWidth="3" />
            <ellipse cx="128" cy="214" rx="13" ry="11" fill="#D9A47A" stroke={S} strokeWidth="3" />
          </>
        ) : (
          <>
            <ellipse cx="48" cy="198" rx="13" ry="23" transform="rotate(16 48 198)" fill="#D9A47A" stroke={S} strokeWidth="3" />
            {pose === 'wave' ? (
              <g className={styles.wave}>
                <ellipse cx="152" cy="194" rx="13" ry="23" fill="#D9A47A" stroke={S} strokeWidth="3" />
              </g>
            ) : pose === 'cheer' ? (
              <ellipse cx="156" cy="164" rx="13" ry="23" transform="rotate(150 146 180)" fill="#D9A47A" stroke={S} strokeWidth="3" />
            ) : (
              <ellipse cx="152" cy="198" rx="13" ry="23" transform="rotate(-16 152 198)" fill="#D9A47A" stroke={S} strokeWidth="3" />
            )}
          </>
        )}
      </g>
    </svg>
  );
}
