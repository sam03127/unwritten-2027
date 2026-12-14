import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import styles from './cottage.module.css';
import { useWorld } from '../../experience/world.js';
import { Stage } from '../../experience/stage.js';
import { Ambient } from '../../experience/ambient.js';
import { Hud } from '../../experience/hud.js';
import { Character } from '../../characters/index.js';
import { ClosedEnvelope } from './envelope-art.js';
import { LetterViewer } from './letter-viewer.js';
import { burstHearts, sparkleBurst } from '../../lib/effects.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { sfx } from '../../lib/sfx.js';
import { useNarrow } from '../../lib/use-narrow.js';
import cottage from '../../assets/cottage.png';

const POS_WIDE = [
  { x: 17, y: 34 },
  { x: 83, y: 32 },
  { x: 77, y: 60 }
];
const POS_NARROW = [
  { x: 24, y: 24 },
  { x: 76, y: 22 },
  { x: 50, y: 74 }
];

/**
 * SCENE 04 — Love Letter Cottage.
 * Warm windows glow, envelopes float around the cottage and Teddy keeps every letter safe.
 */
export function CottageScene() {
  const w = useWorld();
  const narrow = useNarrow();
  const letters = w.letters;
  const [open, setOpen] = useState<string | null>(null);
  const [read, setRead] = useState<Set<string>>(new Set());
  const root = useRef<HTMLDivElement>(null);
  const pos = narrow ? POS_NARROW : POS_WIDE;
  const current = letters.find((l) => l.id === open) ?? null;

  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-env]', { y: -240, opacity: 0, rotation: 'random(-40,40)', duration: 1.3, ease: 'back.out(1.5)', stagger: 0.22, delay: 0.4 });
      gsap.from('[data-teddy]', { y: 200, opacity: 0, duration: 0.9, ease: 'back.out(1.6)', delay: 0.3 });
    }, root);
    return () => ctx.revert();
  }, []);

  const openLetter = (id: string, e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top + r.height / 2, 6);
    sparkleBurst(r.left + r.width / 2, r.top + r.height / 2, 8, 60);
    sfx.paper();
    setRead((s) => new Set(s).add(id));
    setOpen(id);
  };

  return (
    <>
      <Stage image={cottage} depth={14} alt="A tiny pastel cottage with heart-shaped windows and a heart mailbox">
        <div ref={root} style={{ position: 'absolute', inset: 0 }}>
          <div className={styles.intro}>
            <div className={styles.introTitle}>Love Letter Cottage</div>
            <div className={styles.introSub}>
              {read.size === letters.length ? 'You read every letter ♡' : `${letters.length} letters are waiting for you, ${w.to}`}
            </div>
          </div>

          {letters.map((l, i) => (
            <button
              key={l.id}
              type="button"
              data-env
              className={`${styles.env} ${read.has(l.id) ? styles.opened : ''}`}
              style={{ ['--x' as string]: `${pos[i % pos.length].x}%`, ['--y' as string]: `${pos[i % pos.length].y}%`, ['--w' as string]: narrow ? '30vw' : '13vw', ['--delay' as string]: `${i * -1.4}s`, maxWidth: narrow ? 150 : 190 } as CSSProperties}
              onClick={(e) => openLetter(l.id, e)}
              aria-label={`Open letter: ${l.title}`}
            >
              <span className={styles.envBody}>
                <ClosedEnvelope style={l.envelope} />
              </span>
              <span className={styles.envLabel}>{l.title}</span>
            </button>
          ))}

          <div data-teddy className={styles.teddy} style={{ ['--tx' as string]: narrow ? '8%' : '9%' } as CSSProperties}>
            <Character
              name="teddy"
              pose="hold"
              size={narrow ? 120 : 165}
              speech={`Hello ${w.to}! I kept all of ${w.from}’s letters safe for you.`}
              lines={['Be gentle, they’re very precious.', 'Some letters have secrets on the back!', `${w.from} wrote these just for you.`]}
            />
          </div>
        </div>
      </Stage>
      <Ambient kind="hearts" count={8} seed={31} />
      <Ambient kind="petals" count={8} seed={32} />
      <Ambient kind="fireflies" count={8} seed={33} />
      <Hud title="Love Letter Cottage" />
      <AnimatePresence>{current && <LetterViewer key={current.id} letter={current} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  );
}
