import { useEffect, useMemo, useRef, type CSSProperties } from 'react';
import gsap from 'gsap';
import styles from './meadow.module.css';
import { useWorld } from '../../experience/world.js';
import { Stage } from '../../experience/stage.js';
import { Ambient } from '../../experience/ambient.js';
import { Hud } from '../../experience/hud.js';
import { BloomFlower } from '../../experience/flower.js';
import { Character } from '../../characters/index.js';
import { DestinationArt } from './destination-art.js';
import { burstHearts, sparkleBurst } from '../../lib/effects.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { sfx } from '../../lib/sfx.js';
import { useNarrow } from '../../lib/use-narrow.js';
import { LITTLE_TOTAL } from '../../lib/constants.js';
import type { DestinationId, SceneId } from '../../lib/types.js';
import type { TransitionKind } from '../../experience/transitions.js';
import meadow from '../../assets/meadow.png';

interface Dest {
  id: DestinationId;
  label: string;
  sub: string;
  scene: SceneId;
  kind: TransitionKind;
  tint: string;
  edge: string;
  wide: [number, number];
  tall: [number, number];
}

const DESTS: Dest[] = [
  { id: 'dream', label: 'Dreamland', sub: 'with Cloudy', scene: 'dreamland', kind: 'clouds', tint: '#E4D2F8', edge: '#B99BE0', wide: [50, 33], tall: [50, 26] },
  { id: 'letter', label: 'Love Letter Cottage', sub: 'with Teddy', scene: 'cottage', kind: 'heart', tint: '#FFDDE8', edge: '#EDA3BC', wide: [26, 49], tall: [26, 40] },
  { id: 'little', label: 'The Little Things', sub: 'with Pip', scene: 'little', kind: 'butterflies', tint: '#CFEBDB', edge: '#8FCDAB', wide: [74, 51], tall: [74, 40] },
  { id: 'memory', label: 'Memory Garden', sub: 'with Poppy', scene: 'garden', kind: 'petals', tint: '#FBD0DE', edge: '#EDA3BC', wide: [13, 68], tall: [26, 58] },
  { id: 'finale', label: 'A New Beginning', sub: 'the finale', scene: 'finale', kind: 'sparkle', tint: '#FFEAB6', edge: '#E9C77D', wide: [50, 63], tall: [74, 58] },
  { id: 'secret', label: 'Secret Star', sub: 'hidden', scene: 'secret', kind: 'sparkle', tint: '#FFF1C4', edge: '#E9C77D', wide: [88, 28], tall: [50, 47] }
];

const MEADOW_FLOWERS: Array<{ x: number; y: number; c: string; msg: string }> = [
  { x: 4, y: 76, c: '#F59FB8', msg: '“You make ordinary days feel like fairytales.”' },
  { x: 91, y: 74, c: '#C9A9EE', msg: '“Somebody thinks you’re wonderful. Hint: it’s the sender.”' },
  { x: 64, y: 80, c: '#FFB58F', msg: '“Little hint: keep an eye on the butterfly.”' }
];

/**
 * SCENE 02 — The Welcome Meadow.
 * Bunbun greets the visitor by name, Flutter wanders overhead, flowers bloom on tap and six
 * illustrated destinations lead into the rest of the world.
 */
export function MeadowScene() {
  const w = useWorld();
  const narrow = useNarrow();
  const flutter = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const shake = useRef<string | null>(null);

  const intro = useMemo(() => `Yay! You’re here, ${w.to}! I’ve been waiting for you!`, [w.to]);

  useEffect(() => {
    const scope = area.current;
    if (!scope || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-dest]', { scale: 0, opacity: 0, y: 40, duration: 0.8, ease: 'back.out(2)', stagger: 0.12, delay: 0.5 });
      gsap.from('[data-welcome]', { opacity: 0, y: -20, duration: 0.9, ease: 'power2.out', delay: 0.15 });
      gsap.from('[data-bun]', { y: 160, opacity: 0, duration: 0.9, ease: 'back.out(1.6)', delay: 0.3 });
      const f = flutter.current;
      if (f) {
        const w0 = window.innerWidth;
        const h0 = window.innerHeight;
        gsap.set(f, { x: -120, y: h0 * 0.3 });
        const wander = () => {
          gsap.to(f, {
            x: gsap.utils.random(w0 * 0.05, w0 * 0.88),
            y: gsap.utils.random(h0 * 0.18, h0 * 0.7),
            rotation: gsap.utils.random(-14, 14),
            duration: gsap.utils.random(3.2, 5.2),
            ease: 'sine.inOut',
            onComplete: wander
          });
        };
        wander();
      }
    }, scope);
    return () => ctx.revert();
  }, []);

  const origin = (e: React.MouseEvent | React.PointerEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  const enter = (d: Dest, e: React.MouseEvent) => {
    if (w.busy) return;
    const o = origin(e);
    if (d.id === 'secret' && !w.secretUnlocked) {
      sfx.chime();
      const el = e.currentTarget as HTMLElement;
      el.classList.remove(styles.shake);
      void el.offsetWidth;
      el.classList.add(styles.shake);
      sparkleBurst(o.x, o.y, 6, 50);
      w.toast(`The star is asleep ✦ find all ${LITTLE_TOTAL} little things first (${w.found.size}/${LITTLE_TOTAL})`);
      return;
    }
    sfx.bloom();
    burstHearts(o.x, o.y, 7);
    sparkleBurst(o.x, o.y, 10, 70);
    w.go(d.scene, d.kind, o);
  };

  const visitedScene = (s: SceneId) => w.visited.has(s);

  return (
    <>
      <Stage image={meadow} depth={18} alt="A flowery pastel meadow with cherry blossom trees and tiny cottages">
        <div ref={area} style={{ position: 'absolute', inset: 0 }}>
          <div className={styles.welcome} data-welcome>
            <div className={styles.hello}>
              Welcome, <b>{w.to}</b> ♡
            </div>
            <div className={styles.choose}>Where would you like to wander first?</div>
          </div>

          {DESTS.map((d) => {
            const [x, y] = narrow ? d.tall : d.wide;
            const locked = d.id === 'secret' && !w.secretUnlocked;
            const cls = [styles.dest, locked ? styles.locked : '', visitedScene(d.scene) ? styles.visited : ''].join(' ');
            const delay = `${(DESTS.indexOf(d) * 0.55).toFixed(2)}s`;
            return (
              <button
                key={d.id}
                type="button"
                data-dest
                className={cls}
                style={{ ['--x' as string]: `${x}%`, ['--y' as string]: `${y}%`, ['--tint' as string]: d.tint, ['--edge' as string]: d.edge, ['--delay' as string]: delay } as CSSProperties}
                onClick={(e) => enter(d, e)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && sfx.chime()}
                aria-label={`${d.label}, ${d.sub}${locked ? ' (locked)' : ''}`}
              >
                <span className={styles.orb}>
                  <span className={styles.halo} />
                  {locked ? <LockedStar /> : <DestinationArt id={d.id} />}
                </span>
                <span className={styles.label}>
                  {d.label}
                  <span className={styles.sub}>{locked ? `${w.found.size}/${LITTLE_TOTAL} found` : d.sub}</span>
                </span>
              </button>
            );
          })}

          {MEADOW_FLOWERS.map((f, i) => (
            <BloomFlower
              key={i}
              color={f.c}
              size={narrow ? 44 : 58}
              style={{ left: `${f.x}%`, top: `${f.y}%`, zIndex: 3 }}
              label="A little flower with a message"
              onBloom={() => w.toast(f.msg)}
            />
          ))}

          <div className={styles.bun} data-bun style={{ ['--bx' as string]: narrow ? '38%' : '84%', ['--by' as string]: narrow ? '2%' : '3%' } as CSSProperties}>
            <Character
              name="bunbun"
              pose="wave"
              bubble={narrow ? 'center' : 'right'}
              size={narrow ? 120 : 160}
              speech={intro}
              lines={[
                `Pick anywhere, ${w.to}! I’ll wait right here.`,
                'Psst… some little things are hiding. Collect them all!',
                'Did you see the blossoms? They’re blooming just for you.'
              ]}
            />
          </div>

          <div ref={flutter} className={styles.flutter} style={{ width: narrow ? 56 : 76 }}>
            <Character
              name="flutter"
              size={narrow ? 56 : 76}
              lines={['Follow me! ✦', 'Tiny treasures hide in the Little Things…', 'Tap the flowers, they bloom!']}
              onTap={() => w.toast('Flutter sprinkled some stardust ✦')}
            />
          </div>
        </div>
      </Stage>
      <Ambient kind="petals" count={12} seed={11} />
      <Ambient kind="hearts" count={8} seed={12} />
      <Ambient kind="butterflies" count={3} seed={13} />
      <Hud title="The Welcome Meadow" hideBack showProgress />
    </>
  );
}

function LockedStar() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M60 8l14 32 34 4 -26 24 8 34 -30 -18 -30 18 8 -34 -26 -24 34 -4z" fill="#FFE29A" stroke="#E0A93C" strokeWidth="3.500" strokeLinejoin="round" opacity=".7" />
      <rect x="44" y="56" width="32" height="28" rx="6" fill="#F7A8C2" stroke="#D9799A" strokeWidth="3" />
      <path d="M50 56v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#D9799A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="60" cy="70" r="4" fill="#fff" />
    </svg>
  );
}
