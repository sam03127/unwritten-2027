import picnic from '../assets/memory-picnic.png';
import cake from '../assets/memory-cake.png';
import beach from '../assets/memory-beach.png';
import flowers from '../assets/memory-flowers.png';
import type { Letter, Memory, Wish } from './types.js';

/** Sample memories used by the prototype (a creator will upload their own). */
export const SAMPLE_MEMORIES: Memory[] = [
  { id: 'picnic', image: picnic, caption: 'Our picnic under the blossoms', date: 'April 2026' },
  { id: 'cake', image: cake, caption: 'The little cake that glowed so bright', date: 'June 2026' },
  { id: 'beach', image: beach, caption: 'The sunset we pretended wasn’t ending', date: 'August 2026' },
  { id: 'flowers', image: flowers, caption: 'Flowers on my windowsill, just because', date: 'October 2026' }
];

/**
 * Letters Teddy keeps safe. Personalised with the receiver and sender names.
 * @param to - receiver name
 * @param from - sender name
 */
export function makeLetters(to: string, from: string): Letter[] {
  return [
    {
      id: 'first',
      title: 'Open me first',
      envelope: 'rose',
      body: [
        `Dear ${to},`,
        'I wanted to make you something that feels the way you make me feel: warm, a little magical, and impossible to forget.',
        'Thank you for being the best chapter of my year.',
        `Always yours, ${from} ♡`
      ],
      ps: 'There’s a golden star hiding on the meadow. Find every little thing and it will shine for you.'
    },
    {
      id: 'loud',
      title: 'When the world feels loud',
      envelope: 'lilac',
      body: [
        `${to}, if today is heavy, read this slowly.`,
        'You are doing better than you think. Rest is not giving up, and softness is not weakness.',
        'Whatever happens, there’s a little place in the world that is yours, and a person who is proud of you.',
        `— ${from}`
      ],
      ps: 'Drink some water. Then have a snack. I’m serious.'
    },
    {
      id: 'ahead',
      title: 'For the year ahead',
      envelope: 'mint',
      body: [
        `Dear ${to},`,
        'Here’s my wish for 2027: more laughter than you can carry, more mornings that feel like Saturdays, and more of everything that makes your eyes sparkle.',
        'Whatever it brings, I’ll be cheering right beside you.',
        `With all my love, ${from}`
      ]
    }
  ];
}

/** Wishes, promises and predictions Cloudy carries. */
export const SAMPLE_WISHES: Wish[] = [
  { id: 'w1', kind: 'wish', text: 'May 2027 feel like a warm hug that lasts all year.' },
  { id: 'w2', kind: 'promise', text: 'I promise to be your biggest cheerleader. Always.' },
  { id: 'w3', kind: 'prediction', text: 'I predict spontaneous trips, slow mornings and a very full photo roll.' },
  { id: 'w4', kind: 'wish', text: 'I wish you quieter mornings and much louder laughter.' },
  { id: 'w5', kind: 'promise', text: 'I promise to keep saving you the last bite.' },
  { id: 'w6', kind: 'prediction', text: 'Somewhere in 2027, something you’ve dreamed of finally says yes.' }
];

/** Surprises hidden in Pip’s gift box. */
export const SAMPLE_GIFTS = [
  'A coupon for one perfect, lazy Sunday together. Valid forever.',
  'A pocket full of stars, saved just for you.',
  'One big hug, redeemable anytime, no questions asked.'
];

/**
 * The closing message shown at the finale.
 * @param to - receiver name
 */
export function makeClosing(to: string): string[] {
  return [
    'Here’s to another year of little moments, big dreams and beautiful memories.',
    `May this year bring you, ${to}, happiness, love and countless reasons to smile.`,
    'Happy New Year! ♡'
  ];
}
