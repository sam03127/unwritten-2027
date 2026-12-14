import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import gsap from 'gsap';
import styles from './stage.module.css';
import { prefersReducedMotion } from '../lib/motion.js';

/** Props for {@link Stage}. */
export interface StageProps {
  /** Background illustration. */
  image: string;
  /** How strongly the background responds to pointer / device tilt (px). */
  depth?: number;
  /** Accessible description of the illustration (decorative when empty). */
  alt?: string;
  /** Scene content, positioned inside a layer that parallaxes slightly more than the background. */
  children?: ReactNode;
  /** Objects that sit on a nearer layer (moves more). */
  foreground?: ReactNode;
  /** Extra inline style on the root. */
  style?: CSSProperties;
}

/**
 * A full-screen illustrated scene with gentle multi-layer parallax driven by the mouse
 * or the phone's tilt. The background and the interactive layer move at different depths.
 * @param props - see {@link StageProps}
 */
export function Stage({ image, depth = 16, alt = '', children, foreground, style }: StageProps) {
  const root = useRef<HTMLDivElement>(null);
  const bg = useRef<HTMLImageElement>(null);
  const mid = useRef<HTMLDivElement>(null);
  const near = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current;
    if (!el) return;
    const qb = gsap.quickTo(bg.current, 'x', { duration: 1.1, ease: 'power3.out' });
    const qbY = gsap.quickTo(bg.current, 'y', { duration: 1.1, ease: 'power3.out' });
    const qm = gsap.quickTo(mid.current, 'x', { duration: 1.1, ease: 'power3.out' });
    const qmY = gsap.quickTo(mid.current, 'y', { duration: 1.1, ease: 'power3.out' });
    const qn = gsap.quickTo(near.current, 'x', { duration: 1.1, ease: 'power3.out' });
    const qnY = gsap.quickTo(near.current, 'y', { duration: 1.1, ease: 'power3.out' });
    const apply = (nx: number, ny: number) => {
      qb(-nx * depth);
      qbY(-ny * depth * 0.6);
      qm(nx * depth * 0.45);
      qmY(ny * depth * 0.3);
      qn(nx * depth * 1.3);
      qnY(ny * depth * 0.8);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      apply((e.clientX / window.innerWidth - 0.5) * 2, (e.clientY / window.innerHeight - 0.5) * 2);
    };
    const tilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      apply(Math.max(-1, Math.min(1, e.gamma / 25)), Math.max(-1, Math.min(1, (e.beta - 45) / 25)));
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('deviceorientation', tilt);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('deviceorientation', tilt);
    };
  }, [depth]);

  return (
    <div ref={root} className={styles.stage} style={style}>
      <img ref={bg} className={styles.bg} src={image} alt={alt} draggable={false} />
      <div className={styles.glow} />
      <div ref={mid} className={styles.layer}>
        {children}
      </div>
      <div ref={near} className={styles.layer} style={{ pointerEvents: 'none' }}>
        {foreground}
      </div>
      <div className={styles.vignette} />
    </div>
  );
}
