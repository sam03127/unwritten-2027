import styles from './stage.module.css';
import { useWorld } from './world.js';
import { HEART_D } from '../lib/shapes.js';
import { JOURNEY } from '../lib/constants.js';
import { sfx } from '../lib/sfx.js';

/** Props for {@link Hud}. */
export interface HudProps {
  /** Scene title shown at the top. */
  title: string;
  /** Hide the back button (e.g. on the meadow). */
  hideBack?: boolean;
  /** Where "back" goes (defaults to the meadow). */
  onBack?: () => void;
  /** Show the journey hearts. */
  showProgress?: boolean;
}

/**
 * Overlay controls shared by every scene: back to the world map, scene title,
 * journey progress hearts and the sound toggle.
 * @param props - see {@link HudProps}
 */
export function Hud({ title, hideBack, onBack, showProgress = true }: HudProps) {
  const w = useWorld();
  const done = JOURNEY.filter((s) => w.visited.has(s)).length;
  return (
    <div className={styles.hud}>
      <div className={styles.hudTop}>
        {hideBack ? (
          <span style={{ width: 44 }} />
        ) : (
          <button
            type="button"
            className={styles.pill}
            disabled={w.busy}
            onClick={() => {
              sfx.page();
              (onBack ?? (() => w.go('meadow', 'clouds')))();
            }}
            aria-label="Back to the world map"
          >
            <span aria-hidden="true">←</span>
            <span className={styles.hideSm}>World map</span>
          </button>
        )}
        <div className={styles.title}>{title}</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {showProgress && (
            <span className={`${styles.pill} ${styles.hideSm}`} style={{ pointerEvents: 'none' }} aria-label={`${done} of ${JOURNEY.length} places visited`}>
              <span className={styles.hearts}>
                {JOURNEY.map((s, i) => (
                  <svg key={s} viewBox="0 0 24 24" className={`${styles.heartDot} ${i < done ? styles.heartOn : styles.heartOff}`}>
                    <path d={HEART_D} fill={i < done ? '#EF6C94' : '#E8C3CE'} />
                  </svg>
                ))}
              </span>
            </span>
          )}
          <button
            type="button"
            className={`${styles.pill} ${styles.round}`}
            onClick={w.toggleSound}
            aria-pressed={w.soundOn}
            aria-label={w.soundOn ? 'Mute sound' : 'Turn sound on'}
          >
            {w.soundOn ? '♪' : '✕'}
          </button>
        </div>
      </div>
    </div>
  );
}
