import styles from './character.module.css';
import { Face } from './face.js';
import type { Pose } from './pose.js';

const S = '#B57F6A';

function spikes(): string[] {
  const out: string[] = [];
  const cx = 110;
  const cy = 136;
  const rx = 74;
  const ry = 70;
  const n = 19;
  for (let i = 0; i < n; i++) {
    const a = Math.PI * 0.92 + (i / (n - 1)) * Math.PI * 1.16;
    const bx = cx + rx * Math.cos(a);
    const by = cy + ry * Math.sin(a);
    const tx = cx + (rx + 24) * Math.cos(a);
    const ty = cy + (ry + 24) * Math.sin(a);
    const px = -Math.sin(a) * 10;
    const py = Math.cos(a) * 10;
    out.push(`M${(bx - px).toFixed(1)} ${(by - py).toFixed(1)} L${tx.toFixed(1)} ${ty.toFixed(1)} L${(bx + px).toFixed(1)} ${(by + py).toFixed(1)}z`);
  }
  return out;
}
const SPIKES = spikes();

function Blossom({ x, y, c }: { x: number; y: number; c: string }) {
  const pts = [0, 72, 144, 216, 288].map((d) => {
    const r = (d * Math.PI) / 180;
    return [x + Math.cos(r) * 6.200, y + Math.sin(r) * 6.200] as const;
  });
  return (
    <g>
      {pts.map(([px, py]) => (
        <circle key={`${px}${py}`} cx={px} cy={py} r="5" fill={c} stroke="rgba(255,255,255,.6)" strokeWidth="0.8" />
      ))}
      <circle cx={x} cy={y} r="3.600" fill="#FFD66B" />
    </g>
  );
}

/**
 * POPPY — the cute hedgehog with a flower crown who guides the Memory Garden.
 * @param props.pose - idle | wave | cheer
 */
export function Poppy({ pose = 'idle' }: { pose?: Pose }) {
  return (
    <svg viewBox="0 0 220 240" role="img" aria-label="Poppy the hedgehog">
      <ellipse cx="110" cy="233" rx="58" ry="7" fill="rgba(150,90,110,.16)" />
      <g className={styles.breathe}>
        {SPIKES.map((d) => (
          <path key={d} d={d} fill="#A9745B" stroke="#8B5E4A" strokeWidth="2.500" strokeLinejoin="round" />
        ))}
        <ellipse cx="110" cy="136" rx="76" ry="72" fill="#B8806A" stroke="#8B5E4A" strokeWidth="3" />
        <ellipse cx="110" cy="190" rx="52" ry="42" fill="#FFE3C8" stroke={S} strokeWidth="3" />
        <ellipse cx="82" cy="231" rx="20" ry="9" fill="#FFE3C8" stroke={S} strokeWidth="3" />
        <ellipse cx="138" cy="231" rx="20" ry="9" fill="#FFE3C8" stroke={S} strokeWidth="3" />
        <circle cx="62" cy="100" r="15" fill="#FFE3C8" stroke={S} strokeWidth="3" />
        <circle cx="62" cy="101" r="7" fill="#F9C3D3" />
        <circle cx="158" cy="100" r="15" fill="#FFE3C8" stroke={S} strokeWidth="3" />
        <circle cx="158" cy="101" r="7" fill="#F9C3D3" />
        <ellipse cx="110" cy="138" rx="58" ry="47" fill="#FFE3C8" stroke={S} strokeWidth="3" />
        <path d="M54 118c4 -24 28 -38 56 -38s52 14 56 38c-14 -16 -34 -24 -56 -24s-42 8 -56 24z" fill="#F3C9A6" />
        <Face cx={110} cy={130} gap={26} mouthDy={25} />
        <ellipse cx="110" cy="139" rx="8" ry="5.500" fill="#5A3A40" />
        <ellipse cx="108" cy="137" rx="2.500" ry="1.500" fill="#fff" opacity=".7" />
        <Blossom x={64} y={96} c="#F9A8C4" />
        <Blossom x={84} y={84} c="#DCC9F3" />
        <Blossom x={110} y={79} c="#FFFFFF" />
        <Blossom x={136} y={84} c="#F9A8C4" />
        <Blossom x={156} y={96} c="#DCC9F3" />
        <path d="M70 100c14 -16 66 -16 80 0" fill="none" stroke="#8FCDAB" strokeWidth="3.500" strokeLinecap="round" opacity=".7" />
        {pose === 'wave' ? (
          <>
            <ellipse cx="68" cy="196" rx="11" ry="19" transform="rotate(14 68 196)" fill="#FFE3C8" stroke={S} strokeWidth="3" />
            <g className={styles.wave}>
              <ellipse cx="152" cy="194" rx="11" ry="19" fill="#FFE3C8" stroke={S} strokeWidth="3" />
            </g>
          </>
        ) : pose === 'cheer' ? (
          <>
            <ellipse cx="62" cy="172" rx="11" ry="19" transform="rotate(-150 70 186)" fill="#FFE3C8" stroke={S} strokeWidth="3" />
            <ellipse cx="158" cy="172" rx="11" ry="19" transform="rotate(150 150 186)" fill="#FFE3C8" stroke={S} strokeWidth="3" />
          </>
        ) : (
          <>
            <ellipse cx="68" cy="196" rx="11" ry="19" transform="rotate(14 68 196)" fill="#FFE3C8" stroke={S} strokeWidth="3" />
            <ellipse cx="152" cy="196" rx="11" ry="19" transform="rotate(-14 152 196)" fill="#FFE3C8" stroke={S} strokeWidth="3" />
          </>
        )}
      </g>
    </svg>
  );
}
