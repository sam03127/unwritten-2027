/** Scenes the visitor can stand in (the storybook cover is handled separately). */
export type SceneId = 'cover' | 'meadow' | 'garden' | 'cottage' | 'dreamland' | 'little' | 'finale' | 'secret';

/** The six clickable destinations on the Welcome Meadow. */
export type DestinationId = 'memory' | 'letter' | 'dream' | 'little' | 'finale' | 'secret';

/** A photo (or video) memory shown in the Memory Garden. */
export interface Memory {
  id: string;
  image: string;
  caption: string;
  date?: string;
  video?: string;
}

/** Envelope colourways available in the Love Letter Cottage. */
export type EnvelopeStyle = 'rose' | 'lilac' | 'mint' | 'peach';

/** A letter kept by Teddy. */
export interface Letter {
  id: string;
  title: string;
  envelope: EnvelopeStyle;
  /** Paragraphs of the letter. */
  body: string[];
  /** Hidden message revealed by peeling the folded corner. */
  ps?: string;
  /** Optional photo tucked into the envelope. */
  photo?: string;
  /** Optional voice recording (audio URL). */
  voice?: string;
}

/** A wish, promise or prediction carried by a balloon in Dreamland. */
export interface Wish {
  id: string;
  kind: 'wish' | 'promise' | 'prediction';
  text: string;
}

/** A point on screen, used as the origin of transitions and bursts. */
export interface Point {
  x: number;
  y: number;
}
