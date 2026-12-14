import { createDefaultStory, readSession, type Story } from './session.js';
import type { EnvelopeStyle, Wish } from './types.js';

const MAX_LINK_PAYLOAD = 450_000;
const MAX_STORY_BYTES = 700_000;
const IMAGE_PATTERN = /^(?:data:image\/(?:jpeg|png|webp);base64,|https?:\/\/|\/|\.\/)/i;
const ENVELOPES: EnvelopeStyle[] = ['rose', 'lilac', 'mint', 'peach'];
const WISH_KINDS: Wish['kind'][] = ['wish', 'promise', 'prediction'];

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 8192;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToBytes(value: string): Uint8Array {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function streamBytes(stream: ReadableStream<Uint8Array>, maxBytes: number): Promise<Uint8Array> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.length;
      if (length > maxBytes) throw new Error('This story is too large to fit in a shareable link.');
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const output = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.length;
  }
  return output;
}

function bytesToBlob(bytes: Uint8Array): Blob {
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  return new Blob([buffer]);
}

function readText(value: unknown, fallback: string, maxLength: number): string {
  if (typeof value !== 'string') return fallback;
  return value.replace(/[<>]/g, '').slice(0, maxLength);
}

function readImage(value: unknown, fallback: string): string {
  if (typeof value !== 'string' || value.length > 220_000 || !IMAGE_PATTERN.test(value)) return fallback;
  return value;
}

function normalizeStory(value: unknown): Story {
  if (!value || typeof value !== 'object') throw new Error('The story link is invalid or incomplete.');
  const input = value as Partial<Story>;
  const defaults = createDefaultStory();
  if (!Array.isArray(input.letters) || input.letters.length !== defaults.letters.length) {
    throw new Error('The story link is missing its letters.');
  }
  if (!Array.isArray(input.memories) || input.memories.length !== defaults.memories.length) {
    throw new Error('The story link is missing its photos.');
  }
  if (!Array.isArray(input.wishes) || input.wishes.length !== defaults.wishes.length) {
    throw new Error('The story link is missing its wishes.');
  }
  if (!Array.isArray(input.gifts) || input.gifts.length !== defaults.gifts.length) {
    throw new Error('The story link is missing its gifts.');
  }
  if (!Array.isArray(input.closing) || input.closing.length !== defaults.closing.length) {
    throw new Error('The story link is missing its closing message.');
  }

  const letters = input.letters.map((letter, index) => {
    const fallback = defaults.letters[index];
    if (!letter || typeof letter !== 'object') throw new Error('A letter in this story link is invalid.');
    const item = letter as Partial<(typeof defaults.letters)[number]>;
    const body = Array.isArray(item.body) ? item.body : fallback.body;
    return {
      ...fallback,
      title: readText(item.title, fallback.title, 60),
      envelope: ENVELOPES.includes(item.envelope as EnvelopeStyle) ? (item.envelope as EnvelopeStyle) : fallback.envelope,
      body: body.slice(0, 6).map((line, i) => readText(line, fallback.body[i] ?? '', 500)),
      ps: typeof item.ps === 'string' ? readText(item.ps, '', 300) : undefined,
      photo: item.photo ? readImage(item.photo, '') : undefined
    };
  });

  const memories = input.memories.map((memory, index) => {
    const fallback = defaults.memories[index];
    if (!memory || typeof memory !== 'object') throw new Error('A photo in this story link is invalid.');
    const item = memory as Partial<(typeof defaults.memories)[number]>;
    return {
      ...fallback,
      image: readImage(item.image, fallback.image),
      caption: readText(item.caption, fallback.caption, 100),
      date: readText(item.date, fallback.date ?? '', 40)
    };
  });

  const wishes = input.wishes.map((wish, index) => {
    const fallback = defaults.wishes[index];
    if (!wish || typeof wish !== 'object') throw new Error('A wish in this story link is invalid.');
    const item = wish as Partial<Wish>;
    return {
      ...fallback,
      text: readText(item.text, fallback.text, 500),
      kind: WISH_KINDS.includes(item.kind as Wish['kind']) ? (item.kind as Wish['kind']) : fallback.kind
    };
  });

  return {
    to: readText(input.to, defaults.to, 32).trim() || defaults.to,
    from: readText(input.from, defaults.from, 32).trim() || defaults.from,
    coverMessage: readText(input.coverMessage, defaults.coverMessage, 120),
    tagline: readText(input.tagline, defaults.tagline, 100),
    letters,
    memories,
    wishes,
    gifts: input.gifts.map((gift, i) => readText(gift, defaults.gifts[i], 400)),
    closing: input.closing.map((line, i) => readText(line, defaults.closing[i], 400))
  };
}

/** Builds a compressed, self-contained link that requires no account or server-side storage. */
export async function createStoryLink(story: Story): Promise<string> {
  if (typeof CompressionStream === 'undefined') throw new Error('This browser cannot create compressed story links. Try a recent version of Chrome, Edge, Firefox or Safari.');
  const compressed = await streamBytes(new Blob([JSON.stringify(story)]).stream().pipeThrough(new CompressionStream('gzip')), MAX_STORY_BYTES);
  const token = bytesToBase64(compressed).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  if (token.length > MAX_LINK_PAYLOAD) {
    throw new Error('This story link is too large. Try using fewer or smaller photos.');
  }
  const appUrl = new URL(import.meta.env.BASE_URL, window.location.origin);
  return `${appUrl.href}#story=${token}`;
}

/** Reads and validates the optional compressed story carried in the URL fragment. */
export async function readStoryFromUrl(): Promise<Story> {
  const token = window.location.hash.startsWith('#story=') ? window.location.hash.slice(7) : '';
  if (!token) return { ...createDefaultStory(), ...readSession() };
  if (token.length > MAX_LINK_PAYLOAD) throw new Error('This story link is too large to open.');
  if (typeof DecompressionStream === 'undefined') throw new Error('This browser cannot open compressed story links. Try a recent version of Chrome, Edge, Firefox or Safari.');
  const base64 = token.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
  const zipped = base64ToBytes(padded);
  const json = await streamBytes(bytesToBlob(zipped).stream().pipeThrough(new DecompressionStream('gzip')), MAX_STORY_BYTES);
  return normalizeStory(JSON.parse(new TextDecoder().decode(json)));
}
