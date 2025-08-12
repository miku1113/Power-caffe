// Hero Images
import hero1 from './hero/hero-1.jpg';
import hero2 from './hero/hero-2.jpg';
import hero3 from './hero/hero-3.jpg';

// Service Images
import mechanical from './services/mechanical-engineering.jpg';
import electrical from './services/electrical-engineering.jpg';
import plumbing from './services/plumbing-engineering.jpg';
import fire from './services/fire-protection.jpg';

// Project Images
import project1 from './projects/project-1.jpg';
import project2 from './projects/project-2.jpg';
import project3 from './projects/project-3.jpg';
import project4 from './projects/project-4.jpg';

export const images = {
  hero: {
    hero1,
    hero2,
    hero3,
  },
  services: {
    mechanical,
    electrical,
    plumbing,
    fire,
  },
  projects: {
    project1,
    project2,
    project3,
    project4,
  },
} as const;

export default images;
