import type { EnvelopeStyle } from '../../lib/types.js';

/** Colourways for envelopes: front paper, deeper back / flap, and the wax seal. */
export const ENVELOPES: Record<EnvelopeStyle, { paper: string; dark: string; flap: string; seal: string; line: string }> = {
  rose: { paper: '#FFD3E0', dark: '#F4A9C0', flap: '#FFC1D4', seal: '#E5527D', line: '#D9799A' },
  lilac: { paper: '#E8D8FA', dark: '#C9AEEE', flap: '#DCC9F3', seal: '#8E6CD0', line: '#A98BD6' },
  mint: { paper: '#D6F0E1', dark: '#9FD3B7', flap: '#C4E8D4', seal: '#4FA77A', line: '#6FAF8F' },
  peach: { paper: '#FFE0D2', dark: '#F7B79D', flap: '#FFCDBD', seal: '#E5784F', line: '#D98E6F' }
};

/**
 * A closed envelope, used for the floating envelopes in the cottage.
 * @param props.style - envelope colourway
 */
export function ClosedEnvelope({ style }: { style: EnvelopeStyle }) {
  const c = ENVELOPES[style];
  return (
    <svg viewBox="0 0 145 100" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
      <rect x="3" y="3" width="139" height="94" rx="9" fill={c.paper} stroke={c.line} strokeWidth="3" />
      <path d="M3 95L56 52M142 95L89 52" stroke={c.line} strokeWidth="2.500" strokeLinecap="round" opacity=".8" />
      <path d="M4 8L72.500 62 141 8" fill={c.flap} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
      <g transform="translate(72.500 56)">
        <circle r="13" fill={c.seal} stroke="rgba(0,0,0,.12)" strokeWidth="1.500" />
        <path d="M0 6c-7-5-10-8-10-12a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 12z" fill="#fff" opacity=".92" />
      </g>
    </svg>
  );
}

/**
 * The envelope front pocket (bottom triangles) used while the envelope is opening.
 * @param props.style - envelope colourway
 */
export function EnvelopePocket({ style }: { style: EnvelopeStyle }) {
  const c = ENVELOPES[style];
  return (
    <svg viewBox="0 0 145 100" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block' }}>
      <path d="M3 12 L72.500 62 142 12 V88a9 9 0 0 1 -9 9H12a9 9 0 0 1 -9 -9z" fill={c.paper} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
      <path d="M3 95L56 52M142 95L89 52" stroke={c.line} strokeWidth="2.500" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

/**
 * Flap of the envelope (the part that folds open).
 * @param props.style - envelope colourway
 * @param props.inside - draw the inside (lighter) face
 */
export function EnvelopeFlap({ style, inside }: { style: EnvelopeStyle; inside?: boolean }) {
  const c = ENVELOPES[style];
  return (
    <svg viewBox="0 0 145 56" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
      <path d="M3 6 H142 L72.500 56z" fill={inside ? c.dark : c.flap} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
      {inside && <path d="M12 8 L72.500 48 133 8" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2" />}
    </svg>
  );
}
