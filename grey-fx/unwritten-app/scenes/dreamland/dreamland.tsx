import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import styles from './dreamland.module.css';
import { useWorld } from '../../experience/world.js';
import { Stage } from '../../experience/stage.js';
import { Ambient } from '../../experience/ambient.js';
import { Hud } from '../../experience/hud.js';
import { Modal } from '../../experience/modal.js';
import { Character } from '../../characters/index.js';
import { burstHearts, confettiBurst, sparkleBurst } from '../../lib/effects.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { PALETTE } from '../../lib/shapes.js';
import { sfx } from '../../lib/sfx.js';
import { useNarrow } from '../../lib/use-narrow.js';
import type { Wish } from '../../lib/types.js';
import dreamland from '../../assets/dreamland.png';

const COLORS = [PALETTE.blush, PALETTE.lilac, PALETTE.peach, PALETTE.mint, '#FFD3E0', '#F9A8C4'];
const POS_WIDE = [
  { x: 15, y: 26 },
  { x: 32, y: 14 },
  { x: 50, y: 30 },
  { x: 68, y: 16 },
  { x: 85, y: 28 },
  { x: 60, y: 48 }
];
const POS_NARROW = [
  { x: 22, y: 22 },
  { x: 76, y: 20 },
  { x: 46, y: 34 },
  { x: 18, y: 48 },
  { x: 80, y: 46 },
  { x: 50, y: 58 }
];
const LABEL: Record<Wish['kind'], string> = { wish: 'A wish for 2027', promise: 'A promise', prediction: 'A prediction' };

function Balloon({ color, kind }: { color: string; kind: Wish['kind'] }) {
  return (
    <svg viewBox="0 0 80 140" aria-hidden="true">
      <path d="M40 124c-6 -14 6 -22 0 -40" stroke="#C98F9E" strokeWidth="2.200" fill="none" strokeLinecap="round" />
      <path d="M40 80l-7 10h14z" fill={color} stroke="rgba(201,143,158,.7)" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="40" cy="40" rx="32" ry="38" fill={color} stroke="rgba(201,143,158,.7)" strokeWidth="2.500" />
      <ellipse cx="26" cy="26" rx="7" ry="13" fill="#fff" opacity=".55" transform="rotate(25 26 26)" />
      <path d="M40 18c-3 3 -3 7 0 9 3 -2 3 -6 0 -9z" fill="#fff" opacity=".0" />
      <g transform="translate(40 44)" opacity=".9">
        {kind === 'wish' && <path d="M0 -9l2.600 6.400 6.900.5 -5.300 4.400 1.700 6.700L0 5l-5.900 3.900 1.700-6.700 -5.300-4.400 6.900-.5z" fill="#fff" />}
        {kind === 'promise' && <path d="M0 8c-9-7-13-11-13-16a6.500 6.500 0 0 1 13-3 6.500 6.500 0 0 1 13 3c0 5-4 9-13 16z" fill="#fff" />}
        {kind === 'prediction' && <path d="M-9 0a9 9 0 1 1 18 0 9 9 0 1 1 -18 0M0 -4v4l3 2" stroke="#fff" strokeWidth="2.600" fill="none" strokeLinecap="round" />}
      </g>
    </svg>
  );
}

/**
 * SCENE 05 — Dreamland.
 * Wish balloons drift in a pastel sky. Popping one releases confetti and opens a personal wish,
 * promise or prediction. Cloudy carries the dreams.
 */
export function DreamlandScene() {
  const w = useWorld();
  const narrow = useNarrow();
  const wishes = w.wishes;
  const [popped, setPopped] = useState<Set<string>>(new Set());
  const [shown, setShown] = useState<Wish | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const pos = narrow ? POS_NARROW : POS_WIDE;

  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-balloon]', { y: 420, opacity: 0, duration: 1.8, ease: 'power3.out', stagger: 0.18, delay: 0.3 });
      gsap.from('[data-cloudy]', { x: -240, opacity: 0, duration: 1.4, ease: 'power3.out', delay: 0.2 });
      gsap.to('[data-cloudy]', { x: 36, y: -14, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.6 });
    }, root);
    return () => ctx.revert();
  }, []);

  const pop = (wish: Wish, color: string, e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height * 0.35;
    sfx.pop();
    confettiBurst(x, y, 36);
    sparkleBurst(x, y, 12, 90);
    burstHearts(x, y, 5);
    setPopped((p) => new Set(p).add(wish.id));
    window.setTimeout(() => {
      setShown(wish);
      sfx.twinkle();
    }, 260);
    void color;
  };

  const left = wishes.length - popped.size;

  return (
    <>
      <Stage image={dreamland} depth={20} alt="A dreamy pastel sky with clouds, a rainbow and tiny stars">
        <div ref={root} style={{ position: 'absolute', inset: 0 }}>
          <div className={styles.intro}>
            <div className={styles.introTitle}>Dreamland</div>
            <div className={styles.introSub}>{left === 0 ? 'Every wish has been read ♡' : `Pop a balloon to read a wish, ${w.to}`}</div>
          </div>

          {wishes.map((wish, i) => {
            const p = pos[i % pos.length];
            const c = COLORS[i % COLORS.length];
            return (
              <button
                key={wish.id}
                type="button"
                data-balloon
                className={`${styles.balloon} ${popped.has(wish.id) ? styles.popped : ''}`}
                style={{ ['--x' as string]: `${p.x}%`, ['--y' as string]: `${p.y}%`, ['--w' as string]: narrow ? '19vw' : '8vw', ['--delay' as string]: `${i * -1.1}s`, maxWidth: narrow ? 100 : 120, minWidth: 64 } as CSSProperties}
                onClick={(e) => pop(wish, c, e)}
                aria-label={`Pop a balloon to read a ${wish.kind}`}
              >
                <Balloon color={c} kind={wish.kind} />
              </button>
            );
          })}

          <div data-cloudy className={styles.cloudy} style={{ ['--cx' as string]: narrow ? '4%' : '6%', ['--cy' as string]: narrow ? '68%' : '58%' } as CSSProperties}>
            <Character
              name="cloudy"
              size={narrow ? 150 : 200}
              speech={`I carry everyone’s wishes, ${w.to}. Pop a balloon!`}
              lines={['Wishes taste like cotton candy.', 'I’ll keep every dream safe for you.', 'Make a wish! Then pop another!']}
            />
          </div>
        </div>
      </Stage>
      <Ambient kind="sparkles" count={22} seed={41} />
      <Ambient kind="butterflies" count={3} seed={42} />
      <Ambient kind="balloons" count={4} seed={43} />
      <Hud title="Dreamland" />
      <div className={styles.count} aria-live="polite">
        ✦ {left} balloon{left === 1 ? '' : 's'} left
      </div>
      <AnimatePresence>
        {shown && (
          <Modal onClose={() => setShown(null)} label={LABEL[shown.kind]} width={440}>
            <motion.div className={styles.wishCard} initial={{ rotate: -3 }} animate={{ rotate: 0 }}>
              <span className={styles.wishKind}>{LABEL[shown.kind]}</span>
              <div className={styles.wishText}>“{shown.text}”</div>
              <div className={styles.wishFrom}>— from {w.from} ♡</div>
            </motion.div>
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
}
