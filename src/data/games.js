// Interactive games under /games. Each one is a lead magnet that ends in a short, honest summary
// the visitor can send to us. Plain data with no imports.
//
// Rules:
// - Games collect no personal data. A result carries only the visitor's choices, capped at 400 characters.
// - Never imply client work, results or a track record. Timeframes match the site's project levels.
// - Respect reduced motion and keyboard use. Every game must be playable without a mouse.

export const games = [
  {
    slug: 'blueprint-builder',
    title: 'Blueprint Builder',
    level: 'Medium to expert',
    summary: 'Pick the features your app needs and watch a rough blueprint assemble, with a timeframe you can send us.',
    metaTitle: 'Blueprint Builder: Plan Your App in a Minute',
    metaDescription:
      'Choose the features your app needs and get a rough blueprint with a timeframe. Send it to our team to start a conversation. No personal details needed.',
    updated: '2026-11-30',
    service: { slug: 'custom-software-development', label: 'Custom software development' },
    ctaLabel: 'Send this blueprint to our team',
    ctaText: 'We reply within one business day with a short outline, then offer a free 30-minute discovery call.',
  },
  {
    slug: 'spreadsheet-escape',
    title: 'Spreadsheet Escape',
    level: 'Medium',
    summary: 'Fix a messy sales sheet with duplicate rows, broken totals and mixed dates before the boss notices.',
    metaTitle: 'Spreadsheet Escape: Fix the Messy Sheet',
    metaDescription:
      'A short puzzle game about the spreadsheet errors that cost businesses time. Fix the file, then see how a web app would prevent them. No sign-up needed.',
    updated: '2026-11-30',
    service: { slug: 'spreadsheet-and-access-replacement', label: 'Spreadsheet and Access replacement' },
    ctaLabel: 'Talk to us about replacing a spreadsheet',
    ctaText: 'Tell us which file hurts the most and we will suggest a first step to move it into a web app.',
  },
  {
    slug: 'launch-day',
    title: 'Launch Day',
    level: 'Advanced',
    summary: 'Prepare a product release. Skip the checks that matter and watch the launch go wrong.',
    metaTitle: 'Launch Day: Ship Software Without Surprises',
    metaDescription:
      'Choose the release checks your product needs and see what happens on launch day. A short game about testing, backups and rollback. No sign-up needed.',
    updated: '2026-11-30',
    service: { slug: 'cloud-devops', label: 'Cloud, DevOps and modernization' },
    ctaLabel: 'Plan a safer launch with us',
    ctaText: 'Send us the release you are planning and we will suggest the checks it needs before launch.',
  },
];

export const getGame = (slug) => games.find((game) => game.slug === slug);

// The text a result carries into the quote form. Choices only, never personal details.
export const MAX_BRIEF_LENGTH = 400;
export const toBrief = (text) => String(text).replace(/\s+/g, ' ').trim().slice(0, MAX_BRIEF_LENGTH);
