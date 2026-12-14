import styles from './character.module.css';

/** Props for the shared kawaii face. */
export interface FaceProps {
  /** Horizontal centre of the face. */
  cx: number;
  /** Vertical position of the eyes. */
  cy: number;
  /** Half distance between the eyes. */
  gap?: number;
  /** Base eye size. */
  eye?: number;
  /** Show rosy cheeks. */
  cheeks?: boolean;
  /** Vertical offset of the mouth from the eyes. */
  mouthDy?: number;
  /** Mouth style ('none' lets the character draw its own). */
  mouth?: 'smile' | 'open' | 'none';
  /** Ink colour used for eyes and mouth. */
  ink?: string;
  /** Cheek colour. */
  cheek?: string;
}

/**
 * The one face every Grey FX character shares: dark oval eyes with a highlight, rosy cheeks, tiny smile.
 * Keeping it in one place guarantees identical facial features across all characters and scenes.
 * @param props - face placement and style
 */
export function Face({
  cx,
  cy,
  gap = 24,
  eye = 6.5,
  cheeks = true,
  mouthDy = 17,
  mouth = 'smile',
  ink = '#4A2F38',
  cheek = '#F8A5BF'
}: FaceProps) {
  const my = cy + mouthDy;
  const s = eye / 6.5;
  const dx = gap + eye * 2.5;
  return (
    <g>
      {cheeks && (
        <>
          <ellipse cx={cx - dx} cy={cy + eye * 1.7} rx={eye * 1.55} ry={eye} fill={cheek} opacity={0.62} />
          <ellipse cx={cx + dx} cy={cy + eye * 1.7} rx={eye * 1.55} ry={eye} fill={cheek} opacity={0.62} />
        </>
      )}
      <g className={styles.blink}>
        <ellipse cx={cx - gap} cy={cy} rx={eye * 0.82} ry={eye * 1.12} fill={ink} />
        <ellipse cx={cx + gap} cy={cy} rx={eye * 0.82} ry={eye * 1.12} fill={ink} />
        <circle cx={cx - gap + eye * 0.28} cy={cy - eye * 0.4} r={eye * 0.3} fill="#fff" />
        <circle cx={cx + gap + eye * 0.28} cy={cy - eye * 0.4} r={eye * 0.3} fill="#fff" />
      </g>
      {mouth === 'smile' && (
        <path
          d={`M${cx - 7 * s} ${my} q${3.5 * s} ${5 * s} ${7 * s} 0 q${3.5 * s} ${5 * s} ${7 * s} 0`}
          fill="none"
          stroke={ink}
          strokeWidth={2.2 * Math.max(s, 0.7)}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {mouth === 'open' && (
        <path
          d={`M${cx - 7 * s} ${my} q${7 * s} ${12 * s} ${14 * s} 0z`}
          fill="#E0728F"
          stroke={ink}
          strokeWidth={2 * Math.max(s, 0.7)}
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}
