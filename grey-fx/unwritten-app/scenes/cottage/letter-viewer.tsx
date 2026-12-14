import { useEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import styles from './cottage.module.css';
import { Modal } from '../../experience/modal.js';
import { ENVELOPES, EnvelopeFlap, EnvelopePocket } from './envelope-art.js';
import { burstHearts, sparkleBurst } from '../../lib/effects.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { HEART_D } from '../../lib/shapes.js';
import { sfx } from '../../lib/sfx.js';
import type { Letter } from '../../lib/types.js';

/** Props for {@link LetterViewer}. */
export interface LetterViewerProps {
  /** The letter to open. */
  letter: Letter;
  /** Close the letter. */
  onClose: () => void;
}

/**
 * Plays a paper-envelope opening: the wax seal pops, the flap folds back in 3D, and the
 * lined letter slides out onto the screen. Hidden P.S. messages are revealed by tapping.
 * @param props - see {@link LetterViewerProps}
 */
export function LetterViewer({ letter, onClose }: LetterViewerProps) {
  const c = ENVELOPES[letter.envelope];
  const flap = useRef<HTMLDivElement>(null);
  const seal = useRef<SVGSVGElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const env = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [showPs, setShowPs] = useState(false);
  const reduce = prefersReducedMotion();

  useEffect(() => {
    if (reduce) {
      gsap.set(flap.current, { rotationX: 180 });
      gsap.set(seal.current, { scale: 0, opacity: 0 });
      gsap.set(env.current, { opacity: 0.0, height: 0, marginTop: 0 });
      setRevealed(true);
      return;
    }
    gsap.set(flap.current, { rotationX: 0 });
    const tl = gsap.timeline({ delay: 0.5 });
    tl.call(() => sfx.paper(), [], 0);
    tl.to(seal.current, { scale: 1.45, rotation: 12, duration: 0.22, ease: 'power2.out' }, 0);
    tl.to(seal.current, { scale: 0, opacity: 0, rotation: 70, duration: 0.3, ease: 'back.in(3)' }, 0.22);
    tl.call(() => {
      const r = seal.current?.getBoundingClientRect();
      if (r) sparkleBurst(r.left + r.width / 2, r.top + r.height / 2, 10, 60);
    }, [], 0.25);
    tl.to(flap.current, { rotationX: 180, duration: 0.8, ease: 'power2.inOut' }, 0.5);
    tl.set(flap.current, { zIndex: 1 }, 1.0);
    tl.fromTo(paper.current, { y: 0, opacity: 1 }, { y: -90, duration: 0.7, ease: 'power2.out' }, 1.1);
    tl.call(() => {
      setRevealed(true);
      sfx.chime();
    }, [], 1.5);
    tl.to(env.current, { opacity: 0, y: 80, scale: 0.85, duration: 0.7, ease: 'power2.in' }, 1.75);
    tl.set(env.current, { display: 'none' }, 2.45);
    return () => {
      tl.kill();
    };
  }, [reduce]);

  useEffect(() => {
    if (!revealed || reduce || !sheet.current) return;
    gsap.fromTo(sheet.current, { y: 120, rotation: -3, opacity: 0, scale: 0.9 }, { y: 0, rotation: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.5)' });
    gsap.from('[data-line]', { opacity: 0, y: 12, duration: 0.6, stagger: 0.25, delay: 0.5, ease: 'power2.out' });
    const r = sheet.current.getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top + 40, 7);
  }, [revealed, reduce]);

  const peel = (e: React.MouseEvent) => {
    setShowPs(true);
    sfx.twinkle();
    burstHearts(e.clientX, e.clientY, 8);
  };

  return (
    <Modal onClose={onClose} label={`Letter: ${letter.title}`} width={480}>
      <div className={styles.letterWrap} style={{ ['--env-dark' as string]: c.dark } as CSSProperties}>
        <div ref={env} className={styles.envOpen} style={revealed && reduce ? { display: 'none' } : undefined}>
          <div className={styles.envBack} />
          <div ref={paper} className={styles.paper} />
          <div className={styles.envFront}>
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '88%' }}>
              <EnvelopePocket style={letter.envelope} />
            </div>
          </div>
          <div ref={flap} className={styles.flap}>
            <div className={styles.flapFace}>
              <EnvelopeFlap style={letter.envelope} />
            </div>
            <div className={`${styles.flapFace} ${styles.flapInside}`}>
              <EnvelopeFlap style={letter.envelope} inside />
            </div>
          </div>
          <svg ref={seal} viewBox="-16 -16 32 32" className={styles.seal} aria-hidden="true">
            <circle r="14" fill={c.seal} stroke="rgba(0,0,0,.15)" strokeWidth="1.500" />
            <g transform="translate(-12 -12) scale(1)">
              <path d={HEART_D} fill="#fff" opacity=".92" transform="translate(5 5) scale(.58)" />
            </g>
          </svg>
        </div>

        {revealed && (
          <div ref={sheet} className={styles.sheet} style={{ marginTop: reduce ? 30 : -34 }}>
            <h2 className={styles.lTitle}>{letter.title}</h2>
            <div className={styles.lBody}>
              {letter.body.map((p, i) => (
                <p key={i} data-line>
                  {p}
                </p>
              ))}
            </div>
            {letter.photo && <img src={letter.photo} alt="" style={{ width: '100%', borderRadius: 4, marginTop: 14 }} loading="lazy" />}
            {letter.voice && (
              <div className={styles.voice}>
                <audio controls src={letter.voice} preload="none" />
              </div>
            )}
            {letter.ps && (
              <div className={styles.ps}>
                {showPs ? (
                  <div className={styles.psText}>P.S. {letter.ps}</div>
                ) : (
                  <button type="button" className={styles.psHidden} onClick={peel}>
                    <span aria-hidden="true">✉</span> There’s something written on the back… tap to peek
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
