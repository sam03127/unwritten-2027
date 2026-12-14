import { MemoryRouter } from 'react-router-dom';
import { UnwrittenApp } from './unwritten-app.js';
import { Experience } from './experience/experience.js';
import { createDefaultStory } from './lib/session.js';

/** The whole prototype, as the visitor would open it. */
export const UnwrittenAppBasic = () => {
  return (
    <MemoryRouter>
      <UnwrittenApp />
    </MemoryRouter>
  );
};

/** The experience personalised for a different pair of names. */
export const PersonalisedForFriends = () => <Experience session={{ ...createDefaultStory(), to: 'Maya', from: 'Jo' }} />;
