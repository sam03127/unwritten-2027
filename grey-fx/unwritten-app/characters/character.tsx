import { useCallback, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './character.module.css';
import { Bunbun } from './bunbun.js';
import { Teddy } from './teddy.js';
import { Flutter } from './flutter.js';
import { Cloudy } from './cloudy.js';
import { Pip } from './pip.js';
import { Poppy } from './poppy.js';
import type { Pose } from './pose.js';
import { sfx } from '../lib/sfx.js';
import { burstHearts } from '../lib/effects.js';

/** The six original Grey FX characters. */
export type CharacterName = 'bunbun' | 'teddy' | 'flutter' | 'cloudy' | 'pip' | 'poppy';

/** Props for {@link Character}. */
export interface CharacterProps {
  /** Which character to draw. */
  name: CharacterName;
  /** Pixel width (height follows the artwork's aspect ratio). */
  size?: number;
  /** Pose (characters ignore poses they do not have). */
  pose?: Pose;
  /** Lines said when the visitor taps the character; cycles through them. */
  lines?: string[];
  /** Dialogue bubble that is always shown (e.g. an introduction). */
  speech?: string;
  /** Where the dialogue bubble sits relative to the character (use 'right' near the right edge, 'left' near the left edge). */
  bubble?: 'center' | 'left' | 'right';
  /** Called when the character is tapped. */
  onTap?: () => void;
  /** Extra inline style (positioning). */
  style?: CSSProperties;
  /** Optional class. */
  className?: string;
}

/**
 * Renders any character with a consistent API: idle animation + blinking come from the artwork,
 * and tapping triggers a squishy hop, floating hearts, a chime and the next dialogue line.
 * @param props - see {@link CharacterProps}
 */
export function Character({ name, size = 160, pose = 'idle', lines, speech, bubble = 'center', onTap, style, className }: CharacterProps) {
  const [line, setLine] = useState<string | null>(null);
  const [hop, setHop] = useState(0);
  const idx = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const ref = useRef<HTMLDivElement>(null);

  const tap = useCallback(() => {
    sfx.chime();
    setHop((h) => h + 1);
    const r = ref.current?.getBoundingClientRect();
    if (r) burstHearts(r.left + r.width / 2, r.top + r.height * 0.3, 5);
    if (lines?.length) {
      setLine(lines[idx.current % lines.length]);
      idx.current++;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setLine(null), 4200);
    }
    onTap?.();
  }, [lines, onTap]);

  const text = line ?? speech ?? null;
  const art =
    name === 'bunbun' ? <Bunbun pose={pose} /> :
    name === 'teddy' ? <Teddy pose={pose} /> :
    name === 'flutter' ? <Flutter /> :
    name === 'cloudy' ? <Cloudy /> :
    name === 'pip' ? <Pip pose={pose} /> :
    <Poppy pose={pose} />;

  return (
    <div
      ref={ref}
      className={`${styles.char} ${className ?? ''}`}
      style={{ width: size, cursor: 'pointer', touchAction: 'manipulation', ...style }}
      onClick={tap}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && tap()}
      role="button"
      tabIndex={0}
      aria-label={`Tap ${name}`}
    >
      <AnimatePresence>
        {text && (
          <motion.div
            key={text}
            initial={{ opacity: 0, y: 8, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
            style={{
              position: 'absolute',
              bottom: '100%',
              ...(bubble === 'right' ? { right: 0 } : bubble === 'left' ? { left: 0 } : { left: '50%', transform: 'translateX(-50%)' }),
              width: 'max-content',
              maxWidth: Math.max(size * 1.7, 200),
              marginBottom: 6,
              padding: '10px 14px',
              background: '#fffaf1',
              color: 'var(--ink)',
              border: '2px solid var(--blush)',
              borderRadius: 18,
              fontFamily: 'var(--font-ui)',
              fontWeight: 700,
              fontSize: 14,
              lineHeight: 1.3,
              textAlign: 'center',
              lineBreak: 'auto',
              boxShadow: 'var(--shadow-soft)',
              zIndex: 5,
              pointerEvents: 'none'
            }}
          >
            {text}
            <span
              style={{
                position: 'absolute',
                ...(bubble === 'right' ? { right: size * 0.3 } : bubble === 'left' ? { left: size * 0.3 } : { left: '50%', marginLeft: -7 }),
                bottom: -9,
                width: 14,
                height: 14,
                background: '#fffaf1',
                borderRight: '2px solid var(--blush)',
                borderBottom: '2px solid var(--blush)',
                transform: 'rotate(45deg)'
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <div key={hop} className={hop ? styles.hop : undefined}>
        {art}
      </div>
    </div>
  );
}
