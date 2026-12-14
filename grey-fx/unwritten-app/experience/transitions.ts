import gsap from 'gsap';
import { butterflySvg, heartSvg, PALETTE, petalSvg } from '../lib/shapes.js';
import { pick, rand } from '../lib/motion.js';
import { sparkleBurst } from '../lib/effects.js';
import type { Point } from '../lib/types.js';

/** Cinematic transitions between scenes. */
export type TransitionKind = 'petals' | 'heart' | 'clouds' | 'butterflies' | 'sparkle' | 'page' | 'fade';

const FILL = 'position:absolute;left:0;top:0;width:100%;height:100%;';
const FLOATER = 'position:absolute;left:0;top:0;line-height:0;will-change:transform,opacity;';

/**
 * Plays a full-screen transition. `swap` is called while the screen is fully covered.
 * Everything it creates is removed again when it finishes.
 * @param kind - which transition to play
 * @param root - the overlay element that hosts the effect
 * @param origin - where the transition starts (e.g. the tapped object)
 * @param swap - swaps the scene under the cover
 */
export function playTransition(kind: TransitionKind, root: HTMLElement, origin: Point, swap: () => void): Promise<void> {
  return new Promise<void>((resolve) => {
    const made: HTMLElement[] = [];
    const add = (css: string, html = ''): HTMLDivElement => {
      const d = document.createElement('div');
      d.style.cssText = css;
      d.innerHTML = html;
      root.appendChild(d);
      made.push(d);
      return d;
    };
    const tl = gsap.timeline({
      onComplete: () => {
        made.forEach((n) => n.remove());
        root.style.perspective = '';
        resolve();
      }
    });
    const w = window.innerWidth;
    const h = window.innerHeight;
    const small = w < 600;

    if (kind === 'petals') {
      const wash = add(`${FILL}background:linear-gradient(100deg,#F9DCE6 0%,#F6BFD2 55%,#FFCDBD 100%);will-change:transform;`);
      gsap.set(wash, { xPercent: -118, skewX: -10 });
      tl.to(wash, { xPercent: 0, duration: 0.75, ease: 'power3.in' }, 0);
      const colors = [PALETTE.blush, PALETTE.roseMilk, '#FFFFFF', PALETTE.peach, '#F9A8C4'];
      for (let i = 0; i < (small ? 24 : 42); i++) {
        const p = add(FLOATER, petalSvg(rand(18, 40), pick(colors)));
        const t0 = rand(0, 0.45);
        const dur = rand(0.9, 1.4);
        const y0 = rand(-20, h);
        gsap.set(p, { x: -70, y: y0, rotation: rand(0, 360) });
        tl.to(p, { x: w + 90, duration: dur, ease: 'power1.in' }, t0);
        tl.to(p, { y: y0 + rand(-160, 160), rotation: `+=${rand(240, 520)}`, duration: dur, ease: 'sine.inOut' }, t0);
      }
      tl.call(swap, [], 0.8);
      tl.to(wash, { xPercent: 122, duration: 0.85, ease: 'power3.out' }, 0.9);
    } else if (kind === 'heart') {
      const wash = add(`${FILL}background:#F7A8C2;opacity:0;`);
      const heart = add(FLOATER, heartSvg(100, '#F7A8C2'));
      const S = (Math.hypot(w, h) * 1.5) / 83;
      gsap.set(heart, { x: origin.x, y: origin.y, xPercent: -50, yPercent: -50, scale: 0 });
      tl.to(heart, { scale: S, duration: 1, ease: 'power3.in' }, 0);
      tl.to(wash, { opacity: 1, duration: 0.25 }, 0.78);
      tl.call(swap, [], 1.02);
      tl.to(heart, { scale: S * 1.3, duration: 0.8, ease: 'power2.out' }, 1.05);
      tl.to([heart, wash], { opacity: 0, duration: 0.8, ease: 'power1.out' }, 1.05);
      tl.call(() => sparkleBurst(w / 2, h / 2, 16, Math.min(w, h) * 0.45), [], 1.1);
    } else if (kind === 'clouds') {
      const wrap = add(`${FILL}will-change:transform;`);
      wrap.innerHTML = `<div style="${FILL}background:linear-gradient(180deg,#FFF8FB,#F1E4FB 55%,#FBDDE8)"></div>`;
      const n = small ? 8 : 14;
      for (const top of [true, false]) {
        for (let i = 0; i < n; i++) {
          const r = rand(50, 100) * (small ? 0.65 : 1);
          const puff = document.createElement('div');
          puff.style.cssText = `position:absolute;left:${(i / (n - 1)) * 100}%;${top ? 'top' : 'bottom'}:${-r * 0.6}px;width:${r * 2}px;height:${r * 2}px;margin-left:${-r}px;border-radius:50%;background:${top ? '#FFF8FB' : '#FBDDE8'};box-shadow:0 0 36px rgba(246,191,210,.55);`;
          wrap.appendChild(puff);
        }
      }
      gsap.set(wrap, { yPercent: 108 });
      tl.to(wrap, { yPercent: 0, duration: 1, ease: 'power2.inOut' }, 0);
      tl.call(swap, [], 1.02);
      tl.to(wrap, { yPercent: -112, duration: 1, ease: 'power2.in' }, 1.12);
    } else if (kind === 'butterflies') {
      const wash = add(`${FILL}background:radial-gradient(circle at 50% 50%,#FFF1F6,#F6BFD2 60%,#DCC9F3);opacity:0;`);
      tl.to(wash, { opacity: 1, duration: 0.85, ease: 'sine.in' }, 0.1);
      tl.call(swap, [], 0.98);
      tl.to(wash, { opacity: 0, duration: 0.85, ease: 'sine.out' }, 1.1);
      const wings = [PALETTE.blush, PALETTE.lilac, PALETTE.peach, '#FFFFFF', '#F9A8C4'];
      for (let i = 0; i < (small ? 9 : 15); i++) {
        const b = add(FLOATER, butterflySvg(rand(46, 92), pick(wings), pick(wings)));
        b.classList.add('gfx-bfly');
        const y0 = rand(h * 0.4, h * 1.05);
        const t0 = rand(0, 0.6);
        gsap.set(b, { x: -100, y: y0, rotation: 62 });
        tl.to(b, { x: w + 120, duration: rand(1.5, 2.1), ease: 'sine.inOut' }, t0);
        tl.to(
          b,
          { keyframes: { y: [y0, y0 - rand(120, 240), y0 - rand(20, 140), rand(-60, h * 0.35)], easeEach: 'sine.inOut' }, duration: 2 },
          t0
        );
      }
    } else if (kind === 'sparkle') {
      const wash = add(`${FILL}background:radial-gradient(circle at ${origin.x}px ${origin.y}px,#FFFDF4,#FFE9B8 45%,#F9DCE6);opacity:0;`);
      tl.to(wash, { opacity: 1, duration: 0.7, ease: 'sine.in' }, 0);
      tl.call(swap, [], 0.76);
      tl.to(wash, { opacity: 0, duration: 0.9, ease: 'sine.out' }, 0.86);
      for (let i = 0; i < 9; i++) {
        tl.call(() => sparkleBurst(rand(w * 0.08, w * 0.92), rand(h * 0.1, h * 0.9), 8, 120), [], i * 0.15);
      }
    } else if (kind === 'page') {
      root.style.perspective = '1800px';
      const paper = add(
        `${FILL}background:linear-gradient(90deg,#EBD9BB 0,#FFFAF1 7%,#FFFAF1 93%,#F3E3C6 100%);transform-origin:0 50%;backface-visibility:hidden;will-change:transform;box-shadow:inset 0 0 120px rgba(201,143,158,.25);opacity:0;`
      );
      tl.to(paper, { opacity: 1, duration: 0.3 }, 0);
      tl.call(swap, [], 0.34);
      tl.to(paper, { rotationY: -118, duration: 1.05, ease: 'power2.in' }, 0.4);
    } else {
      const wash = add(`${FILL}background:#FFF1D9;opacity:0;`);
      tl.to(wash, { opacity: 1, duration: 0.35 }, 0);
      tl.call(swap, [], 0.36);
      tl.to(wash, { opacity: 0, duration: 0.45 }, 0.45);
    }
  });
}
