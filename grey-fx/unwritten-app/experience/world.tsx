import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './world.module.css';
import { playTransition, type TransitionKind } from './transitions.js';
import { prefersReducedMotion } from '../lib/motion.js';
import { registerEffectsLayer } from '../lib/effects.js';
import { isSoundEnabled, setSoundEnabled, startMusic } from '../lib/sfx.js';
import { LITTLE_TOTAL } from '../lib/constants.js';
import type { Story } from '../lib/session.js';
import type { Letter, Memory, Wish } from '../lib/types.js';
import type { Point, SceneId } from '../lib/types.js';

/** Everything scenes need to know about the visitor's journey. */
export interface WorldValue {
  /** Receiver name. */
  to: string;
  /** Sender name. */
  from: string;
  coverMessage: string;
  tagline: string;
  letters: Letter[];
  memories: Memory[];
  wishes: Wish[];
  gifts: string[];
  closing: string[];
  /** The scene currently on screen. */
  scene: SceneId;
  /** True while a transition is playing (input is blocked). */
  busy: boolean;
  /** Travel to another scene with a cinematic transition. */
  go: (next: SceneId, kind?: TransitionKind, origin?: Point) => void;
  /** Scenes the visitor has already stepped into. */
  visited: ReadonlySet<SceneId>;
  /** Ids of discovered little things. */
  found: ReadonlySet<string>;
  /** Records a discovery. Returns true when it was new. */
  find: (id: string) => boolean;
  /** True once every little thing was found. */
  secretUnlocked: boolean;
  /** Sound preference. */
  soundOn: boolean;
  /** Toggles sound + music (user gesture). */
  toggleSound: () => void;
  /** Starts the music box (call from a click). */
  beginMusic: () => void;
  /** Shows a short toast message. */
  toast: (message: string) => void;
  /** Starts the story again from the cover. */
  restart: () => void;
}

const WorldContext = createContext<WorldValue | null>(null);

/**
 * Access the journey state and navigation.
 * @returns the world value
 */
export function useWorld(): WorldValue {
  const v = useContext(WorldContext);
  if (!v) throw new Error('useWorld must be used inside <WorldProvider>');
  return v;
}

/**
 * Owns scene navigation, discoveries, audio preference and the overlay layers
 * (transition cover + particle effects).
 * @param props.session - receiver and sender names
 */
export function WorldProvider({ session, children }: { session: Story; children: ReactNode }) {
  const [scene, setScene] = useState<SceneId>('cover');
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);
  const overlay = useRef<HTMLDivElement>(null);
  const foundRef = useRef<Set<string>>(new Set());
  const [found, setFound] = useState<ReadonlySet<string>>(new Set());
  const [visited, setVisited] = useState<ReadonlySet<SceneId>>(new Set());
  const [soundOn, setSoundOn] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const go = useCallback((next: SceneId, kind: TransitionKind = 'petals', origin?: Point) => {
    const root = overlay.current;
    if (!root || busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    const o = origin ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const k: TransitionKind = prefersReducedMotion() ? 'fade' : kind;
    void playTransition(k, root, o, () => {
      setScene(next);
      setVisited((prev) => new Set(prev).add(next));
    }).then(() => {
      busyRef.current = false;
      setBusy(false);
    });
  }, []);

  const find = useCallback((id: string) => {
    if (foundRef.current.has(id)) return false;
    foundRef.current.add(id);
    setFound(new Set(foundRef.current));
    return true;
  }, []);

  const toast = useCallback((text: string) => {
    setMessage(text);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setMessage(null), 2600);
  }, []);

  const toggleSound = useCallback(() => {
    const next = !isSoundEnabled();
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) startMusic();
  }, []);

  const beginMusic = useCallback(() => {
    if (isSoundEnabled()) startMusic();
  }, []);

  const restart = useCallback(() => {
    foundRef.current = new Set();
    setFound(new Set());
    setVisited(new Set());
    go('cover', 'page');
  }, [go]);

  const value = useMemo<WorldValue>(
    () => ({
      to: session.to,
      from: session.from,
      coverMessage: session.coverMessage,
      tagline: session.tagline,
      letters: session.letters,
      memories: session.memories,
      wishes: session.wishes,
      gifts: session.gifts,
      closing: session.closing,
      scene,
      busy,
      go,
      visited,
      found,
      find,
      secretUnlocked: found.size >= LITTLE_TOTAL,
      soundOn,
      toggleSound,
      beginMusic,
      toast,
      restart
    }),
    [session, scene, busy, go, visited, found, find, soundOn, toggleSound, beginMusic, toast, restart]
  );

  return (
    <WorldContext.Provider value={value}>
      {children}
      <div ref={overlay} className={`${styles.overlay} ${busy ? styles.overlayBusy : ''}`} aria-hidden="true" />
      <div ref={registerEffectsLayer} className={styles.effects} aria-hidden="true" />
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            className={styles.toast}
            role="status"
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 10, x: '-50%' }}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </WorldContext.Provider>
  );
}
