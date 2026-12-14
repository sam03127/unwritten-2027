import gsap from 'gsap';
import { confettiSvg, heartSvg, PALETTE, petalSvg, sparkleSvg } from './shapes.js';
import { pick, prefersReducedMotion, rand } from './motion.js';

let layer: HTMLElement | null = null;

/**
 * Registers the fixed, pointer-transparent layer where particle effects are drawn.
 * @param el - the layer element (or null on unmount)
 */
export function registerEffectsLayer(el: HTMLElement | null): void {
  layer = el;
}

const SOFT = [PALETTE.blush, PALETTE.rose, PALETTE.peach, PALETTE.lilac, '#F59FB8'];
const PETALS = [PALETTE.blush, PALETTE.roseMilk, '#FBD3DF', PALETTE.peach, '#FFFFFF'];
const GOLD = [PALETTE.gold, '#F5DB9C', '#FFF4D6', PALETTE.blush];

function make(html: string, x: number, y: number): HTMLElement | null {
  if (!layer) return null;
  const el = document.createElement('div');
  el.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;will-change:transform,opacity;line-height:0';
  el.innerHTML = html;
  layer.appendChild(el);
  gsap.set(el, { x, y, xPercent: -50, yPercent: -50 });
  return el;
}

function count(n: number): number {
  return prefersReducedMotion() ? Math.max(2, Math.ceil(n / 4)) : n;
}

/**
 * Hearts that pop and float up from a point.
 * @param x - viewport x
 * @param y - viewport y
 * @param n - how many hearts
 */
export function burstHearts(x: number, y: number, n = 9): void {
  for (let i = 0; i < count(n); i++) {
    const el = make(heartSvg(rand(14, 30), pick(SOFT)), x, y);
    if (!el) return;
    gsap.set(el, { scale: 0, opacity: 1, rotation: rand(-20, 20) });
    gsap
      .timeline({ onComplete: () => el.remove() })
      .to(el, { scale: 1, duration: 0.35, ease: 'back.out(2.5)', delay: i * 0.03 })
      .to(
        el,
        {
          x: x + rand(-90, 90),
          y: y - rand(120, 260),
          rotation: rand(-40, 40),
          opacity: 0,
          duration: rand(1.3, 2.1),
          ease: 'power1.out'
        },
        '<0.1'
      );
  }
}

/**
 * Flower petals that burst outward and then flutter down.
 * @param x - viewport x
 * @param y - viewport y
 * @param n - how many petals
 */
export function burstPetals(x: number, y: number, n = 16): void {
  for (let i = 0; i < count(n); i++) {
    const el = make(petalSvg(rand(12, 24), pick(PETALS)), x, y);
    if (!el) return;
    gsap.set(el, { scale: 0.4, opacity: 1, rotation: rand(0, 360) });
    gsap
      .timeline({ onComplete: () => el.remove() })
      .to(el, {
        x: x + rand(-150, 150),
        y: y - rand(30, 150),
        scale: 1,
        rotation: `+=${rand(60, 200)}`,
        duration: 0.7,
        ease: 'power2.out'
      })
      .to(el, {
        x: `+=${rand(-70, 70)}`,
        y: `+=${rand(160, 320)}`,
        rotation: `+=${rand(120, 360)}`,
        opacity: 0,
        duration: rand(1.5, 2.4),
        ease: 'sine.in'
      });
  }
}

/**
 * Twinkling four point sparkles.
 * @param x - viewport x
 * @param y - viewport y
 * @param n - how many sparkles
 * @param radius - spread radius in px
 */
export function sparkleBurst(x: number, y: number, n = 10, radius = 70): void {
  for (let i = 0; i < count(n); i++) {
    const el = make(sparkleSvg(rand(10, 22), pick(GOLD)), x, y);
    if (!el) return;
    const a = rand(0, Math.PI * 2);
    const r = rand(radius * 0.3, radius);
    gsap.set(el, { scale: 0, opacity: 1, rotation: rand(0, 90) });
    gsap
      .timeline({ onComplete: () => el.remove() })
      .to(el, {
        x: x + Math.cos(a) * r,
        y: y + Math.sin(a) * r,
        scale: rand(0.8, 1.4),
        rotation: '+=90',
        duration: 0.45,
        ease: 'power2.out'
      })
      .to(el, { scale: 0, opacity: 0, rotation: '+=90', duration: 0.5, ease: 'power1.in' });
  }
}

/**
 * Colourful confetti ribbons that arc up and rain down.
 * @param x - viewport x
 * @param y - viewport y
 * @param n - how many pieces
 */
export function confettiBurst(x: number, y: number, n = 50): void {
  const palette = [...SOFT, PALETTE.gold, PALETTE.mint, '#FFFFFF'];
  for (let i = 0; i < count(n); i++) {
    const el = make(confettiSvg(rand(8, 15), pick(palette)), x, y);
    if (!el) return;
    gsap.set(el, { scale: 0.5, opacity: 1, rotation: rand(0, 360) });
    gsap
      .timeline({ onComplete: () => el.remove() })
      .to(el, {
        x: x + rand(-260, 260),
        y: y - rand(120, 360),
        scale: 1,
        rotation: `+=${rand(90, 360)}`,
        duration: rand(0.6, 0.9),
        ease: 'power3.out'
      })
      .to(el, {
        x: `+=${rand(-80, 80)}`,
        y: `+=${rand(380, 700)}`,
        rotation: `+=${rand(180, 540)}`,
        opacity: 0.1,
        duration: rand(1.8, 2.8),
        ease: 'sine.in'
      });
  }
}

/**
 * A gentle shower of petals falling across the whole viewport.
 * @param n - how many petals
 * @param spread - seconds over which petals are released
 */
export function rainPetals(n = 40, spread = 1.6): void {
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (let i = 0; i < count(n); i++) {
    const el = make(petalSvg(rand(14, 30), pick(PETALS)), rand(0, w), -40);
    if (!el) return;
    gsap.set(el, { rotation: rand(0, 360), opacity: 1 });
    gsap.to(el, {
      y: h + 60,
      x: `+=${rand(-160, 160)}`,
      rotation: `+=${rand(180, 540)}`,
      duration: rand(2.2, 3.8),
      delay: rand(0, spread),
      ease: 'sine.in',
      onComplete: () => el.remove()
    });
  }
}
