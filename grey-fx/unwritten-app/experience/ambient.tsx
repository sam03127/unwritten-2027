import { useMemo, type CSSProperties } from 'react';
import styles from './stage.module.css';
import { balloonSvg, butterflySvg, heartSvg, PALETTE, petalSvg, sparkleSvg } from '../lib/shapes.js';
import { pick, seeded } from '../lib/motion.js';

/** Kinds of looping ambient decoration. */
export type AmbientKind = 'hearts' | 'petals' | 'butterflies' | 'sparkles' | 'fireflies' | 'balloons';

/** Props for {@link Ambient}. */
export interface AmbientProps {
  /** What floats by. */
  kind: AmbientKind;
  /** How many particles. */
  count?: number;
  /** Seed so the layout is stable between renders. */
  seed?: number;
}

const HEARTS = [PALETTE.blush, PALETTE.rose, PALETTE.peach, PALETTE.lilac, '#F59FB8'];
const PETALS = [PALETTE.blush, PALETTE.roseMilk, '#FFFFFF', PALETTE.peach];
const GOLDS = [PALETTE.gold, '#FFE9B8', '#FFFFFF', PALETTE.blush];

/**
 * Lightweight, CSS-only looping particles (hearts, petals, butterflies, sparkles, fireflies, balloons).
 * Runs on the compositor, so it stays smooth on average phones. Fully static in reduced-motion mode.
 * @param props - see {@link AmbientProps}
 */
export function Ambient({ kind, count = 14, seed = 1 }: AmbientProps) {
  const items = useMemo(() => {
    const out: Array<{ html: string; cls: string; style: CSSProperties }> = [];
    const small = typeof window !== 'undefined' && window.innerWidth < 600;
    const n = small ? Math.ceil(count * 0.65) : count;
    for (let i = 0; i < n; i++) {
      const r = (k: number) => seeded(seed * 100 + i * 7 + k);
      const left = `${r(1) * 100}%`;
      const dur = 9 + r(2) * 11;
      const delay = -r(3) * dur;
      const sway = `${(r(4) - 0.5) * 140}px`;
      const base: CSSProperties = { left, animationDuration: `${dur}s`, animationDelay: `${delay}s`, ['--sway' as string]: sway };
      if (kind === 'hearts') {
        out.push({ html: heartSvg(14 + r(5) * 18, pick(HEARTS)), cls: styles.rise, style: { ...base, opacity: 0.9 } });
      } else if (kind === 'petals') {
        out.push({ html: petalSvg(12 + r(5) * 16, PETALS[Math.floor(r(6) * PETALS.length)]), cls: styles.fall, style: { ...base, animationDuration: `${dur + 4}s` } });
      } else if (kind === 'butterflies') {
        const c1 = [PALETTE.blush, PALETTE.lilac, PALETTE.peach, '#FFFFFF'][Math.floor(r(6) * 4)];
        out.push({
          html: butterflySvg(34 + r(5) * 24, c1, PALETTE.roseMilk),
          cls: styles.fly,
          style: { ...base, left: 0, top: `${10 + r(7) * 65}%`, animationDuration: `${22 + r(2) * 18}s` }
        });
      } else if (kind === 'sparkles') {
        out.push({
          html: sparkleSvg(10 + r(5) * 16, GOLDS[Math.floor(r(6) * GOLDS.length)]),
          cls: styles.twinkle,
          style: { ...base, top: `${r(7) * 85}%`, animationDuration: `${2 + r(2) * 3}s`, animationDelay: `${-r(3) * 4}s` }
        });
      } else if (kind === 'fireflies') {
        out.push({
          html: `<span style="display:block;width:${6 + r(5) * 7}px;height:${6 + r(5) * 7}px;border-radius:50%;background:radial-gradient(#FFF8D0,#FFE08A 55%,transparent 72%);box-shadow:0 0 14px 5px rgba(255,224,138,.65)"></span>`,
          cls: styles.drift,
          style: { ...base, top: `${35 + r(7) * 55}%`, animationDuration: `${3 + r(2) * 4}s`, animationDelay: `${-r(3) * 5}s` }
        });
      } else {
        out.push({ html: balloonSvg(26 + r(5) * 14, pick([PALETTE.blush, PALETTE.lilac, PALETTE.peach, PALETTE.mint, '#FFD3E0'])), cls: styles.rise, style: { ...base, animationDuration: `${18 + r(2) * 14}s` } });
      }
    }
    return out;
  }, [kind, count, seed]);

  return (
    <div className={styles.ambient} aria-hidden="true">
      {items.map((it, i) => (
        <div key={i} className={`${styles.p} ${it.cls}`} style={it.style} dangerouslySetInnerHTML={{ __html: it.html }} />
      ))}
    </div>
  );
}
