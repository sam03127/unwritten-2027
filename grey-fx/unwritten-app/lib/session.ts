import { SAMPLE_GIFTS, SAMPLE_MEMORIES, SAMPLE_WISHES, makeClosing, makeLetters } from './sample-data.js';
import type { Letter, Memory, Wish } from './types.js';

/** Names that personalise the experience. */
export interface Session {
  /** Recipient (the person opening the surprise). */
  to: string;
  /** Sender (the creator of the surprise). */
  from: string;
}

/** All text and photos that make up a shareable story. */
export interface Story extends Session {
  coverMessage: string;
  tagline: string;
  letters: Letter[];
  memories: Memory[];
  wishes: Wish[];
  gifts: string[];
  closing: string[];
}

/** Defaults used by the demo before a creator publishes their own world. */
export const DEFAULT_SESSION: Session = { to: 'Priya', from: 'Sam' };

/** A fresh copy of the complete starter story. */
export function createDefaultStory(): Story {
  return {
    ...DEFAULT_SESSION,
    coverMessage: 'Someone has a little surprise waiting for you…',
    tagline: '“A little world. A thousand feelings.”',
    letters: makeLetters(DEFAULT_SESSION.to, DEFAULT_SESSION.from),
    memories: SAMPLE_MEMORIES.map((memory) => ({ ...memory })),
    wishes: SAMPLE_WISHES.map((wish) => ({ ...wish })),
    gifts: [...SAMPLE_GIFTS],
    closing: makeClosing(DEFAULT_SESSION.to)
  };
}

export const DEFAULT_STORY = createDefaultStory();

function clean(value: string | null | undefined, max = 22): string {
  return (value ?? '').replace(/[<>]/g, '').trim().slice(0, max);
}

/**
 * Normalises a user typed name.
 * @param value - raw input
 * @param fallback - used when empty
 */
export function sanitizeName(value: string, fallback: string): string {
  return clean(value) || fallback;
}

/**
 * Reads `?to=` and `?from=` so any link can be personalised (demo of the future public link).
 * Safe to call only in the browser.
 */
export function readSession(): Session {
  if (typeof window === 'undefined') return DEFAULT_SESSION;
  const params = new URLSearchParams(window.location.search);
  return {
    to: clean(params.get('to')) || DEFAULT_SESSION.to,
    from: clean(params.get('from')) || DEFAULT_SESSION.from
  };
}
