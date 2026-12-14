import { useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { burstHearts, burstPetals, sparkleBurst } from '../lib/effects.js';
import { prefersReducedMotion } from '../lib/motion.js';
import { sfx } from '../lib/sfx.js';

/** Props for {@link BloomFlower}. */
export interface BloomFlowerProps {
  /** Petal colour. */
  color?: string;
  /** Pixel size. */
  size?: number;
  /** Called after the flower finishes blooming. */
  onBloom?: () => void;
  /** Positioning style. */
  style?: CSSProperties;
  /** Accessible label. */
  label?: string;
  /** Start already bloomed (discovered). */
  bloomed?: boolean;
}

const PETAL_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * A little flower that starts as a closed bud, and blooms petal by petal (GSAP) when tapped,
 * releasing hearts and petals. Used for hidden messages in Meadow, Garden and Little Things.
 * @param props - see {@link BloomFlowerProps}
 */
export function BloomFlower({ color = '#F59FB8', size = 64, onBloom, style, label = 'A little flower', bloomed = false }: BloomFlowerProps) {
  const [done, setDone] = useState(bloomed);
  const root = useRef<SVGSVGElement>(null);
  const petals = useRef<SVGGElement>(null);
  const center = useRef<SVGCircleElement>(null);
  const stem = useRef<SVGGElement>(null);
  const bud = useRef<SVGGElement>(null);

  const bloom = () => {
    if (done) {
      sfx.chime();
      return;
    }
    setDone(true);
    sfx.bloom();
    const r = root.current?.getBoundingClientRect();
    const x = r ? r.left + r.width / 2 : 0;
    const y = r ? r.top + r.height * 0.4 : 0;
    if (prefersReducedMotion()) {
      gsap.set(petals.current, { scale: 1, opacity: 1 });
      gsap.set(bud.current, { opacity: 0 });
    } else {
      const tl = gsap.timeline();
      tl.to(stem.current, { rotation: -6, transformOrigin: '50% 100%', duration: 0.15, yoyo: true, repeat: 1 }, 0);
      tl.to(bud.current, { scale: 1.25, transformOrigin: '50% 60%', duration: 0.22, ease: 'power2.out' }, 0);
      tl.to(bud.current, { opacity: 0, duration: 0.12 }, 0.2);
      tl.fromTo(
        petals.current?.children ?? [],
        { scale: 0, opacity: 0, transformOrigin: '50% 100%' },
        { scale: 1, opacity: 1, duration: 0.7, stagger: 0.05, ease: 'elastic.out(1.1,0.55)' },
        0.15
      );
      tl.fromTo(center.current, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, 0.35);
    }
    burstPetals(x, y, 10);
    burstHearts(x, y, 4);
    sparkleBurst(x, y, 8, size * 0.9);
    window.setTimeout(() => onBloom?.(), 380);
  };

  return (
    <button
      type="button"
      onClick={bloom}
      aria-label={label}
      style={{
        position: 'absolute',
        width: size,
        height: size * 1.55,
        background: 'none',
        border: 0,
        padding: 0,
        cursor: 'pointer',
        touchAction: 'manipulation',
        WebkitTapHighlightColor: 'transparent',
        ...style
      }}
    >
      <svg ref={root} viewBox="0 0 100 155" width="100%" height="100%" style={{ overflow: 'visible', display: 'block' }}>
        <g ref={stem}>
          <path d="M50 150C48 120 52 100 50 66" stroke="#7FBF97" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M50 124c-18 -2 -28 -14 -28 -24 16 0 26 8 28 24z" fill="#9AD2AE" stroke="#6FAF8F" strokeWidth="2" />
          <path d="M50 110c16 -2 26 -12 26 -22 -14 0 -24 8 -26 22z" fill="#9AD2AE" stroke="#6FAF8F" strokeWidth="2" />
          <g ref={bud} style={{ opacity: done ? 0 : 1 }}>
            <ellipse cx="50" cy="56" rx="15" ry="22" fill={color} stroke="#fff" strokeWidth="2" strokeOpacity=".7" />
            <path d="M50 36c-10 8 -10 30 0 40 10 -10 10 -32 0 -40z" fill="#fff" opacity=".25" />
            <path d="M38 70c4 8 20 8 24 0" fill="#8FCDAB" stroke="#6FAF8F" strokeWidth="2" />
          </g>
          <g ref={petals} style={{ opacity: done ? 1 : 0 }} transform="translate(50 56)">
            {PETAL_ANGLES.map((a, i) => (
              <g key={a} transform={`rotate(${a})`}>
                <ellipse cx="0" cy="-24" rx="12" ry="22" fill={i % 2 ? '#fff' : color} stroke="rgba(201,143,158,.55)" strokeWidth="1.5" opacity={i % 2 ? 0.82 : 1} />
              </g>
            ))}
          </g>
          <circle ref={center} cx="50" cy="56" r="11" fill="#FFD66B" stroke="#E0A93C" strokeWidth="2" style={{ opacity: done ? 1 : 0 }} />
        </g>
      </svg>
    </button>
  );
}
