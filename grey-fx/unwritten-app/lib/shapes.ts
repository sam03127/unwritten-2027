/** Shared SVG path data + string builders used by imperative particle effects. */
export const HEART_D =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';
export const SPARKLE_D = 'M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z';
export const PETAL_D = 'M12 1C19 6 19 17 12 23 5 17 5 6 12 1z';

/** Palette tokens as raw values for places where CSS variables are not available. */
export const PALETTE = {
  blush: '#F6BFD2',
  roseMilk: '#F9DCE6',
  vanilla: '#FFF1D9',
  lilac: '#DCC9F3',
  peach: '#FFCDBD',
  mint: '#CDE8D6',
  gold: '#E9C77D',
  rose: '#E57F9C',
  stroke: '#C98F9E'
} as const;

/**
 * Heart as an inline SVG string.
 * @param size - pixel size
 * @param fill - fill colour
 */
export function heartSvg(size: number, fill: string): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_D}" fill="${fill}" stroke="rgba(255,255,255,.75)" stroke-width="1"/></svg>`;
}

/**
 * Flower petal as an inline SVG string.
 * @param size - pixel size
 * @param fill - fill colour
 */
export function petalSvg(size: number, fill: string): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${PETAL_D}" fill="${fill}"/><path d="M12 4C12.6 9 12.6 15 12 20" stroke="rgba(255,255,255,.55)" stroke-width="1" fill="none" stroke-linecap="round"/></svg>`;
}

/**
 * Four point sparkle as an inline SVG string.
 * @param size - pixel size
 * @param fill - fill colour
 */
export function sparkleSvg(size: number, fill: string): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${SPARKLE_D}" fill="${fill}"/></svg>`;
}

/**
 * Tiny confetti ribbon.
 * @param size - pixel size
 * @param fill - fill colour
 */
export function confettiSvg(size: number, fill: string): string {
  return `<svg width="${size}" height="${size * 0.5}" viewBox="0 0 20 10" aria-hidden="true"><rect width="20" height="10" rx="3" fill="${fill}"/></svg>`;
}

/**
 * Balloon with string as an inline SVG string.
 * @param size - pixel width
 * @param fill - fill colour
 */
export function balloonSvg(size: number, fill: string): string {
  return `<svg width="${size}" height="${size * 1.75}" viewBox="0 0 40 70" aria-hidden="true"><path d="M20 62c-3 -8 3 -12 0 -20" stroke="#C98F9E" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="20" cy="20" rx="16" ry="19" fill="${fill}" stroke="rgba(201,143,158,.55)" stroke-width="1.4"/><path d="M17 40l3 4 3-4z" fill="${fill}"/><ellipse cx="13.500" cy="13" rx="3.600" ry="6" fill="rgba(255,255,255,.55)" transform="rotate(25 13.500 13)"/></svg>`;
}

/**
 * Butterfly (top view) with flap-able wing groups (`.wl` / `.wr`).
 * @param size - pixel width
 * @param c1 - main wing colour
 * @param c2 - accent wing colour
 */
export function butterflySvg(size: number, c1: string, c2: string): string {
  return `<svg width="${size}" height="${size * 0.85}" viewBox="0 0 60 50" aria-hidden="true">
  <g class="wl"><path d="M30 24C20 1 3 5 6 21c2 10 17 11 24 3z" fill="${c1}" stroke="rgba(201,143,158,.6)" stroke-width="1"/><path d="M30 26C21 29 10 35 14 44c6 6 14-6 16-18z" fill="${c2}" stroke="rgba(201,143,158,.6)" stroke-width="1"/></g>
  <g class="wr"><path d="M30 24C40 1 57 5 54 21c-2 10-17 11-24 3z" fill="${c1}" stroke="rgba(201,143,158,.6)" stroke-width="1"/><path d="M30 26C39 29 50 35 46 44c-6 6-14-6-16-18z" fill="${c2}" stroke="rgba(201,143,158,.6)" stroke-width="1"/></g>
  <ellipse cx="30" cy="27" rx="2.400" ry="10" fill="#8B5E6B"/><path d="M29 18C27 12 24 9 22 8M31 18c2-6 5-9 7-10" stroke="#8B5E6B" stroke-width="1" fill="none" stroke-linecap="round"/></svg>`;
}
