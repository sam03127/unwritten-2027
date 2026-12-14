import { useEffect, useState } from 'react';

/**
 * Tracks whether the viewport is phone-sized / portrait so scenes can pick a different layout.
 * @param query - media query (defaults to narrow portrait phones and small tablets)
 * @returns true when the query matches
 */
export function useNarrow(query = '(max-width: 760px), (max-aspect-ratio: 4/5)'): boolean {
  const get = () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false);
  const [narrow, setNarrow] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return narrow;
}
