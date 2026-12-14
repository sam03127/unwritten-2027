import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import styles from './little.module.css';
import { useWorld } from '../../experience/world.js';
import { Stage } from '../../experience/stage.js';
import { Ambient } from '../../experience/ambient.js';
import { Hud } from '../../experience/hud.js';
import { Modal } from '../../experience/modal.js';
import { BloomFlower } from '../../experience/flower.js';
import { Character } from '../../characters/index.js';
import { GiftArt, HeartArt, LocketArt, MushroomArt, StarArt } from './little-art.js';
import { LITTLE_TOTAL } from '../../lib/constants.js';
import { burstHearts, burstPetals, confettiBurst, sparkleBurst } from '../../lib/effects.js';
import { HEART_D } from '../../lib/shapes.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { sfx } from '../../lib/sfx.js';
import { useNarrow } from '../../lib/use-narrow.js';
import glade from '../../assets/glade.png';

type Spot = { x: number; y: number };
const SPOTS: Record<string, { wide: Spot; tall: Spot }> = {
  flower1: { wide: { x: 30, y: 62 }, tall: { x: 22, y: 60 } },
  flower2: { wide: { x: 70, y: 60 }, tall: { x: 80, y: 62 } },
  heart: { wide: { x: 50, y: 40 }, tall: { x: 50, y: 40 } },
  gift: { wide: { x: 62, y: 70 }, tall: { x: 62, y: 74 } },
  mushroom: { wide: { x: 20, y: 74 }, tall: { x: 22, y: 78 } },
  star1: { wide: { x: 38, y: 24 }, tall: { x: 26, y: 28 } },
  star2: { wide: { x: 84, y: 40 }, tall: { x: 82, y: 34 } },
  locket: { wide: { x: 8, y: 50 }, tall: { x: 10, y: 48 } }
};

/**
 * SCENE 06 — The Little Things.
 * Eight discoveries: bloom the flowers, tap the heart, open Pip's gift, wake the mushroom,
 * catch two secret stars, and follow Flutter to a hidden locket. Finding all of them unlocks the Secret Star.
 */
export function LittleScene() {
  const w = useWorld();
  const narrow = useNarrow();
  const root = useRef<HTMLDivElement>(null);
  const [gift, setGift] = useState<string | null>(null);
  const [giftNo, setGiftNo] = useState(0);
  const [lockedIn, setLockedIn] = useState(false);
  const [locketVisible, setLocketVisible] = useState(false);
  const [butterflyUsed, setButterflyUsed] = useState(false);
  const guide = useRef<HTMLDivElement>(null);
  const done = w.found.size;

  const at = useMemo(() => {
    const k = narrow ? 'tall' : 'wide';
    return (id: string): CSSProperties => ({ ['--x' as string]: `${SPOTS[id][k].x}%`, ['--y' as string]: `${SPOTS[id][k].y}%` }) as CSSProperties;
  }, [narrow]);

  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-item]', { scale: 0, opacity: 0, duration: 0.7, ease: 'back.out(2.2)', stagger: 0.1, delay: 0.4 });
      gsap.from('[data-pip]', { x: 200, opacity: 0, duration: 0.9, ease: 'back.out(1.5)', delay: 0.3 });
    }, root);
    return () => ctx.revert();
  }, []);

  const celebrate = (id: string, label: string, x: number, y: number) => {
    const fresh = w.find(id);
    if (!fresh) return false;
    const n = w.found.size + 1;
    if (n >= LITTLE_TOTAL) {
      w.toast('✦ You found everything! The Secret Star is awake ✦');
      window.setTimeout(() => {
        sfx.fanfare();
        confettiBurst(window.innerWidth / 2, window.innerHeight * 0.55, 80);
      }, 500);
    } else {
      w.toast(`${label}  (${n}/${LITTLE_TOTAL})`);
    }
    sparkleBurst(x, y, 10, 70);
    return true;
  };

  const centre = (e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  const tapHeart = (e: React.MouseEvent) => {
    const { x, y } = centre(e);
    sfx.chime();
    burstHearts(x, y, 14);
    celebrate('heart', 'A little heart found ♡', x, y);
  };
  const tapStar = (id: string, text: string) => (e: React.MouseEvent) => {
    const { x, y } = centre(e);
    sfx.twinkle();
    sparkleBurst(x, y, 16, 90);
    w.toast(`“${text}”`);
    celebrate(id, 'A secret star caught ✦', x, y);
  };
  const tapMushroom = (e: React.MouseEvent) => {
    const { x, y } = centre(e);
    sfx.bloom();
    burstPetals(x, y, 14);
    celebrate('mushroom', 'The mushroom puffed glitter!', x, y);
  };
  const tapGift = (e: React.MouseEvent) => {
    const { x, y } = centre(e);
    sfx.fanfare();
    confettiBurst(x, y, 40);
    celebrate('gift', 'Pip’s gift opened!', x, y);
    setGift(w.gifts[giftNo % w.gifts.length]);
    setGiftNo((n) => n + 1);
  };

  const followButterfly = () => {
    if (butterflyUsed || lockedIn) return;
    setLockedIn(true);
    sfx.sweep();
    w.toast('Follow Flutter… ✦');
    const el = guide.current;
    const target = SPOTS.locket[narrow ? 'tall' : 'wide'];
    const tx = (window.innerWidth * target.x) / 100;
    const ty = (window.innerHeight * target.y) / 100;
    const done2 = () => {
      setLocketVisible(true);
      setButterflyUsed(true);
      setLockedIn(false);
      sparkleBurst(tx, ty, 18, 90);
      sfx.twinkle();
    };
    if (!el || prefersReducedMotion()) {
      done2();
      return;
    }
    const x0 = window.innerWidth * 0.6;
    const y0 = window.innerHeight * 0.35;
    gsap.set(el, { x: x0, y: y0, opacity: 1, rotation: -20 });
    gsap
      .timeline({ onComplete: () => void gsap.to(el, { opacity: 0, duration: 0.6, delay: 0.5, onComplete: done2 }) })
      .to(el, { x: window.innerWidth * 0.4, y: window.innerHeight * 0.2, rotation: 10, duration: 0.9, ease: 'sine.inOut' })
      .to(el, { x: window.innerWidth * 0.2, y: window.innerHeight * 0.45, rotation: -12, duration: 0.9, ease: 'sine.inOut' })
      .to(el, { x: tx - 32, y: ty - 40, rotation: 0, duration: 1, ease: 'sine.inOut' });
  };

  const tapLocket = (e: React.MouseEvent) => {
    const { x, y } = centre(e);
    sfx.bloom();
    burstHearts(x, y, 10);
    w.toast(`Inside the locket: a tiny photo of you and ${w.from} ♡`);
    celebrate('locket', 'Hidden locket found!', x, y);
  };

  const has = (id: string) => w.found.has(id);
  const item = (id: string, node: ReactNode, onClick: (e: React.MouseEvent) => void, label: string, extra?: string) => (
    <button key={id} type="button" data-item className={`${styles.item} ${has(id) ? styles.gone : ''} ${extra ?? ''}`} style={at(id)} onClick={onClick} aria-label={label}>
      {node}
    </button>
  );

  return (
    <>
      <Stage image={glade} depth={16} alt="A glowing enchanted blossom glade with mushrooms and flower baskets">
        <div ref={root} style={{ position: 'absolute', inset: 0 }}>
          <div className={styles.intro}>
            <div className={styles.introTitle}>The Little Things</div>
            <div className={styles.introSub}>
              {done >= LITTLE_TOTAL ? 'You found them all! Go wake the Secret Star ✦' : `Find all ${LITTLE_TOTAL} little things, ${w.to}. Tap everything!`}
            </div>
          </div>

          <div style={at('flower1')}>
            <BloomFlower color="#F59FB8" size={narrow ? 46 : 62} bloomed={has('flower1')} style={{ left: `${SPOTS.flower1[narrow ? 'tall' : 'wide'].x}%`, top: `${SPOTS.flower1[narrow ? 'tall' : 'wide'].y}%`, transform: 'translate(-50%,-50%)', zIndex: 4 }} label="A flower with a message" onBloom={() => { w.toast('“You are someone’s favourite person.”'); const r = { x: window.innerWidth * SPOTS.flower1[narrow ? 'tall' : 'wide'].x / 100, y: window.innerHeight * SPOTS.flower1[narrow ? 'tall' : 'wide'].y / 100 }; celebrate('flower1', 'A flower’s secret!', r.x, r.y); }} />
          </div>
          <div style={at('flower2')}>
            <BloomFlower color="#C9A9EE" size={narrow ? 46 : 62} bloomed={has('flower2')} style={{ left: `${SPOTS.flower2[narrow ? 'tall' : 'wide'].x}%`, top: `${SPOTS.flower2[narrow ? 'tall' : 'wide'].y}%`, transform: 'translate(-50%,-50%)', zIndex: 4 }} label="A flower with a message" onBloom={() => { w.toast('“Tiny moments are the whole story.”'); const r = { x: window.innerWidth * SPOTS.flower2[narrow ? 'tall' : 'wide'].x / 100, y: window.innerHeight * SPOTS.flower2[narrow ? 'tall' : 'wide'].y / 100 }; celebrate('flower2', 'Another flower’s secret!', r.x, r.y); }} />
          </div>

          {item('heart', <HeartArt size={narrow ? 50 : 62} />, tapHeart, 'A floating heart', '')}
          {item('mushroom', <MushroomArt size={narrow ? 56 : 72} />, tapMushroom, 'A magic mushroom')}
          {item('gift', <GiftArt size={narrow ? 62 : 82} open={has('gift')} />, tapGift, 'A gift box')}
          {item('star1', <StarArt size={narrow ? 38 : 48} />, tapStar('star1', 'You make the whole sky brighter.'), 'A hidden star', styles.star)}
          {item('star2', <StarArt size={narrow ? 38 : 48} />, tapStar('star2', 'Make a wish. I already did.'), 'A hidden star', styles.star)}

          {locketVisible && (
            <button type="button" className={`${styles.item} ${has('locket') ? styles.gone : ''}`} style={at('locket')} onClick={tapLocket} aria-label="A hidden locket">
              <span className={styles.glimmer} />
              <LocketArt size={narrow ? 48 : 62} />
            </button>
          )}

          <div data-pip className={styles.pip} style={{ ['--px' as string]: narrow ? '52%' : '77%' } as CSSProperties}>
            <Character
              name="pip"
              pose="hold"
              size={narrow ? 110 : 150}
              speech={`I’m Pip! I guard secret gifts. Can you find all ${LITTLE_TOTAL}?`}
              lines={['Tap the gift! Go on!', 'Stars hide in the sparkly places.', 'Follow the butterfly, she knows a secret!']}
            />
          </div>

          {!butterflyUsed && (
            <div style={{ position: 'absolute', left: narrow ? '62%' : '40%', top: narrow ? '15%' : '41%', zIndex: 6 }}>
              <Character name="flutter" size={narrow ? 56 : 76} onTap={followButterfly} lines={['Follow me!']} />
            </div>
          )}
        </div>
      </Stage>
      <div ref={guide} className={styles.guide} style={{ opacity: 0, width: 72 }} aria-hidden="true">
        <Character name="flutter" size={72} />
      </div>
      <Ambient kind="fireflies" count={16} seed={51} />
      <Ambient kind="petals" count={8} seed={52} />
      <Hud title="The Little Things" />
      <div className={styles.meter} aria-live="polite">
        <span>
          {done}/{LITTLE_TOTAL} found
        </span>
        <span className={styles.dots}>
          {Array.from({ length: LITTLE_TOTAL }, (_, i) => (
            <svg key={i} viewBox="0 0 24 24" className={`${styles.dot} ${i < done ? '' : styles.dotOff}`}>
              <path d={HEART_D} fill={i < done ? '#EF6C94' : '#E8C3CE'} />
            </svg>
          ))}
        </span>
      </div>
      <AnimatePresence>
        {gift && (
          <Modal onClose={() => setGift(null)} label="A gift from Pip" width={430}>
            <div className={styles.giftCard}>
              <div className={styles.giftEmoji} aria-hidden="true">
                🎁
              </div>
              <div className={styles.giftTitle}>Pip’s gift for you</div>
              <div className={styles.giftText}>“{gift}”</div>
              <button type="button" className={styles.cta} onClick={() => setGift(null)}>
                THANK YOU, PIP ♡
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
}
