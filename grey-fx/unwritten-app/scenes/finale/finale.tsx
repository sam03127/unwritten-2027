import { useEffect, useRef, type CSSProperties } from 'react';
import gsap from 'gsap';
import styles from './finale.module.css';
import { useWorld } from '../../experience/world.js';
import { Stage } from '../../experience/stage.js';
import { Ambient } from '../../experience/ambient.js';
import { Hud } from '../../experience/hud.js';
import { Character } from '../../characters/index.js';
import { Fireworks } from '../../lib/fireworks.js';
import { burstHearts, confettiBurst, rainPetals, sparkleBurst } from '../../lib/effects.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { sfx } from '../../lib/sfx.js';
import { useNarrow } from '../../lib/use-narrow.js';
import castle from '../../assets/castle.png';

/**
 * SCENE 07 — The New Beginning.
 * A sunrise castle, pink + champagne-gold fireworks (including heart-shaped bursts), confetti and
 * every character celebrating. "HELLO, 2027!" appears with the sender's closing message.
 */
export function FinaleScene() {
  const w = useWorld();
  const narrow = useNarrow();
  const canvas = useRef<HTMLCanvasElement>(null);
  const fw = useRef<Fireworks | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const closing = w.closing;

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const f = new Fireworks(c, () => sfx.boom());
    fw.current = f;
    f.start();
    const onResize = () => f.resize();
    window.addEventListener('resize', onResize);
    const reduce = prefersReducedMotion();
    const timers: number[] = [];
    const shapes: Array<'burst' | 'ring' | 'heart'> = ['burst', 'heart', 'ring', 'burst', 'heart'];
    const volley = (n: number) => {
      for (let i = 0; i < n; i++) {
        timers.push(
          window.setTimeout(() => {
            const W = c.clientWidth;
            const H = c.clientHeight;
            f.launch(W * (0.12 + Math.random() * 0.76), H * (0.14 + Math.random() * 0.3), shapes[Math.floor(Math.random() * shapes.length)]);
          }, i * 480 + Math.random() * 220)
        );
      }
    };
    timers.push(
      window.setTimeout(() => {
        sfx.fanfare();
        confettiBurst(window.innerWidth / 2, window.innerHeight * 0.4, 90);
        rainPetals(40, 2);
      }, 700)
    );
    timers.push(window.setTimeout(() => volley(reduce ? 3 : 8), 900));
    const loop = window.setInterval(() => volley(reduce ? 1 : 3), reduce ? 6000 : 4200);
    return () => {
      window.removeEventListener('resize', onResize);
      window.clearInterval(loop);
      timers.forEach((t) => window.clearTimeout(t));
      f.stop();
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      tl.from('[data-hello]', { scale: 0.2, opacity: 0, rotation: -6, duration: 1.2, ease: 'elastic.out(1,0.5)' });
      tl.from('[data-still]', { y: 24, opacity: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5');
      tl.from('[data-card]', { y: 120, opacity: 0, duration: 1, ease: 'back.out(1.4)' }, '-=0.4');
      tl.from('[data-crew]', { y: 220, opacity: 0, duration: 0.9, ease: 'back.out(1.7)', stagger: 0.12 }, '-=0.8');
    }, root);
    return () => ctx.revert();
  }, []);

  const tap = (e: React.PointerEvent) => {
    const r = canvas.current?.getBoundingClientRect();
    if (!r || !fw.current) return;
    fw.current.explode(e.clientX - r.left, e.clientY - r.top, Math.random() > 0.5 ? 'heart' : 'burst');
    sparkleBurst(e.clientX, e.clientY, 8, 60);
  };

  const share = async () => {
    const url = window.location.href;
    const data = { title: 'THE UNWRITTEN 2027', text: 'A little surprise created just for you ♡', url };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(url);
        w.toast('Link copied ♡');
      }
    } catch {
      /* user cancelled */
    }
  };

  const celebrate = () => {
    sfx.fanfare();
    confettiBurst(window.innerWidth / 2, window.innerHeight * 0.5, 80);
    burstHearts(window.innerWidth / 2, window.innerHeight * 0.5, 14);
    for (let i = 0; i < 4; i++) {
      window.setTimeout(() => fw.current?.launch(window.innerWidth * (0.2 + i * 0.2), window.innerHeight * 0.25, i % 2 ? 'heart' : 'burst'), i * 250);
    }
  };

  const size = narrow ? 70 : 118;
  const crew: Array<{ n: 'bunbun' | 'teddy' | 'poppy' | 'pip'; left: string; pose: 'cheer' | 'idle' }> = narrow
    ? [
        { n: 'bunbun', left: '-1%', pose: 'cheer' },
        { n: 'teddy', left: '23%', pose: 'cheer' },
        { n: 'pip', left: '53%', pose: 'idle' },
        { n: 'poppy', left: '77%', pose: 'cheer' }
      ]
    : [
        { n: 'bunbun', left: '3%', pose: 'cheer' },
        { n: 'teddy', left: '17%', pose: 'cheer' },
        { n: 'pip', left: '72%', pose: 'idle' },
        { n: 'poppy', left: '85%', pose: 'cheer' }
      ];

  return (
    <>
      <Stage image={castle} depth={14} alt="A pastel castle at sunrise surrounded by cherry blossoms">
        <div ref={root} style={{ position: 'absolute', inset: 0 }}>
          <div className={styles.sun} />
          <canvas ref={canvas} className={styles.canvas} onPointerDown={tap} aria-hidden="true" />

          <div className={styles.hero}>
            <div className={styles.hello} data-hello>
              HELLO, 2027!
            </div>
            <div className={styles.still} data-still>
              Your story is still being written.
            </div>
          </div>

          {crew.map((c) => (
            <div key={c.n} data-crew className={styles.crew} style={{ left: c.left, bottom: narrow ? '34%' : '1%' } as CSSProperties}>
              <Character name={c.n} pose={c.pose} size={size} lines={['Happy New Year! ♡', 'Hooray!', `We’re so proud of you, ${w.to}!`]} />
            </div>
          ))}

          <div className={styles.card} data-card>
            <div className={styles.msg}>
              {closing.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className={styles.sign}>— {w.from} ♡</div>
            <div className={styles.actions}>
              <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={celebrate}>
                ✦ More magic
              </button>
              <button type="button" className={styles.btn} onClick={w.restart} disabled={w.busy}>
                ↺ Replay
              </button>
              <button type="button" className={styles.btn} onClick={() => w.go('meadow', 'clouds')} disabled={w.busy}>
                World map
              </button>
              <button type="button" className={styles.btn} onClick={share}>
                Share ♡
              </button>
            </div>
          </div>
        </div>
      </Stage>
      <Ambient kind="hearts" count={10} seed={61} />
      <Ambient kind="petals" count={10} seed={62} />
      <Hud title="A New Beginning" />
    </>
  );
}
