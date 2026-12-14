import type { DestinationId } from '../../lib/types.js';

/**
 * Each destination has its own little illustration so they read as distinct places,
 * all in the same hand-drawn pastel language (soft outline, warm fills, white highlights).
 * @param props.id - destination
 */
export function DestinationArt({ id }: { id: DestinationId }) {
  const S = '#C98F9E';
  switch (id) {
    case 'memory':
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g transform="rotate(-10 40 70)">
            <rect x="12" y="38" width="50" height="58" rx="4" fill="#fff" stroke={S} strokeWidth="3" />
            <rect x="18" y="44" width="38" height="38" rx="2" fill="#F9C3D3" />
            <circle cx="30" cy="56" r="5" fill="#FFE9B8" />
            <path d="M18 82l12-14 10 8 8-10 8 16z" fill="#CDE8D6" />
          </g>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="82" cy="46" rx="9" ry="15" fill="#F59FB8" stroke={S} strokeWidth="2" transform={`rotate(${a} 82 62)`} />
          ))}
          <circle cx="82" cy="62" r="9" fill="#FFD66B" stroke="#E0A93C" strokeWidth="2" />
          <path d="M82 72v38" stroke="#7FBF97" strokeWidth="5" strokeLinecap="round" />
          <path d="M82 96c-12 0 -20 -6 -20 -14 12 0 18 5 20 14z" fill="#9AD2AE" stroke="#6FAF8F" strokeWidth="2" />
        </svg>
      );
    case 'letter':
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path d="M60 14L16 50v54h88V50z" fill="#FFE3EC" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <path d="M60 4L8 50h104z" fill="#F7A8C2" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <rect x="44" y="62" width="32" height="42" rx="5" fill="#FFF1D9" stroke={S} strokeWidth="3" />
          <path d="M60 92c-8 -6 -12 -9 -12 -14a6 6 0 0 1 12 -3 6 6 0 0 1 12 3c0 5 -4 8 -12 14z" fill="#EF6C94" />
          <path d="M82 24l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#FFD66B" />
        </svg>
      );
    case 'dream':
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path d="M24 78a22 22 0 0 1 8 -42 28 28 0 0 1 52 -6 24 24 0 0 1 14 48z" fill="#fff" stroke="#B8A2D6" strokeWidth="3" strokeLinejoin="round" />
          <path d="M14 70c8 -34 30 -52 56 -52 22 0 36 14 40 34" stroke="#F9A8C4" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".8" />
          <path d="M18 70c8 -30 28 -46 52 -46 20 0 32 12 36 30" stroke="#FFD66B" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".8" />
          <path d="M92 38l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#FFD66B" />
          <ellipse cx="86" cy="84" rx="12" ry="14" fill="#F9A8C4" stroke={S} strokeWidth="2.5" />
          <path d="M86 98c-3 6 3 10 0 16" stroke={S} strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'little':
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path d="M60 58c-26 -2 -44 12 -44 26h88c0 -14 -18 -28 -44 -26z" fill="#F7A8C2" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="42" cy="74" r="5" fill="#fff" />
          <circle cx="66" cy="68" r="6" fill="#fff" />
          <circle cx="84" cy="78" r="4" fill="#fff" />
          <path d="M44 84c0 18 4 26 16 26s16 -8 16 -26z" fill="#FFF1D9" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <rect x="70" y="14" width="34" height="28" rx="4" fill="#DCC9F3" stroke="#A98BD6" strokeWidth="2.500" transform="rotate(10 87 28)" />
          <path d="M87 14v28M70 28h34" stroke="#F5C451" strokeWidth="5" transform="rotate(10 87 28)" />
          <path d="M26 24l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#FFD66B" />
        </svg>
      );
    case 'finale':
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path d="M20 108V58h14V44l6 -8 6 8v14h8V30l8 -10 8 10v28h8V44l6 -8 6 8v14h14v50z" fill="#E8D8FA" stroke="#A98BD6" strokeWidth="3" strokeLinejoin="round" />
          <path d="M60 20V6l14 5 -14 5" fill="#F7A8C2" stroke="#D9799A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M50 108V82a10 10 0 0 1 20 0v26z" fill="#F7A8C2" stroke="#D9799A" strokeWidth="2.500" />
          <path d="M60 52c-5 -4 -8 -6 -8 -10a4 4 0 0 1 8 -2 4 4 0 0 1 8 2c0 4 -3 6 -8 10z" fill="#EF6C94" />
          <path d="M104 22l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#FFD66B" />
          <path d="M14 38l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#F9A8C4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path d="M60 8l14 32 34 4 -26 24 8 34 -30 -18 -30 18 8 -34 -26 -24 34 -4z" fill="#FFE29A" stroke="#E0A93C" strokeWidth="3.500" strokeLinejoin="round" />
          <path d="M60 24l8 20 -4 4" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".8" />
        </svg>
      );
  }
}
