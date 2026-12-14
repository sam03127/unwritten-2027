import styles from './character.module.css';
import { Face } from './face.js';
import type { Pose } from './pose.js';

const S = '#C99AAB';

/**
 * BUNBUN — the fluffy white bunny who guides every visitor.
 * @param props.pose - idle | wave | cheer | hold (holds the envelope)
 */
export function Bunbun({ pose = 'idle' }: { pose?: Pose }) {
  return (
    <svg viewBox="0 0 200 250" role="img" aria-label="Bunbun the bunny">
      <ellipse cx="100" cy="243" rx="56" ry="7" fill="rgba(150,90,110,.16)" />
      <g className={styles.breathe}>
        <circle cx="156" cy="208" r="15" fill="#fff" stroke={S} strokeWidth="3" />
        <g className={styles.earL}>
          <g transform="rotate(-9 70 44)">
            <ellipse cx="70" cy="44" rx="17" ry="43" fill="#fff" stroke={S} strokeWidth="3" />
            <ellipse cx="70" cy="49" rx="8" ry="27" fill="#F9C3D3" />
          </g>
        </g>
        <g className={styles.earR}>
          <g transform="rotate(9 130 44)">
            <ellipse cx="130" cy="44" rx="17" ry="43" fill="#fff" stroke={S} strokeWidth="3" />
            <ellipse cx="130" cy="49" rx="8" ry="27" fill="#F9C3D3" />
          </g>
        </g>
        <ellipse cx="100" cy="192" rx="55" ry="49" fill="#fff" stroke={S} strokeWidth="3" />
        <ellipse cx="100" cy="202" rx="33" ry="31" fill="#FFEEF3" />
        <ellipse cx="70" cy="237" rx="21" ry="10" fill="#fff" stroke={S} strokeWidth="3" />
        <ellipse cx="130" cy="237" rx="21" ry="10" fill="#fff" stroke={S} strokeWidth="3" />
        <ellipse cx="70" cy="239" rx="9" ry="4.500" fill="#F9C3D3" />
        <ellipse cx="130" cy="239" rx="9" ry="4.500" fill="#F9C3D3" />
        <ellipse cx="100" cy="108" rx="64" ry="54" fill="#fff" stroke={S} strokeWidth="3" />
        <path d="M92 68 q8 -9 16 0" fill="none" stroke="#FBD9E3" strokeWidth="5" strokeLinecap="round" />
        <Face cx={100} cy={108} gap={25} mouthDy={19} />
        <path d="M95 117 q5 -4.500 10 0 q-5 7 -10 0z" fill="#F28CA9" />

        {pose === 'hold' ? (
          <>
            <g transform="rotate(-6 100 196)">
              <rect x="70" y="176" width="60" height="40" rx="6" fill="#FFD3E0" stroke={S} strokeWidth="3" />
              <path d="M70 180 l30 22 l30 -22" fill="#FFC1D4" stroke={S} strokeWidth="3" strokeLinejoin="round" />
              <path
                d="M100 212c-5-4-9-7-9-11a5 5 0 0 1 9-2 5 5 0 0 1 9 2c0 4-4 7-9 11z"
                fill="#EF6C94"
                transform="translate(0 -9)"
              />
            </g>
            <ellipse cx="68" cy="204" rx="12" ry="10" fill="#fff" stroke={S} strokeWidth="3" />
            <ellipse cx="132" cy="204" rx="12" ry="10" fill="#fff" stroke={S} strokeWidth="3" />
          </>
        ) : (
          <>
            <ellipse cx="50" cy="194" rx="12" ry="22" transform="rotate(14 50 194)" fill="#fff" stroke={S} strokeWidth="3" />
            {pose === 'wave' && (
              <g className={styles.wave}>
                <ellipse cx="150" cy="190" rx="12" ry="22" fill="#fff" stroke={S} strokeWidth="3" />
              </g>
            )}
            {pose === 'cheer' && (
              <>
                <ellipse cx="46" cy="160" rx="12" ry="22" transform="rotate(-150 56 176)" fill="#fff" stroke={S} strokeWidth="3" />
                <ellipse cx="154" cy="160" rx="12" ry="22" transform="rotate(150 144 176)" fill="#fff" stroke={S} strokeWidth="3" />
              </>
            )}
            {pose === 'idle' && (
              <ellipse cx="150" cy="194" rx="12" ry="22" transform="rotate(-14 150 194)" fill="#fff" stroke={S} strokeWidth="3" />
            )}
          </>
        )}
      </g>
    </svg>
  );
}
