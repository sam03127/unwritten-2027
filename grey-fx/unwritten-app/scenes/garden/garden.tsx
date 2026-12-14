import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import styles from './garden.module.css';
import { useWorld } from '../../experience/world.js';
import { Stage } from '../../experience/stage.js';
import { Ambient } from '../../experience/ambient.js';
import { Hud } from '../../experience/hud.js';
import { BloomFlower } from '../../experience/flower.js';
import { Character } from '../../characters/index.js';
import { MemoryViewer } from './memory-viewer.js';
import { burstHearts, sparkleBurst } from '../../lib/effects.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { sfx } from '../../lib/sfx.js';
import { useNarrow } from '../../lib/use-narrow.js';
import garden from '../../assets/garden.png';

const LAYOUT_WIDE = [
  { x: 24, y: 24, w: 17, tilt: -4 },
  { x: 42, y: 30, w: 17, tilt: 3 },
  { x: 60, y: 22, w: 17, tilt: -2 },
  { x: 78, y: 31, w: 17, tilt: 5 }
];
const LAYOUT_NARROW = [
  { x: 28, y: 20, w: 38, tilt: -4 },
  { x: 72, y: 24, w: 38, tilt: 3 },
  { x: 30, y: 44, w: 38, tilt: 2 },
  { x: 71, y: 48, w: 38, tilt: -3 }
];

/**
 * SCENE 03 — The Memory Garden.
 * Photographs hang from a ribbon between blossoms, sway gently and develop when opened.
 * Poppy the hedgehog guides the way, and flowers hold small secret notes.
 */
export function GardenScene() {
  const w = useWorld();
  const narrow = useNarrow();
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const root = useRef<HTMLDivElement>(null);
  const memories = w.memories;
  const layout = narrow ? LAYOUT_NARROW : LAYOUT_WIDE;

  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-pol]', { y: -140, opacity: 0, rotation: 'random(-25,25)', duration: 1.1, ease: 'elastic.out(1,0.55)', stagger: 0.16, delay: 0.35 });
      gsap.from('[data-poppy]', { x: -160, opacity: 0, duration: 1, ease: 'back.out(1.4)', delay: 0.4 });
    }, root);
    return () => ctx.revert();
  }, []);

  const openMemory = (i: number, e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top + r.height / 2, 6);
    sparkleBurst(r.left + r.width / 2, r.top + r.height / 2, 8, 70);
    sfx.bloom();
    setSeen((s) => new Set(s).add(memories[i].id));
    setOpen(i);
  };

  const lineY = narrow ? ['17%', '41%'] : ['21%'];

  return (
    <>
      <Stage image={garden} depth={16} alt="A flower garden with a white fence and cherry blossom branches">
        <div ref={root} style={{ position: 'absolute', inset: 0 }}>
          <div className={styles.intro}>
            <div className={styles.introTitle}>The Memory Garden</div>
            <div className={styles.introSub}>
              {seen.size === memories.length ? 'You found every memory ♡' : `Tap a photograph, ${w.to}. Each one is a tiny story.`}
            </div>
          </div>

          {lineY.map((y) => (
            <div key={y} className={styles.line} style={{ ['--ly' as string]: y } as CSSProperties}>
              <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 2 Q25 9 50 5 T100 2" stroke="#F4D58B" strokeWidth="0.8" fill="none" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 3 }} />
                <path d="M0 2 Q25 9 50 5 T100 2" stroke="#fff" strokeWidth="0.3" fill="none" vectorEffect="non-scaling-stroke" strokeDasharray="2 10" strokeLinecap="round" style={{ strokeWidth: 3, opacity: 0.8 }} />
              </svg>
            </div>
          ))}

          {memories.map((m, i) => {
            const p = layout[i % layout.length];
            return (
              <button
                key={m.id}
                type="button"
                data-pol
                className={styles.polaroid}
                style={{ ['--x' as string]: `${p.x}%`, ['--y' as string]: `${p.y}%`, ['--w' as string]: narrow ? '34vw' : `${p.w}vw`, ['--tilt' as string]: `${p.tilt}deg`, ['--delay' as string]: `${i * -0.9}s`, maxWidth: narrow ? 170 : 250 } as CSSProperties}
                onClick={(e) => openMemory(i, e)}
                aria-label={`Open memory: ${m.caption}`}
              >
                <span className={styles.clip} />
                {seen.has(m.id) && <span className={styles.found}>♡</span>}
                <span className={styles.card}>
                  <img className={styles.photo} src={m.image} alt="" loading="lazy" draggable={false} />
                  <span className={styles.cap}>{m.caption}</span>
                </span>
              </button>
            );
          })}

          <BloomFlower color="#F59FB8" size={narrow ? 46 : 60} style={{ left: narrow ? '8%' : '44%', top: narrow ? '73%' : '66%', zIndex: 3 }} label="A flower holding a note" onBloom={() => w.toast(`“Every photo is a little ${w.to}-shaped piece of my heart.”`)} />
          <BloomFlower color="#C9A9EE" size={narrow ? 46 : 60} style={{ left: narrow ? '86%' : '62%', top: narrow ? '74%' : '70%', zIndex: 3 }} label="A flower holding a note" onBloom={() => w.toast('“Some memories don’t fade. They bloom.”')} />

          <div data-poppy className={styles.poppy} style={{ ['--px' as string]: narrow ? '30%' : '7%' } as CSSProperties}>
            <Character
              name="poppy"
              pose="wave"
              size={narrow ? 120 : 160}
              speech={`Hi ${w.to}! I’m Poppy. Tap a photo to open the memory!`}
              lines={['These flowers keep our little secrets.', 'Each photo was picked with love.', 'Want to see them all? I’ll wait!']}
            />
          </div>
        </div>
      </Stage>
      <Ambient kind="petals" count={14} seed={21} />
      <Ambient kind="butterflies" count={3} seed={22} />
      <Ambient kind="sparkles" count={10} seed={23} />
      <Hud title="Memory Garden" />
      <AnimatePresence>{open !== null && <MemoryViewer memories={memories} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  );
}
