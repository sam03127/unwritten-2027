import { Routes, Route } from 'react-router-dom';
import './experience/tokens.module.css';
import { Experience } from './experience/experience.js';
import { StoryCreator } from './creator/story-creator.js';

/**
 * THE UNWRITTEN 2027 by GREY FX — "The First Bloom" prototype.
 * Receiver experience: storybook cover, Welcome Meadow and the six destinations plus the finale.
 */
export function UnwrittenApp() {
  return (
    <Routes>
      <Route path="/create" element={<StoryCreator />} />
      <Route path="*" element={<Experience />} />
    </Routes>
  );
}
