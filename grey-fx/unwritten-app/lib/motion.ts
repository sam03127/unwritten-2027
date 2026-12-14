import { useEffect, useState } from 'react';

/**
 * Reads the reduced-motion preference synchronously (safe on the server).
 * @returns true when the visitor asked the OS/browser for less motion.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * React hook that tracks the reduced-motion preference.
 * @returns true when the visitor prefers reduced motion.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/**
 * Random float in a range.
 * @param min - lower bound
 * @param max - upper bound
 */
export function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/**
 * Picks a random item from a list.
 * @param list - non-empty list
 */
export function pick<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

/**
 * Deterministic pseudo-random number in [0,1) for stable layouts.
 * @param seed - integer seed
 */
export function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}
