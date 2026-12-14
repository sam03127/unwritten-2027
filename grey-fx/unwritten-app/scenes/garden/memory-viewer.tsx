import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './garden.module.css';
import { Modal } from '../../experience/modal.js';
import { sparkleBurst } from '../../lib/effects.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { sfx } from '../../lib/sfx.js';
import type { Memory } from '../../lib/types.js';

/** Props for {@link MemoryViewer}. */
export interface MemoryViewerProps {
  /** Memories in the garden, used for next / previous. */
  memories: Memory[];
  /** Index of the memory being shown. */
  index: number;
  /** Change the displayed memory. */
  onChange: (index: number) => void;
  /** Close the viewer. */
  onClose: () => void;
}

/**
 * Full-size memory reveal: the original photograph (or video), the creator's caption and the date.
 * The photo "develops" like a Polaroid when it opens.
 * @param props - see {@link MemoryViewerProps}
 */
export function MemoryViewer({ memories, index, onChange, onClose }: MemoryViewerProps) {
  const m = memories[index];
  const img = useRef<HTMLImageElement>(null);
  const tilt = useRef(`${(index % 2 ? 1 : -1) * 1.2}deg`);

  useEffect(() => {
    tilt.current = `${(index % 2 ? 1 : -1) * 1.2}deg`;
    sfx.twinkle();
    if (!prefersReducedMotion() && img.current) {
      gsap.fromTo(
        img.current,
        { filter: 'brightness(2.2) saturate(0.2) blur(10px)', opacity: 0.4 },
        { filter: 'brightness(1) saturate(1) blur(0px)', opacity: 1, duration: 1.5, ease: 'power2.out' }
      );
    }
    const r = img.current?.getBoundingClientRect();
    if (r) sparkleBurst(r.left + r.width / 2, r.top + r.height / 2, 12, Math.min(r.width, 320) / 1.8);
  }, [index]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onChange((index + 1) % memories.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + memories.length) % memories.length);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [index, memories.length, onChange]);

  return (
    <Modal onClose={onClose} label={`Memory: ${m.caption}`} width={520}>
      <div className={styles.viewer} style={{ ['--tilt' as string]: tilt.current }}>
        {m.video ? (
          <video className={styles.viewerImg} src={m.video} controls playsInline preload="metadata" poster={m.image} />
        ) : (
          <img ref={img} className={styles.viewerImg} src={m.image} alt={m.caption} />
        )}
        <div className={styles.viewerInfo}>
          <div className={styles.viewerCap}>{m.caption}</div>
          {m.date && <div className={styles.viewerDate}>{m.date}</div>}
        </div>
      </div>
      {memories.length > 1 && (
        <div className={styles.nav}>
          <button type="button" className={styles.navBtn} onClick={() => onChange((index - 1 + memories.length) % memories.length)} aria-label="Previous memory">
            ←
          </button>
          <button type="button" className={styles.navBtn} aria-label="Next memory" onClick={() => onChange((index + 1) % memories.length)}>
            →
          </button>
        </div>
      )}
    </Modal>
  );
}
