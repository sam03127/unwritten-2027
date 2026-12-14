import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useWorld } from '../../experience/world.js';
import { Stage } from '../../experience/stage.js';
import { Ambient } from '../../experience/ambient.js';
import { Hud } from '../../experience/hud.js';
import { Character } from '../../characters/index.js';
import { StarArt } from '../little/little-art.js';
import { confettiBurst, sparkleBurst } from '../../lib/effects.js';
import { prefersReducedMotion } from '../../lib/motion.js';
import { sfx } from '../../lib/sfx.js';
import dreamland from '../../assets/dreamland.png';

/**
 * BONUS — The Secret Star ending.
 * Unlocked by discovering every little thing. A hand-written bonus message from the sender.
 */
export function SecretScene() {
  const w = useWorld();
  const [shown, setShown] = useState(false);
  const star = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !star.current) return;
    const t = gsap.to(star.current, { y: -16, rotation: 8, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    return () => {
      t.kill();
    };
  }, []);

  useEffect(() => {
    if (!shown || !card.current || prefersReducedMotion()) return;
    gsap.from(card.current, { y: 80, scale: 0.8, opacity: 0, duration: 1, ease: 'back.out(1.6)' });
  }, [shown]);

  const wake = (e: React.MouseEvent) => {
    if (shown) return;
    setShown(true);
    sfx.fanfare();
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    sparkleBurst(r.left + r.width / 2, r.top + r.height / 2, 40, 220);
    confettiBurst(r.left + r.width / 2, r.top + r.height / 2, 70);
  };

  return (
    <>
      <Stage image={dreamland} depth={22} alt="A starry pastel sky">
        <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', padding: 16 }}>
          {!shown ? (
            <div style={{ textAlign: 'center', zIndex: 5 }}>
              <button
                ref={star}
                type="button"
                onClick={wake}
                aria-label="Wake the Secret Star"
                style={{ background: 'none', border: 0, cursor: 'pointer', filter: 'drop-shadow(0 0 28px rgba(255,226,150,.95))', touchAction: 'manipulation' }}
              >
                <StarArt size={Math.min(190, window.innerWidth * 0.5)} />
              </button>
              <div style={{ marginTop: 10, fontFamily: 'var(--font-hand)', fontSize: 'clamp(26px,5vw,36px)', color: '#fffaf1', textShadow: '0 2px 0 rgba(140,90,160,.7), 0 0 20px rgba(140,90,160,.7)' }}>
                Tap the star, {w.to}…
              </div>
            </div>
          ) : (
            <div
              ref={card}
              style={{
                zIndex: 6,
                width: 'min(92vw, 480px)',
                padding: '30px 26px 26px',
                borderRadius: 28,
                background: 'radial-gradient(circle at 30% 0%, #fffdf8, #fff2f6 70%)',
                border: '3px solid #fff',
                boxShadow: '0 0 0 4px var(--gold), 0 30px 60px rgba(100,50,100,.5)',
                textAlign: 'center',
                color: 'var(--ink)'
              }}
            >
              <div style={{ fontWeight: 900, letterSpacing: '.16em', fontSize: 12, textTransform: 'uppercase', color: '#b3566f' }}>✦ Secret ending unlocked ✦</div>
              <div style={{ fontFamily: 'var(--font-hand)', fontSize: 'clamp(28px,5vw,38px)', lineHeight: 1.12, margin: '14px 0', color: '#6b3a58' }}>
                “You found every little thing. That’s exactly why I made this for you, {w.to}. You notice the small, beautiful stuff, and you make life softer for everyone around you.”
              </div>
              <div style={{ fontFamily: 'var(--font-hand)', fontSize: 32, color: '#b3566f' }}>— {w.from} ♡</div>
              <button
                type="button"
                onClick={() => w.go('finale', 'sparkle')}
                disabled={w.busy}
                style={{ marginTop: 16, minHeight: 48, padding: '0 26px', borderRadius: 999, border: '3px solid #fffaf1', background: 'linear-gradient(180deg,#f593b3,#e9729a)', color: '#fff', fontWeight: 900, letterSpacing: '.06em', cursor: 'pointer', boxShadow: '0 6px 0 #c95780' }}
              >
                GO TO 2027 ♡
              </button>
            </div>
          )}
        </div>
        <div style={{ position: 'absolute', left: '4%', bottom: '2%', zIndex: 5 }}>
          <Character name="cloudy" size={Math.min(190, window.innerWidth * 0.42)} lines={['The Secret Star only wakes for curious hearts.', 'You did it!']} />
        </div>
      </Stage>
      <Ambient kind="sparkles" count={30} seed={71} />
      <Ambient kind="balloons" count={4} seed={72} />
      <Hud title="The Secret Star" />
    </>
  );
}
