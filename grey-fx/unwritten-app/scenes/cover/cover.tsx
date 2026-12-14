import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import styles from './cover.module.css';
import { useWorld } from '../../experience/world.js';
import { Ambient } from '../../experience/ambient.js';
import { Character } from '../../characters/index.js';
import { HEART_D, SPARKLE_D } from '../../lib/shapes.js';
import { burstPetals, rainPetals, sparkleBurst } from '../../lib/effects.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { sfx } from '../../lib/sfx.js';
import meadow from '../../assets/meadow.png';
import invitation from '../../assets/invitation.png';

function Corner({ style }: { style: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={styles.corner} style={style} aria-hidden="true">
      <path d={SPARKLE_D} fill="currentColor" />
    </svg>
  );
}

/**
 * SCENE 01 — The Storybook Invitation.
 * A 3D storybook whose cover swings open, petals rain down, and the story carries the visitor into the meadow.
 */
export function CoverScene() {
  const w = useWorld();
  const [opened, setOpened] = useState(false);
  const book = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const bun = useRef<HTMLDivElement>(null);
  const cta = useRef<HTMLDivElement>(null);

  const open = () => {
    if (opened || w.busy) return;
    setOpened(true);
    w.beginMusic();
    sfx.page();
    const r = book.current?.getBoundingClientRect();
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    if (prefersReducedMotion() || !r) {
      w.go('meadow', 'fade');
      return;
    }
    const bw = r.width;
    const fit = Math.min(1, (window.innerWidth * 0.94) / (bw * 2));
    const tl = gsap.timeline();
    gsap.set(float.current, { animation: 'none' });
    tl.to(cta.current, { opacity: 0, y: 24, duration: 0.4, ease: 'power2.in' }, 0);
    tl.to(bun.current, { x: bw * 0.6, y: 30, opacity: 0, rotation: 14, duration: 0.55, ease: 'back.in(2)' }, 0);
    tl.to(float.current, { y: 0, rotateX: 0, duration: 0.4 }, 0);
    tl.to(cover.current, { rotateY: -176, duration: 1.7, ease: 'power3.inOut' }, 0.25);
    tl.to(book.current, { x: (bw / 2) * fit, scale: fit, duration: 1.7, ease: 'power3.inOut' }, 0.25);
    tl.call(() => burstPetals(cx, cy, 28), [], 0.9);
    tl.call(() => sfx.sweep(), [], 0.9);
    tl.call(() => rainPetals(60, 1.2), [], 1.1);
    tl.call(() => sparkleBurst(cx + bw * 0.1, cy, 22, bw * 0.9), [], 1.7);
    tl.call(() => sfx.twinkle(), [], 1.7);
    tl.to(book.current, { scale: fit * 2.4, x: (bw / 2) * fit - bw * 0.62 * fit * 1.3, duration: 1.1, ease: 'power3.in' }, 2.55);
    tl.call(() => w.go('meadow', 'petals', { x: cx, y: cy }), [], 3.0);
  };

  return (
    <div className={styles.root}>
      <div className={styles.backdrop} style={{ backgroundImage: `url(${meadow})` }} />
      <div className={styles.tint} />
      <Ambient kind="petals" count={14} seed={3} />
      <Ambient kind="sparkles" count={12} seed={5} />

      <div className={styles.stageWrap}>
        <div ref={float} className={styles.bookFloat} style={{ transformStyle: 'preserve-3d' }}>
          <div ref={book} className={styles.book}>
            <div className={styles.pagesEdge} />
            <div className={styles.page}>
              <div className={styles.pageOrn}>✦ ✦ ✦</div>
              <div className={styles.once}>Once upon a time…</div>
              <div className={styles.hand}>{w.coverMessage}</div>
              <div className={styles.pageName}>For {w.to}</div>
              <div className={styles.from}>with love, {w.from} ♡</div>
            </div>
            <div ref={cover} className={styles.cover}>
              <div className={`${styles.face} ${styles.front}`}>
                <div className={styles.frame} />
                <Corner style={{ top: '6cqw', left: '9cqw' }} />
                <Corner style={{ top: '6cqw', right: '6.5cqw' }} />
                <Corner style={{ bottom: '6cqw', left: '9cqw' }} />
                <Corner style={{ bottom: '6cqw', right: '6.5cqw' }} />
                <div className={styles.presents}>GREY FX PRESENTS</div>
                <h1 className={styles.title}>
                  THE
                  <br />
                  UNWRITTEN
                  <span className={styles.year}>2027</span>
                </h1>
                <div className={styles.tagline}>{w.tagline}</div>
                <div className={styles.shine} />
                <svg viewBox="0 0 24 24" className={styles.clasp} aria-hidden="true">
                  <path d={HEART_D} fill="#F4D58B" stroke="#D9A93C" strokeWidth="1.2" />
                  <path d="M8 6.5c1-1 2.5-1.200 3.500-.2" stroke="#FFF6D9" strokeWidth="1.400" fill="none" strokeLinecap="round" />
                </svg>
              </div>
              <div className={`${styles.face} ${styles.back}`}>
                <img className={styles.backImg} src={invitation} alt="Bunbun holding a little envelope in a blossoming meadow" draggable={false} />
                <div className={styles.backShade} />
              </div>
            </div>
          </div>
          <div ref={bun} className={styles.bun} style={{ position: 'absolute' }}>
            <Character
              name="bunbun"
              pose="hold"
              size={Math.max(80, Math.min(124, window.innerWidth * 0.21))}
              lines={['Psst… that envelope is for you!', 'Tap the button, I can’t wait! ♡', 'Eeee! Open it, open it!']}
            />
          </div>
        </div>
      </div>

      <div ref={cta} className={styles.cta}>
        <button type="button" className={styles.open} onClick={open} disabled={opened}>
          OPEN MY STORY ♡
        </button>
        <div className={styles.hint}>A little surprise made just for {w.to}</div>
        <Link className={styles.createLink} to="/create">Make your own story ♡</Link>
      </div>
    </div>
  );
}
