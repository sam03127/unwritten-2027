import { useEffect, useState } from 'react';
import { WorldProvider, useWorld } from './world.js';
import { CoverScene } from '../scenes/cover/cover.js';
import { MeadowScene } from '../scenes/meadow/meadow.js';
import { GardenScene } from '../scenes/garden/garden.js';
import { CottageScene } from '../scenes/cottage/cottage.js';
import { DreamlandScene } from '../scenes/dreamland/dreamland.js';
import { LittleScene } from '../scenes/little/little.js';
import { FinaleScene } from '../scenes/finale/finale.js';
import { SecretScene } from '../scenes/secret/secret.js';
import { createDefaultStory, type Story } from '../lib/session.js';
import { readStoryFromUrl } from '../lib/story-link.js';

function Router() {
  const { scene } = useWorld();
  switch (scene) {
    case 'cover':
      return <CoverScene />;
    case 'meadow':
      return <MeadowScene />;
    case 'garden':
      return <GardenScene />;
    case 'cottage':
      return <CottageScene />;
    case 'dreamland':
      return <DreamlandScene />;
    case 'little':
      return <LittleScene />;
    case 'finale':
      return <FinaleScene />;
    default:
      return <SecretScene />;
  }
}

/** Props for {@link Experience}. */
export interface ExperienceProps {
  /** Story to play. When omitted, a story embedded in the URL is loaded. */
  session?: Story;
}

/**
 * The receiver experience: a storybook invitation that opens into the Welcome Meadow and six destinations.
 * @param props - see {@link ExperienceProps}
 */
export function Experience({ session }: ExperienceProps) {
  const [story, setStory] = useState<Story | null>(session ?? null);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    if (session) {
      setStory(session);
      setLoadError('');
      return;
    }
    let active = true;
    void readStoryFromUrl().then(
      (loaded) => {
        if (active) setStory(loaded);
      },
      (error: unknown) => {
        if (active) setLoadError(error instanceof Error ? error.message : 'This story link could not be opened.');
      }
    );
    return () => {
      active = false;
    };
  }, [session]);

  if (loadError) {
    return (
      <main style={{ display: 'grid', minHeight: '100%', placeContent: 'center', padding: 24, textAlign: 'center', background: 'var(--vanilla)', color: 'var(--ink)' }}>
        <h1>This story could not be opened</h1>
        <p>{loadError}</p>
        <a href="/create" style={{ color: '#a64c69', fontWeight: 800 }}>Make a new story</a>
      </main>
    );
  }
  if (!story) return <div role="status" aria-live="polite" style={{ padding: 24 }}>Opening your story…</div>;

  return (
    <WorldProvider session={story}>
      <Router />
    </WorldProvider>
  );
}
