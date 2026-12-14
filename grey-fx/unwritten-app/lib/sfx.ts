/**
 * Tiny synthesized sound effects + a generative music box (Web Audio).
 * No audio files are used, so there is nothing to license. Audio only ever starts after a user gesture,
 * because the context is created lazily on the first sound.
 */
let ctx: AudioContext | null = null;
let enabled = true;
let musicOn = false;
let musicTimer: number | undefined;
let step = 0;

type AudioCtor = typeof AudioContext;

function ac(): AudioContext | null {
  if (!enabled || typeof window === 'undefined') return null;
  if (!ctx) {
    const Ctor: AudioCtor | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', gain = 0.07, glideTo?: number) {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + start;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function whoosh(dur: number, from: number, to: number, gain = 0.05) {
  const c = ac();
  if (!c) return;
  const len = Math.floor(c.sampleRate * dur);
  const buffer = c.createBuffer(1, len, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buffer;
  const filter = c.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 0.8;
  filter.frequency.setValueAtTime(from, c.currentTime);
  filter.frequency.exponentialRampToValueAtTime(to, c.currentTime + dur);
  const g = c.createGain();
  g.gain.value = gain;
  src.connect(filter).connect(g).connect(c.destination);
  src.start();
}

const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];

/** Soft sound effects used across the experience. */
export const sfx = {
  /** Gentle bell for taps. */
  chime() {
    const n = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)];
    tone(n, 0, 0.9, 'sine', 0.06);
    tone(n * 2, 0.02, 0.6, 'sine', 0.025);
  },
  /** Rising three note bloom. */
  bloom() {
    tone(523.25, 0, 0.5, 'sine', 0.06);
    tone(783.99, 0.1, 0.8, 'sine', 0.06);
    tone(1046.5, 0.2, 1, 'triangle', 0.03);
  },
  /** Page / cover turn whoosh. */
  page() {
    whoosh(0.7, 500, 2400, 0.05);
  },
  /** Petal sweep. */
  sweep() {
    whoosh(1.1, 300, 3200, 0.04);
    tone(659.25, 0.5, 1, 'sine', 0.04);
  },
  /** Tiny sparkle arpeggio. */
  twinkle() {
    [1046.5, 1318.5, 1567.98, 2093].forEach((f, i) => tone(f, i * 0.06, 0.35, 'sine', 0.035));
  },
  /** Firework thump + crackle. */
  boom() {
    tone(140, 0, 0.35, 'sine', 0.09, 50);
    whoosh(0.5, 4000, 800, 0.03);
  },
  /** Balloon pop. */
  pop() {
    whoosh(0.12, 2600, 600, 0.08);
    tone(420, 0, 0.14, 'triangle', 0.06, 160);
    tone(1318.5, 0.05, 0.5, 'sine', 0.035);
  },
  /** Paper rustle for envelopes. */
  paper() {
    whoosh(0.25, 3000, 5000, 0.035);
    whoosh(0.2, 2000, 4200, 0.03);
  },
  /** Warm celebratory chord. */
  fanfare() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.12, 1.6, 'triangle', 0.05));
  }
};

// A tender, original music-box loop (C major pentatonic). Generated live, so it is licence-free.
const MELODY = [0, 2, 4, 2, 5, 4, 2, 1, 0, 2, 4, 5, 6, 5, 4, 2];
const BASS = [261.63, 261.63, 220, 220, 174.61, 174.61, 196, 196];

function musicStep() {
  const c = ac();
  if (!c || !musicOn) return;
  const i = step % MELODY.length;
  const f = PENTATONIC[MELODY[i]];
  tone(f, 0, 1.4, 'sine', 0.035);
  tone(f * 2, 0.005, 0.7, 'triangle', 0.012);
  if (i % 2 === 0) tone(BASS[(i / 2) % BASS.length] / 2, 0, 1.8, 'sine', 0.03);
  step++;
}

/**
 * Starts the soft background music box. Must be called from a user gesture (a click/tap).
 */
export function startMusic(): void {
  if (musicOn) return;
  musicOn = true;
  musicStep();
  musicTimer = window.setInterval(musicStep, 520);
}

/** Stops the background music box. */
export function stopMusic(): void {
  musicOn = false;
  window.clearInterval(musicTimer);
}

/** @returns true while music is playing. */
export function isMusicOn(): boolean {
  return musicOn;
}

/**
 * Enables or mutes every effect and the music.
 * @param value - true to allow sound
 */
export function setSoundEnabled(value: boolean): void {
  enabled = value;
  if (!value) stopMusic();
}

/** @returns whether sound effects are currently allowed. */
export function isSoundEnabled(): boolean {
  return enabled;
}
