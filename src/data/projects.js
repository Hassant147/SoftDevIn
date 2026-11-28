// Example project blueprints for /work, grouped by complexity. NOT client work.
// Do not add client names, results or figures here: publish a case study only for real work
// the client has agreed to share. Plain data with no imports.
//
// Timeframes are rough guides and should stay consistent with the FAQ answers.

export const projectLevels = [
  {
    id: 'medium',
    name: 'Medium',
    summary: 'One product, a handful of user roles and a few standard integrations.',
    timeframe: 'About 8–12 weeks for a first release',
    users: 'One business and its staff or customers',
    integrations: 'A few well-documented services, such as payments or email',
    data: 'One database with clear records',
    reliability: 'Backups, monitoring and a planned release process',
  },
  {
    id: 'advanced',
    name: 'Advanced',
    summary: 'Several kinds of users or organisations, money or private data, and more moving parts.',
    timeframe: 'About 3–6 months',
    users: 'Multiple organisations, buyers and sellers or permission levels',
    integrations: 'Billing, search, AI models or partner APIs',
    data: 'Strict separation between customers and an audit trail',
    reliability: 'Automated tests, staged releases and alerting',
  },
  {
    id: 'expert',
    name: 'Expert',
    summary: 'Systems where downtime, wrong data or slow processing has a direct business cost.',
    timeframe: '4–6 months or more, delivered in stages',
    users: 'Many teams and systems depending on each other',
    integrations: 'Legacy systems, devices, queues and external providers',
    data: 'Migration of live data and high volumes of events',
    reliability: 'Failure handling designed in, rollback plans and load testing',
  },
];

export const exampleProjects = [
  {
    id: 'booking-app',
    level: 'medium',
    title: 'Booking app for a service business',
    category: 'Mobile',
    description: 'A mobile app where customers book, reschedule and get reminders, with a web dashboard for staff.',
    problem:
      'A clinic, salon or repair service takes bookings by phone and chat. Staff spend the day confirming times, and double bookings are easy to make.',
    approach:
      'One cross-platform app for the booking journey first, with a web dashboard for availability. Payments come only once booking works well.',
    flow: ['Customer app', 'Booking API', 'Availability database', 'Staff dashboard', 'Reminder messages'],
    challenges: [
      { title: 'Two people, one slot', text: 'The booking is confirmed inside a database transaction, so the second request is refused instead of overwriting the first.' },
      { title: 'Time zones and opening hours', text: 'Times are stored in UTC and shown in the business’s time zone, with holidays and breaks as data staff can edit.' },
    ],
    firstRelease: 'Sign-in, available slots, booking and rescheduling, reminders and a staff calendar.',
    measure: 'Share of bookings made in the app, missed appointments and staff time on the phone.',
    technologies: ['React Native', 'Node.js', 'PostgreSQL', 'AWS'],
    service: { slug: 'mobile-app-development', label: 'Mobile app development' },
  },
  {
    id: 'operations-dashboard',
    level: 'medium',
    title: 'Operations dashboard that replaces spreadsheets',
    category: 'Web application',
    description: 'One internal web system for records that currently live in several spreadsheets and email threads.',
    problem:
      'An operations team tracks jobs, stock or approvals in files only a few people understand. Totals disagree and history is lost.',
    approach:
      'Map the process as it runs today, replace the most painful workflow first and import existing data with checks before retiring each file.',
    flow: ['Spreadsheet import', 'Validation rules', 'Web application', 'Roles and history', 'Reports and exports'],
    challenges: [
      { title: 'Messy existing data', text: 'Rows that fail a rule are listed for a person to fix, never silently dropped or guessed.' },
      { title: 'Rules hidden in formulas', text: 'Each calculation is written down, agreed with the team and covered by a test before the file is retired.' },
    ],
    firstRelease: 'Roles and permissions, the core record workflow, search, activity history and exports.',
    measure: 'Time to complete the workflow, correction rate and spreadsheets still in use.',
    technologies: ['React.js', 'Node.js', 'PostgreSQL', 'Docker'],
    service: { slug: 'custom-software-development', label: 'Custom software development' },
  },
  {
    id: 'store-rebuild',
    level: 'medium',
    title: 'Online store rebuild',
    category: 'E-commerce',
    description: 'Moving a slow or hard-to-change store to a cleaner build without losing products, orders or search visibility.',
    problem:
      'A retailer has outgrown a theme full of add-ons. Pages are slow on phones and every change risks breaking checkout.',
    approach:
      'Audit what the current store really uses, choose Shopify or a custom storefront to match, and plan redirects and data migration before design.',
    flow: ['Product data migration', 'Storefront', 'Checkout and payments', 'Order sync', 'Back office'],
    challenges: [
      { title: 'Keeping search traffic', text: 'Every old URL is mapped to a new one and tested before the switch, then watched in Search Console after it.' },
      { title: 'Orders that must not go missing', text: 'Payment webhooks are verified and retried, and a daily reconciliation compares the gateway with the store.' },
    ],
    firstRelease: 'Catalog, cart and checkout, one back-office integration and a redirect map for old URLs.',
    measure: 'Mobile page speed, checkout completion, manual order handling and organic traffic after the move.',
    technologies: ['Shopify', 'Next.js', 'Node.js'],
    service: { slug: 'ecommerce-development', label: 'E-commerce development' },
  },
  {
    id: 'ai-assistant',
    level: 'advanced',
    title: 'AI assistant for company documents',
    category: 'AI',
    description: 'A private assistant that answers staff questions from your own policies, manuals and project files, and shows its sources.',
    problem:
      'Answers are spread across shared drives, wikis and inboxes, so the same questions reach the same few people every week.',
    approach:
      'Start with one team and a small, trusted set of documents. Retrieval respects existing access permissions and every answer shows where it came from.',
    flow: ['Document connectors', 'Chunking and indexing', 'Permission filter', 'Language model', 'Answer with sources'],
    challenges: [
      { title: 'Never answering from a file you cannot open', text: 'Permissions are applied when documents are retrieved, before anything reaches the model.' },
      { title: 'Confident wrong answers', text: 'A test set of real questions is scored on each change, and the assistant says it does not know when sources are weak.' },
      { title: 'Instructions hidden in documents', text: 'Document text is treated as untrusted input that cannot change what the assistant is allowed to do.' },
    ],
    firstRelease: 'Document import, permission-aware search, cited answers and a way to report a wrong answer.',
    measure: 'Accuracy on the agreed test set, how often staff return and which questions still go to people.',
    technologies: ['Python', 'OpenAI APIs', 'React.js', 'PostgreSQL', 'Docker'],
    service: { slug: 'ai-development', label: 'AI development' },
  },
  {
    id: 'saas-platform',
    level: 'advanced',
    title: 'Subscription SaaS platform for many organisations',
    category: 'SaaS',
    description: 'A web product that many companies sign up to, each with its own users, data, plan and invoices.',
    problem:
      'A founder has a working idea or prototype that serves one company. Selling it to many needs separation, billing and administration.',
    approach:
      'Decide the tenancy model first, then build sign-up, roles and billing around the one workflow customers will pay for.',
    flow: ['Sign-up and sign-in', 'Organisation and roles', 'Core product', 'Subscription billing', 'Admin and support tools'],
    challenges: [
      { title: 'One customer seeing another’s data', text: 'Every query is scoped to an organisation in one place, with automated tests that try to cross the boundary.' },
      { title: 'Billing that drifts from access', text: 'The payment provider’s events drive plan changes, handled so a repeated or late event does no harm.' },
      { title: 'Changing the database while live', text: 'Schema changes are made in steps that old and new code can both run against.' },
    ],
    firstRelease: 'Organisations, invitations and roles, the core workflow, one paid plan and an internal admin view.',
    measure: 'Sign-ups that reach the core action, paying organisations, support requests and failed payments.',
    technologies: ['Next.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'AWS'],
    service: { slug: 'custom-software-development', label: 'Custom software development' },
  },
  {
    id: 'marketplace',
    level: 'advanced',
    title: 'Two-sided marketplace with mobile apps',
    category: 'Marketplace',
    description: 'Buyers find and pay providers in one place, with apps for both sides and an operations console.',
    problem:
      'A business matches customers and providers by hand. It cannot grow while every match, payment and dispute passes through one person.',
    approach:
      'Launch in one area and one category, keep a manual override for operations and automate the steps that prove to be repeated.',
    flow: ['Buyer and provider apps', 'Matching and search', 'Order lifecycle', 'Payments and payouts', 'Operations console'],
    challenges: [
      { title: 'Money held between two parties', text: 'A licensed payment provider holds and splits funds. The platform records every state change and never stores card details.' },
      { title: 'Orders stuck half way', text: 'Each order follows a defined set of states with timeouts, so cancellations and disputes have a clear path.' },
      { title: 'Abuse and fake accounts', text: 'Verification, rate limits and a review queue are part of the first release, not an afterthought.' },
    ],
    firstRelease: 'Provider onboarding, search, booking or ordering, payment, ratings and an operations console.',
    measure: 'Completed orders, time to match, repeat buyers and disputes per order.',
    technologies: ['Flutter', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
    service: { slug: 'mobile-app-development', label: 'Mobile app development' },
  },
  {
    id: 'legacy-modernization',
    level: 'expert',
    title: 'Replacing a legacy system without stopping the business',
    category: 'Modernization',
    description: 'Moving a business-critical system to a maintainable platform one capability at a time, with old and new running together.',
    problem:
      'An ageing system runs daily operations. Few people understand it, releases are risky and a full rewrite in one go would be riskier still.',
    approach:
      'Put a routing layer in front, move one capability at a time and compare the results of old and new before switching each one over.',
    flow: ['Users', 'Routing layer', 'Old system and new services', 'Data synchronisation', 'Comparison and monitoring'],
    challenges: [
      { title: 'Two systems, one truth', text: 'Each piece of data has a single owner at every stage, and changes are synchronised in one direction with reconciliation reports.' },
      { title: 'Behaviour nobody documented', text: 'Real inputs are replayed against the new code and differences are reviewed with the people who do the work.' },
      { title: 'A way back', text: 'Every switch can be reversed from configuration until it has run cleanly for an agreed period.' },
    ],
    firstRelease: 'A system map, the routing layer, automated deployment and one low-risk capability moved over.',
    measure: 'Release frequency, failed changes, time to recover and capabilities moved.',
    technologies: ['TypeScript', 'NestJS', 'PostgreSQL', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
    service: { slug: 'cloud-devops', label: 'Cloud, DevOps and modernization' },
  },
  {
    id: 'fleet-tracking',
    level: 'expert',
    title: 'Real-time delivery and fleet tracking platform',
    category: 'Logistics',
    description: 'Live positions, job dispatch and customer tracking links for a fleet of drivers or field staff.',
    problem:
      'Dispatchers phone drivers to learn where they are. Customers cannot see arrival times, and proof of delivery arrives late.',
    approach:
      'A driver app that keeps working offline, an event pipeline for positions and job states, and a live map for dispatch and customers.',
    flow: ['Driver app', 'Event intake', 'Queue and processing', 'Live state store', 'Dispatch map and customer links'],
    challenges: [
      { title: 'Patchy mobile networks', text: 'The app records events locally and sends them when it reconnects, with identifiers so nothing is counted twice.' },
      { title: 'Battery and accuracy', text: 'Location frequency changes with movement and job state, and is tested on real phones on the road.' },
      { title: 'Bursts of events', text: 'Intake writes to a queue first, so a spike slows processing instead of losing data. Capacity is load tested.' },
    ],
    firstRelease: 'Job assignment, offline-capable driver app, live map, status notifications and proof of delivery.',
    measure: 'Location freshness, events lost or duplicated, on-time deliveries and dispatcher calls.',
    technologies: ['Kotlin', 'Swift', 'Node.js', 'Redis', 'PostgreSQL', 'Kubernetes', 'GCP'],
    service: { slug: 'cloud-devops', label: 'Cloud, DevOps and modernization' },
  },
  {
    id: 'document-pipeline',
    level: 'expert',
    title: 'High-volume document processing with human review',
    category: 'AI and automation',
    description: 'Reading invoices, forms or claims at volume, extracting the data and sending only uncertain cases to people.',
    problem:
      'Staff type data from thousands of documents. Work queues grow at month end and errors are found late.',
    approach:
      'Extract with models, check every field against business rules, and route low-confidence results to a reviewer whose corrections are recorded.',
    flow: ['Upload and email intake', 'Classification', 'Field extraction', 'Rule checks', 'Human review', 'Export to your systems'],
    challenges: [
      { title: 'Knowing when the model is wrong', text: 'Rules such as totals, dates and known suppliers catch errors that a confidence score alone would miss.' },
      { title: 'Sensitive documents', text: 'Data location, retention and which provider sees what are agreed before any real document is processed.' },
      { title: 'Failures part way through', text: 'Each step can be retried safely, and a document can always be traced from intake to export.' },
    ],
    firstRelease: 'One document type, extraction, rule checks, a review screen and export to one system.',
    measure: 'Field accuracy on a test set, share needing review, processing time and errors found after export.',
    technologies: ['Python', 'Django', 'PyTorch', 'OpenAI APIs', 'PostgreSQL', 'Redis', 'Azure'],
    service: { slug: 'ai-development', label: 'AI development' },
  },
];

export const projectsByLevel = (levelId) => exampleProjects.filter((project) => project.level === levelId);
