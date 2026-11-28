// Working sample demos under /demos. They use made-up data and run entirely in the browser.
// They are NOT client projects: never present them as delivered work.
// `projectTitle` must match a title in data/projects.js. Plain data with no imports.

export const demos = [
  {
    slug: 'booking-app',
    level: 'Medium',
    title: 'Booking app demo',
    projectTitle: 'Booking app for a service business',
    metaTitle: 'Booking App Demo: Try It in Your Browser',
    metaDescription:
      'A working booking demo with made-up data: pick a slot, see the staff calendar update and watch a double booking being refused. Not a client project.',
    updated: '2026-11-29',
    summary: 'Book a slot, switch to the staff calendar and try to double book.',
    shows: [
      'A customer booking flow with services, days and available times',
      'A staff calendar that updates from the same data and can cancel bookings',
      'A second booking for a taken slot being refused at the moment of confirming',
    ],
    adds: [
      'Accounts, a real database and a transaction that guards each slot',
      'Reminders by email or message',
      'Time zones, opening hours and holidays that staff can edit',
    ],
    service: { slug: 'mobile-app-development', label: 'Mobile app development' },
  },
  {
    slug: 'document-assistant',
    level: 'Advanced',
    title: 'Document assistant demo',
    projectTitle: 'AI assistant for company documents',
    metaTitle: 'Document Assistant Demo With Permissions',
    metaDescription:
      'Ask questions of sample company documents, change your role and see permissions applied before answering. Runs in your browser; not a client project.',
    updated: '2026-11-29',
    summary: 'Ask about sample policies, change role and see which documents you can reach.',
    shows: [
      'Permissions applied before any document is searched',
      'Every answer shown with the passage and document it came from',
      'An honest “I don’t know” when nothing accessible answers the question',
    ],
    adds: [
      'A language model that writes answers from the retrieved passages (this demo uses keyword matching only)',
      'Connectors to your document stores and their real access rules',
      'A scored test set of real questions, run on every change',
    ],
    service: { slug: 'ai-development', label: 'AI development' },
  },
  {
    slug: 'fleet-tracking',
    level: 'Expert',
    title: 'Fleet tracking demo',
    projectTitle: 'Real-time delivery and fleet tracking platform',
    metaTitle: 'Live Fleet Tracking Demo With Offline Sync',
    metaDescription:
      'A simulated live map: take a driver offline, watch events queue on the phone and sync on reconnect with duplicates ignored. Not a client project.',
    updated: '2026-11-29',
    summary: 'Watch drivers move, cut one off from the network and see it catch up.',
    shows: [
      'A dispatcher view of moving drivers and job states',
      'Events queued on the driver’s device while it is offline',
      'Catch-up on reconnect, with a repeated event recognised by its ID and ignored',
    ],
    adds: [
      'Real driver apps, maps and location permissions',
      'A message queue and storage sized and load tested for your volume',
      'Customer tracking links, alerts and proof of delivery',
    ],
    service: { slug: 'cloud-devops', label: 'Cloud, DevOps and modernization' },
  },
];

export const getDemo = (slug) => demos.find((demo) => demo.slug === slug);
