// Games under /games. A game is a lead magnet that ends in a short, honest summary the visitor
// can send to us. Plain data with no imports.
//
// Rules:
// - Games collect no personal data. A result carries only the visitor's choices, capped at 400 characters.
// - Never imply client work, results or a track record. Timeframes match the site's project levels.
// - Respect reduced motion and keyboard use. Every game must be playable without a mouse.

export const games = [
  {
    slug: 'mission-launch',
    immersive: true,
    title: 'Mission: Launch',
    level: 'Story game',
    summary: 'Build your app into a spaceship, raise its shields and fly it through launch day to reach your first users.',
    metaTitle: 'Mission: Launch, an App Launch Story Game',
    metaDescription:
      'A space story game: build your app as a ship, choose launch shields and fly through launch day. No sign-up, and nothing personal collected.',
    updated: '2026-11-30',
    service: { slug: 'custom-software-development', label: 'Custom software development' },
  },
];

export const getGame = (slug) => games.find((game) => game.slug === slug);

// The text a result carries into the quote form. Choices only, never personal details.
export const MAX_BRIEF_LENGTH = 400;
export const toBrief = (text) => String(text).replace(/\s+/g, ' ').trim().slice(0, MAX_BRIEF_LENGTH);
