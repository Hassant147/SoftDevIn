import { SITE_URL } from '../lib/seo.js';

// Posts credited to this author are marked up as written by the company itself.
export const TEAM_AUTHOR = 'SoftDevIn Team';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const getAuthorSchema = (author) =>
  author === TEAM_AUTHOR
    ? { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'SoftDevIn', url: SITE_URL }
    : { '@type': 'Person', name: author };

// Optional per post: `relatedService` ({ slug, label }) links to /services/<slug>,
// a section may add `paragraphs` (array) after its `paragraph`, and a post may list
// `sources` ({ label, url }) for the facts it states.
export const blogPosts = [
  {
    slug: 'outsourcing-software-development-pakistan-checklist',
    title: 'Outsourcing to Pakistan: A Buyer’s Checklist',
    seoTitle: 'Outsourcing Software to Pakistan: Checklist',
    category: 'Delivery',
    date: '2026-11-29',
    readTime: 5,
    author: TEAM_AUTHOR,
    heroGradient: 'linear-gradient(135deg, rgba(93,224,230,0.22), rgba(128,40,255,0.2))',
    excerpt: 'What to check and put in writing before you hire a software team in Pakistan, from time overlap to data safeguards and account ownership.',
    seoDescription: 'A checklist for hiring a software team in Pakistan: time difference, data transfer safeguards, code and account ownership, contract terms and red flags.',
    tags: ['Outsourcing', 'Contracts', 'Data protection'],
    relatedService: { slug: 'dedicated-development-teams', label: 'Dedicated development teams' },
    keyPoints: [
      'Put ownership of code and accounts in writing before any work starts.',
      'Decide what data the team may see, then arrange the safeguard it needs.',
      'Judge the team on a small paid task before a large commitment.',
    ],
    sections: [
      {
        heading: 'Disclosure first',
        paragraph: 'We are a software agency in Pakistan, so we have an interest here. Use this list on us as much as on anyone else.',
      },
      {
        heading: 'Time and communication',
        paragraph: 'Pakistan is UTC+5 all year. The clock difference is small with the Gulf, though weekends differ, manageable with Europe, falls in the afternoon for eastern Australia and leaves very little overlap with the United States.',
        bullets: [
          'Which hours is someone available to talk, in your time zone?',
          'Where are decisions and progress written down?',
          'Who is your named contact, and who covers when they are away?',
          'How does the team keep working through internet or power disruption?',
        ],
      },
      {
        heading: 'Data protection',
        paragraph: 'Pakistan is not on the European Commission’s adequacy list, so personal data from the EU normally needs Standard Contractual Clauses. Pakistan is not covered by UK adequacy arrangements either, so UK personal data normally needs its own safeguard, such as the International Data Transfer Agreement or Addendum. Other places have their own transfer rules.',
        bullets: [
          'Can the work be done with test data?',
          'If live data is needed, who has access and how is it removed afterwards?',
          'Which safeguard or data processing terms will both sides sign?',
        ],
      },
      {
        heading: 'Ownership and contract',
        paragraph: 'Enforcing a contract across borders is harder than at home, so prevention matters more.',
        bullets: [
          'Assignment of code and designs to you, including from each person who writes them',
          'Repository, cloud, domain and app store accounts created in your company’s name',
          'For fixed-price work, payments tied to working software you can run; for time-based work, a notice period, regular demos and access to the code as it is written',
          'Governing law, dispute process, notice period and handover duties',
        ],
      },
      {
        heading: 'Red flags',
        paragraph: 'Any of these is a reason to slow down.',
        bullets: [
          'Client names, reviews or results that cannot be checked',
          'A price before anyone has asked what you need',
          'No video call with the people who will do the work',
          'Reluctance to put code in your own repository',
        ],
      },
    ],
    sources: [
      { label: 'European Commission adequacy decisions', url: 'https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en' },
      { label: 'European Commission Standard Contractual Clauses', url: 'https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en' },
      { label: 'GOV.UK: the UK approach to international data transfers', url: 'https://www.gov.uk/government/publications/uk-approach-to-international-data-transfers/international-data-transfers-building-trust-delivering-growth-and-firing-up-innovation' },
    ],
  },
  {
    slug: 'gulf-payment-gateways-online-stores',
    title: 'Payment Gateways for Gulf Online Stores',
    seoTitle: 'KNET, mada, QPay and Thawani for Online Stores',
    category: 'E-commerce',
    date: '2026-11-29',
    readTime: 4,
    author: TEAM_AUTHOR,
    heroGradient: 'linear-gradient(135deg, rgba(128,40,255,0.16), rgba(15,23,42,0.5))',
    excerpt: 'Local cards matter in the Gulf. What to know about KNET, mada, QPay, Thawani and UAE options before you plan a checkout.',
    seoDescription: 'Planning a Gulf checkout? Notes on KNET in Kuwait, mada in Saudi Arabia, QPay in Qatar, Thawani in Oman and UAE options, plus what to test before launch.',
    tags: ['Payments', 'E-commerce', 'Gulf'],
    relatedService: { slug: 'ecommerce-development', label: 'E-commerce development' },
    keyPoints: [
      'Choose the gateway from the markets you sell in, not from habit.',
      'Open the merchant account in your company’s name early.',
      'Test refunds and failed payments, not only the happy path.',
    ],
    sections: [
      {
        heading: 'Kuwait and Saudi Arabia',
        paragraph: 'KNET is Kuwait’s domestic card network. In Saudi Arabia the domestic network is mada, and gateways such as Moyasar document mada, Visa, Mastercard, Apple Pay and STC Pay with a test sandbox.',
        bullets: [
          'The Central Bank of Kuwait bars merchants from adding fees for paying by card electronically.',
          'The Saudi Central Bank licenses payment providers and tells the public to deal only with authorised ones.',
        ],
      },
      {
        heading: 'Qatar and Oman',
        paragraph: 'QPay is the online payment gateway for Qatari debit cards, developed by Qatar Central Bank. In Oman, providers licensed by the central bank include Thawani, which offers an e-commerce checkout, and Paymob, which connects to OmanNet.',
        bullets: [
          'Checkout.com’s QPay integration supports automatic capture only, which matters if you want to authorise first and charge later.',
        ],
      },
      {
        heading: 'United Arab Emirates',
        paragraph: 'Stripe lists the UAE as a supported country, which it does not for Saudi Arabia, Qatar, Oman or Kuwait. Jaywan is the UAE’s domestic card scheme, so ask your provider how it handles those cards.',
      },
      {
        heading: 'Before you build',
        paragraph: 'The gateway shapes the checkout, the order records and your accounting.',
        bullets: [
          'Merchant account, documents and approval time',
          'Whether your platform has a maintained plugin or needs an API integration',
          'Webhooks, so an order is not marked paid on the browser’s word',
          'Refunds, partial refunds and daily reconciliation',
          'Arabic checkout text and right-to-left layout if your customers need it',
        ],
      },
    ],
    sources: [
      { label: 'Stripe supported countries', url: 'https://stripe.com/global' },
      { label: 'Moyasar documentation', url: 'https://docs.moyasar.com/' },
      { label: 'Checkout.com: KNET', url: 'https://www.checkout.com/payment-methods/knet' },
      { label: 'Checkout.com: what QPay is', url: 'https://www.checkout.com/payment-methods/qpay' },
      { label: 'Checkout.com: QPay integration', url: 'https://www.checkout.com/docs/payments/add-payment-methods/qpay.md' },
      { label: 'Saudi Central Bank: mada', url: 'https://www.sama.gov.sa/en-us/payment/Pages/mada.aspx' },
      { label: 'Thawani: about and licence', url: 'https://thawani.om/about-us' },
      { label: 'Thawani: payment gateway', url: 'https://thawani.om/payment-gateway' },
      { label: 'Times of Oman: Paymob licence (January 2024)', url: 'https://timesofoman.com/article/140910-paymob-secures-cbos-psp-license' },
      { label: 'Checkout.com: Jaywan', url: 'https://www.checkout.com/newsroom/checkout-com-integrates-jaywan-into-its-uae-acquiring-platform' },
      { label: 'Arab Times: Kuwait card surcharge ban', url: 'https://www.arabtimesonline.com/news/kuwait-prohibits-additional-charges-on-debit-and-credit-card-payments' },
      { label: 'Arab News: Saudi licensed payment providers', url: 'https://www.arabnews.pk/node/2652003/business-economy' },
    ],
  },
  {
    slug: 'uae-e-invoicing-custom-software-2027',
    title: 'UAE E-Invoicing and Your Custom Software',
    seoTitle: 'UAE E-Invoicing 2027 for Custom Systems',
    category: 'Delivery',
    date: '2026-11-29',
    readTime: 4,
    author: TEAM_AUTHOR,
    heroGradient: 'linear-gradient(135deg, rgba(93,224,230,0.2), rgba(15,23,42,0.5))',
    excerpt: 'If your invoices come from an in-house system, plan the integration before your UAE e-invoicing date arrives.',
    seoDescription: 'UAE e-invoicing dates for 2027 and a practical plan for businesses that raise invoices from custom software: data, integration, errors and testing.',
    tags: ['E-invoicing', 'UAE', 'Integration'],
    relatedService: { slug: 'custom-software-development', label: 'Custom software development' },
    keyPoints: [
      'Find your phase from your revenue, then work backwards from the date.',
      'A PDF is not enough: the rules require structured XML.',
      'Check your customer, tax and product data before any code is written.',
    ],
    sections: [
      {
        heading: 'The dates',
        paragraph: 'As reported by KPMG in July 2026. Confirm your own position with your accountant, because phases can change.',
        bullets: [
          'Revenue of AED 50 million or more: the date to appoint an Accredited Service Provider (30 October 2026) has passed; live from 1 January 2027',
          'Revenue below AED 50 million: provider appointed by 31 March 2027, live from 1 July 2027',
          'Government entities: provider appointed by 31 March 2027, live from 1 October 2027',
        ],
      },
      {
        heading: 'What your system has to do',
        paragraph: 'For business-to-business and business-to-government transactions in scope, invoices are exchanged as structured XML through an Accredited Service Provider. Sales to consumers are currently excluded, and there are other exclusions, so check yours first. For a custom system this usually means an integration with the provider you choose.',
        bullets: [
          'Hold complete and consistent customer, tax and product data',
          'Map your invoice fields to what the provider accepts',
          'Record whether each invoice was accepted or rejected, and why',
          'Let a person correct and resend a rejected invoice',
          'Keep the records for as long as the rules require',
        ],
      },
      {
        heading: 'A practical order of work',
        paragraph: 'Choose the provider first, because its interface shapes the build.',
        bullets: [
          'List every place an invoice or credit note is created today',
          'Check the data against the provider’s required fields',
          'Build against the provider’s test environment',
          'Run real examples, including discounts, returns and foreign currency',
          'Agree who watches for rejections after launch',
        ],
      },
    ],
    sources: [
      { label: 'KPMG: UAE phased implementation of e-invoicing', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/07/tnf-uae-phased-implementation-of-e-invoicing-beginning-january-1-2027.html' },
      { label: 'KPMG UAE: e-invoicing scope and exclusions', url: 'https://kpmg.com/ae/en/insights/tax-insights/implementation-of-the-electronic-invoicing-system-in-the-uae.html' },
      { label: 'UAE Ministry of Finance: appointment date moved to 30 October 2026', url: 'https://mof.gov.ae/en/news/ministry-of-finance-announces-targeted-amendments-to-einvoicing-system-decisions/' },
    ],
  },
  {
    slug: 'dedicated-team-vs-fixed-price',
    title: 'Fixed Price, Dedicated Team or Staff Augmentation?',
    seoTitle: 'Fixed Price vs Dedicated Team vs Augmentation',
    category: 'Delivery',
    date: '2026-11-28',
    readTime: 5,
    author: TEAM_AUTHOR,
    heroGradient: 'linear-gradient(135deg, rgba(93,224,230,0.22), rgba(203,108,230,0.18))',
    excerpt: 'How to choose an engagement model based on how settled your scope is, who will manage the work, and who should carry the risk of surprises.',
    seoDescription: 'Fixed price vs dedicated team vs staff augmentation: decision criteria, trade-offs, failure modes and a contract checklist for software buyers.',
    tags: ['Outsourcing', 'Engagement Models', 'Delivery'],
    featured: true,
    relatedService: { slug: 'dedicated-development-teams', label: 'Dedicated development teams' },
    keyPoints: [
      'Choose by scope stability and by who can manage the work day to day.',
      'Fixed price needs acceptance criteria that both sides can test.',
      'Keep code, cloud accounts and documentation under your control in every model.',
    ],
    sections: [
      {
        heading: 'What you are actually choosing',
        paragraph: 'The three common models differ mainly in who manages the work and who absorbs the cost of things nobody knew at the start. Vendors use these labels loosely, so read what the contract says each party must do.',
        bullets: [
          'Fixed price: the supplier agrees to deliver a defined scope for a defined fee, manages the delivery, and handles new requirements through a change process.',
          'Dedicated team: you pay for the time of a stable group of people. You set priorities, and the supplier usually handles staffing and may also provide delivery management.',
          'Staff augmentation: individual specialists join your existing team, follow your process and report to your leads.',
        ],
      },
      {
        heading: 'Questions that decide it',
        paragraph: 'Answer these before you ask anyone for a quote. Honest answers usually point to one model.',
        bullets: [
          'Could you write down what “finished” means well enough for a stranger to test it?',
          'How likely is it that user feedback will change the plan during the build?',
          'Who on your side can answer questions and set priorities every week?',
          'Do you have technical leadership able to review architecture and code?',
          'Is this a one-off deliverable, or a product that will keep changing after launch?',
          'Which matters more right now: a predictable total, or the freedom to change direction?',
        ],
      },
      {
        heading: 'When fixed price works, and how it fails',
        paragraph: 'It suits bounded work with inputs you can inspect: a well-documented integration, a migration with a known inventory, or a first release whose scope has been through proper discovery.',
        paragraphs: [
          'Splitting the work into milestones that each end in something you can run and test, with payment linked to acceptance, reduces your exposure.',
          'The price is only as reliable as the specification behind it. When the specification is vague, the supplier either adds a risk margin you cannot see or recovers the gap later. Watch for these signs of trouble.',
        ],
        bullets: [
          'Arguments over whether a request is a change or was always included.',
          'Tests, documentation and refactoring get squeezed when the estimate turns out too low.',
          'Useful ideas are postponed because every change needs paperwork.',
          'Acceptance drags on because nobody agreed the criteria or the review window.',
        ],
      },
      {
        heading: 'When a dedicated team works, and how it fails',
        paragraph: 'It suits products with a long roadmap, changing priorities or a domain that takes time to learn. The team keeps its context from one release to the next. The trade-off is that the total depends on how long you keep going and how well you steer.',
        bullets: [
          'No product owner is available, so the team guesses or waits.',
          'The backlog runs thin and low-value work fills the sprint.',
          'Status reports describe activity while working software rarely appears.',
          'People are swapped without handover and context is lost.',
          'Only the supplier understands deployment, which makes leaving difficult.',
        ],
      },
      {
        heading: 'When staff augmentation works, and how it fails',
        paragraph: 'It suits a team that already ships and has a specific gap, such as mobile, DevOps or machine learning experience. You keep full control, and with it nearly all the management work.',
        paragraphs: [
          'Before a new person starts, prepare their access, a setup guide that works and a first task small enough to finish quickly. Agree how you will give feedback and what happens if the fit is wrong.',
        ],
        bullets: [
          'Without a clear technical lead, added people increase coordination without adding much output.',
          'Onboarding takes real time from your own engineers.',
          'Specialist knowledge leaves with the contractor unless it is written down and shared.',
          'Employment and tax rules for contract workers differ between countries, so take advice on how the arrangement is classified.',
        ],
      },
      {
        heading: 'Mixing models over a project',
        paragraph: 'You do not have to pick one for the life of a product. A common sequence is a short paid discovery, then a fixed price for a first release that is now well understood, then a dedicated team once real users start shaping the roadmap. Check that your contract lets you move between stages without renegotiating ownership or starting again with new people.',
        paragraphs: [
          'Ask for discovery output you could hand to another supplier: user flows, a prioritised backlog, an architecture outline, known risks and open questions. That keeps your next decision genuinely open and makes competing quotes easier to compare.',
        ],
      },
      {
        heading: 'Checklist before you sign',
        paragraph: 'These points matter under all three models.',
        bullets: [
          'Who owns the code and designs, and at what point ownership transfers.',
          'Source repositories, cloud accounts, domains and app store accounts registered to your organisation.',
          'Acceptance criteria, review periods and how defects found after acceptance are handled.',
          'How scope changes are requested, estimated and approved.',
          'Notice periods, handover duties and the documentation you receive on exit.',
          'Who is assigned, how replacements are approved and how access is removed when someone leaves.',
          'Confidentiality, data protection and any subcontracting.',
          'How often you see working software, and who from your side attends.',
        ],
      },
    ],
  },
  {
    slug: 'private-ai-assistant-company-documents',
    title: 'Preparing a Private AI Assistant for Company Docs',
    seoTitle: 'Private AI Assistant for Company Documents',
    category: 'AI & Automation',
    date: '2026-11-28',
    readTime: 5,
    author: TEAM_AUTHOR,
    heroGradient: 'linear-gradient(135deg, rgba(128,40,255,0.2), rgba(93,224,230,0.18))',
    excerpt: 'What to sort out before building a retrieval-augmented assistant: use case, document quality, permissions, privacy requirements and how you will test answers.',
    seoDescription: 'Preparing a private AI assistant over company documents with retrieval-augmented generation: content audit, access control, privacy and evaluation.',
    tags: ['AI', 'RAG', 'Data Privacy'],
    relatedService: { slug: 'ai-development', label: 'AI development' },
    keyPoints: [
      'Start with real questions, their correct answers and the documents that prove them.',
      'Enforce access rights when content is retrieved, before the model sees it.',
      'Test retrieval and answer quality separately, and repeat after every change.',
    ],
    sections: [
      {
        heading: 'What you are building',
        paragraph: 'Retrieval-augmented generation (RAG) searches your content for passages relevant to a question and gives them to a language model, which writes an answer from them. The model does not need to be retrained on your documents, so you can update the content by updating the index.',
        paragraphs: [
          'That also sets the limit. If the right passage is missing, outdated or never retrieved, a fluent answer can still be wrong.',
          'Before building anything custom, check whether search or assistant features in tools you already use cover the need. Building makes more sense when you need your own permission rules, sources from several systems or control over how answers are tested.',
        ],
      },
      {
        heading: 'Choose a narrow first use case',
        paragraph: 'A focused assistant for one audience is far easier to test than one that is meant to answer anything.',
        bullets: [
          'Name the users, such as support agents, new hires or field engineers.',
          'Collect questions they really ask, with the expected answer and the source document for each.',
          'Include questions the documents cannot answer, so you can check that the assistant says so.',
          'Decide what happens when an answer is wrong, and where a person must confirm it.',
        ],
      },
      {
        heading: 'Audit the documents',
        paragraph: 'Content problems tend to surface as AI problems. Fix them at the source where you can.',
        bullets: [
          'List where content lives and who owns each collection.',
          'Remove or mark duplicates, drafts and superseded versions.',
          'Check text extraction: scanned pages need OCR, and tables, diagrams and multi-column layouts can come out scrambled.',
          'Record useful metadata such as date, status, product, region and language.',
          'Keep out material that should never be searchable, including passwords, keys and unneeded personal data.',
        ],
      },
      {
        heading: 'Decide who may see what',
        paragraph: 'An assistant can expose files that were technically accessible but practically hidden. Review sharing settings before indexing.',
        bullets: [
          'Filter search results by the permissions of the person asking, before any text reaches the model.',
          'Do not rely on a prompt instruction to keep restricted content secret.',
          'Plan how permission changes and deletions reach the index, and how quickly they must.',
          'Treat logs, caches and conversation history as sensitive, because they can contain document text.',
        ],
      },
      {
        heading: 'Define what private means',
        paragraph: 'It may mean a hosted model under suitable contract terms, a model service inside your own cloud account, or a model you run yourself. Control and operating effort differ a great deal between these.',
        bullets: [
          'Check whether prompts and outputs are stored, for how long, and whether they may be used for training.',
          'Confirm where data is processed and which subprocessors are involved.',
          'Protect the search index and embeddings as carefully as the original files.',
          'Ask your legal or security owner which regulations and customer commitments apply.',
        ],
      },
      {
        heading: 'Plan retrieval and answers',
        paragraph: 'Much of the quality work happens before the model is called.',
        paragraphs: [
          'Record which passages were retrieved for each answer. When something goes wrong, that record shows whether to fix the content, the search settings or the instructions given to the model.',
        ],
        bullets: [
          'Split documents along their structure, keeping headings and context with each passage.',
          'Consider combining keyword and semantic search, which helps with part numbers, names and acronyms.',
          'Show citations that open the source, so users can verify an answer.',
          'Let the assistant say it could not find an answer.',
          'Send counting, totals and live records to a database query or an API, since passage search handles them poorly.',
        ],
      },
      {
        heading: 'Treat documents as untrusted input',
        paragraph: 'Text inside a file, email or web page can contain instructions aimed at the model. This is known as indirect prompt injection, and you should not assume any filter stops it completely.',
        bullets: [
          'Give the assistant the least access it needs, and start read-only.',
          'Require human approval for actions that send, change or delete anything.',
          'Handle model output safely, including links and images that could carry data outside your systems.',
          'Control who can add or edit indexed sources, because those people influence what the assistant says.',
          'Add hostile examples to your test set, such as a document that tells the assistant to ignore its instructions.',
        ],
      },
      {
        heading: 'Readiness checklist',
        paragraph: 'Before development starts, you should be able to tick these off or name who will.',
        bullets: [
          'One use case, with an accountable owner.',
          'A test set of questions and reference answers reviewed by subject experts.',
          'A content inventory with owners and an update routine.',
          'Written access, retention and hosting requirements.',
          'Measures for whether the right passage was found and whether the answer is supported by it.',
          'A way for users to report bad answers, and someone who reviews the reports.',
          'A plan to rerun tests when the model, prompt, search settings or content change.',
          'An owner for running costs, monitoring and model version retirements after launch.',
        ],
      },
    ],
  },
  {
    slug: 'flutter-vs-react-native-startup-mvp',
    title: 'Flutter vs React Native for a Startup MVP',
    category: 'Mobile',
    date: '2026-11-28',
    readTime: 5,
    author: TEAM_AUTHOR,
    heroGradient: 'linear-gradient(135deg, rgba(93,224,230,0.24), rgba(15,23,42,0.55))',
    excerpt: 'Both can carry a first release. Your team, your hardest device feature and your plans for the web should settle the choice.',
    seoDescription: 'Flutter or React Native for your MVP? Compare rendering, team skills, native features, web plans and common failure modes before you commit.',
    tags: ['Flutter', 'React Native', 'MVP'],
    relatedService: { slug: 'mobile-app-development', label: 'Mobile app development' },
    keyPoints: [
      'Weigh the skills of the people who will maintain the app heavily.',
      'Prototype your riskiest device feature on real phones before committing.',
      'Neither framework removes the need to test and release on both platforms.',
    ],
    sections: [
      {
        heading: 'Start with the product',
        paragraph: 'An MVP exists to learn whether people want something. For forms, lists, accounts, payments and notifications, either framework is usually capable enough. The choice starts to matter at the edges: unusual hardware, heavy custom graphics, existing code and the people available to build it.',
        bullets: [
          'Which platforms must the first release support?',
          'What is the one feature that would sink the product if it performed badly?',
          'Is there already a web app, design system or native app to work with?',
          'Who will maintain this after the first release?',
        ],
      },
      {
        heading: 'How they differ in practice',
        paragraph: 'Flutter uses the Dart language and draws its interface with its own rendering engine. React Native uses JavaScript or TypeScript with React and renders through the native views of each platform.',
        bullets: [
          'Flutter gives close control over appearance and tends to look consistent across devices.',
          'React Native tends to pick up platform behaviour and styling more naturally, so check both iOS and Android for visual differences.',
          'When Apple or Google restyles system controls, a framework that draws its own widgets has to update its versions to match.',
          'Both offer fast reload during development and can call native Swift or Kotlin code when needed.',
        ],
      },
      {
        heading: 'Team and ecosystem',
        paragraph: 'A team that already writes React and TypeScript can usually become productive in React Native sooner, and may share types, validation and business logic with the web app. Expect to share less of the interface than you first hope. A team starting fresh, or already comfortable with Dart, may prefer the integrated widget set and tooling that Flutter provides.',
        paragraphs: [
          'For React Native, the project documentation recommends starting with a framework such as Expo. Recent React Native releases run only on the New Architecture, so confirm that every library you plan to use supports it.',
          'Whichever you pick, check who you could realistically hire or contract to maintain the app a year from now.',
        ],
      },
      {
        heading: 'Test your hardest feature first',
        paragraph: 'Build a small throwaway prototype of the riskiest part and run it on real devices, including a modest Android phone. A simulator will not reveal everything.',
        paragraphs: [
          'Set a time limit and decide in advance what counts as a pass, such as smooth scrolling on your weakest target phone or reliable reconnection after the app has been in the background. Candidates for this kind of test include the following.',
        ],
        bullets: [
          'Bluetooth, NFC, background location, audio or video processing and other hardware access.',
          'Third-party SDKs for payments, identity, maps or analytics: look for a maintained package, ideally from the vendor.',
          'Offline use and syncing, which is mostly your own design work in either framework.',
          'Home screen widgets, watch apps and system extensions, which generally need native code.',
        ],
      },
      {
        heading: 'Web, updates and releases',
        paragraph: 'Both ecosystems can target the web, with limits. If public pages need to rank in search or load quickly for first-time visitors, plan a separate web front end. Flutter on the web is better suited to app-like screens than to content pages.',
        paragraphs: [
          'Plan your API for old clients too. People update apps at their own pace, so earlier versions will keep calling your server after you release a new one.',
        ],
        bullets: [
          'Over-the-air updates for the JavaScript part of a React Native app are well established through services such as Expo’s EAS Update; for Flutter the options are fewer and third-party, such as Shorebird.',
          'App store rules limit what may be changed without review, whichever tool you use.',
          'Building for iOS requires Apple tooling on macOS, either on your own machines or through a cloud build service.',
          'Open developer accounts early and check current review and testing requirements.',
        ],
      },
      {
        heading: 'Failure modes to avoid',
        paragraph: 'Early mobile projects can run into trouble for reasons that have little to do with the framework.',
        bullets: [
          'Depending on an abandoned package for a core feature.',
          'Assuming one codebase means testing only one platform.',
          'Putting business rules in the app that should be enforced on the server.',
          'Shipping secrets inside the app, where they can be extracted.',
          'Postponing framework upgrades until they become a project of their own.',
          'Leaving no way to tell users on old versions to update.',
          'Leaving accessibility until the end instead of testing early with VoiceOver and TalkBack.',
        ],
      },
      {
        heading: 'Decision checklist',
        paragraph: 'Lean towards React Native if your team knows React or shares logic with a React web product. Lean towards Flutter if a highly customised, consistent interface matters most and the team is happy with Dart. Consider native development if the product is built around deep operating system features, and a responsive web app if you do not yet need the app stores.',
        bullets: [
          'The riskiest feature works in a prototype on real devices.',
          'Every essential dependency is maintained and compatible with current versions.',
          'Someone owns iOS and Android releases, signing credentials and store listings.',
          'Crash reporting and basic product analytics are in the first release.',
          'You have written down why you chose, and what would make you revisit it.',
        ],
      },
    ],
  },
  {
    slug: 'shipping-b2b-saas-platforms',
    title: 'Shipping B2B SaaS Platforms Without Drama',
    category: 'Delivery',
    date: '2026-11-04',
    readTime: 7,
    author: TEAM_AUTHOR,
    heroGradient: 'linear-gradient(135deg, rgba(93,224,230,0.2), rgba(128,40,255,0.16))',
    excerpt: 'A 90-day implementation plan to move from slideware to a stable B2B SaaS platform in production—without burning out your team.',
    seoDescription: '90-day implementation plan for launching B2B SaaS platforms: architecture decisions, testing strategy, and delivery rituals that keep launches calm.',
    tags: ['Architecture', 'Delivery', 'B2B SaaS'],
    relatedService: { slug: 'custom-software-development', label: 'Custom software development' },
    keyPoints: [
      'Lock core architecture and integration boundaries before sprinting on UI polish.',
      'Invest early in automated tests and observability so go‑live is a non-event.',
      'Run weekly release reviews to keep scope realistic and leaders informed.',
    ],
    sections: [
      {
        heading: 'What “healthy” looks like in 90 days',
        paragraph: 'You do not need ten parallel workstreams—you need a clear path from design to a stable, monitored production release.',
        bullets: [
          'Define the slices you will ship: MVP, internal beta, and first external customer cohort.',
          'Agree early on non‑negotiables: security, compliance, uptime targets, and support expectations.',
          'Measure leading indicators: build health, release frequency, and defect trends—not just feature count.',
        ],
      },
      {
        heading: 'Technical groundwork you should not skip',
        paragraph: 'It is easier to add features than to fix a shaky foundation mid‑launch.',
        bullets: [
          'Choose a clear system architecture and document how services communicate.',
          'Set up CI/CD, automated tests, and basic observability before your first pilot users.',
          'Keep environments simple: dev, staging, and production with clear promotion rules.',
        ],
      },
      {
        heading: 'Rituals that keep launches calm',
        paragraph: 'Process is only useful if it reduces risk and noise for your team.',
        bullets: [
          'Run short technical design reviews before work starts on complex features.',
          'Hold weekly release planning to align engineering, product, and customer teams.',
          'After each milestone, run a blameless retro and feed fixes back into your playbook.',
        ],
      },
    ],
  },
  {
    slug: 'ai-content-operations',
    relatedService: { slug: 'ai-development', label: 'AI development' },
    title: 'AI Content Ops Without Losing Your Voice',
    category: 'AI & Automation',
    date: '2026-10-08',
    readTime: 6,
    author: TEAM_AUTHOR,
    heroGradient: 'linear-gradient(135deg, rgba(128,40,255,0.18), rgba(203,108,230,0.15))',
    excerpt: 'How to use AI for outlines, sourcing, and QA—while keeping a human POV that builds trust.',
    seoDescription: 'AI content operations playbook: prompts, sourcing guardrails, human review, and QA checks that keep brand voice intact.',
    tags: ['AI', 'Content Ops', 'Automation'],
    keyPoints: [
      'Use AI for structure and research synthesis, not for final claims.',
      'Bake in a factuality and originality checklist before publishing.',
      'Keep a shared voice guide with do/do-not phrases and tone sliders.',
    ],
    sections: [
      {
        heading: 'Where AI shines',
        paragraph: 'AI is great at speed, but it still needs constraints to stay trustworthy.',
        bullets: [
          'Draft angle options and outlines from problem statements, not keywords.',
          'Summarize source docs and interviews; keep citations linked for editors.',
          'Generate visual prompts for designers so every post leaves with a hero graphic.',
        ],
      },
      {
        heading: 'Guardrails that protect your brand',
        paragraph: 'Quality drifts without repeatable checks. Standardize review steps.',
        bullets: [
          'Voice checklist: tone sliders, banned phrases, and audience assumptions.',
          'Fact QA: require 3 sources for any stat and flag years to keep data fresh.',
          'Compliance: pre-approved language for industries like finance or health.',
        ],
      },
      {
        heading: 'Measuring output that matters',
        paragraph: 'Vanity metrics are easy; track signals that predict pipeline.',
        bullets: [
          'Time-to-first-draft and edit cycles per post to see where teams get stuck.',
          'Organic entrances per article within 30 days (shows topic-fit).',
          'Assisted conversions from posts using last-touch plus linear models.',
        ],
      },
    ],
  },
  {
    slug: 'landing-page-conversion-science',
    title: 'Landing Pages That Convert and Rank',
    category: 'CRO/UX',
    date: '2026-09-16',
    readTime: 5,
    author: TEAM_AUTHOR,
    heroGradient: 'linear-gradient(135deg, rgba(244,244,255,0.9), rgba(93,224,230,0.18))',
    excerpt: 'Blend CRO patterns with SEO hygiene so your paid and organic traffic lands on the same high-performing experience.',
    seoDescription: 'CRO + SEO landing page checklist: speed, scannable structure, intent-matched CTAs, proof blocks, and internal links.',
    tags: ['CRO', 'UX', 'SEO'],
    keyPoints: [
      'Build one hero, three proof points, one CTA above the fold—no carousels.',
      'Use intent-matched CTAs per section: demo, calculator, or case study.',
      'Pair every landing page with an internal link cluster from relevant blog posts.',
    ],
    sections: [
      {
        heading: 'Above-the-fold rules',
        paragraph: 'People decide in 5 seconds if they will scroll. Make it effortless.',
        bullets: [
          'Single headline that names the audience and the outcome.',
          'One CTA primary, one secondary; both visible without scrolling.',
          'Trust row with 3–5 recognizable logos or short proof statements.',
        ],
      },
      {
        heading: 'Middle-of-page clarity',
        paragraph: 'Validate the promise with crisp, visual proof.',
        bullets: [
          'Show the workflow in 3 steps using screenshots or a short looped video.',
          'Add a mini case study with baseline → intervention → result.',
          'Insert FAQ schema covering objections like security, migration, and ROI.',
        ],
      },
      {
        heading: 'SEO + CRO pairing',
        paragraph: 'Traffic without conversion is waste; conversion without traffic is invisible.',
        bullets: [
          'Optimize headings for intent keywords; keep URLs short and readable.',
          'Use internal links from related articles and product pages.',
          'Track heatmaps and scroll depth to spot friction before running A/B tests.',
        ],
      },
    ],
  },
  {
    slug: 'analytics-that-drive-revenue',
    title: 'Analytics That Actually Change Revenue',
    category: 'Data',
    date: '2026-08-27',
    readTime: 5,
    author: TEAM_AUTHOR,
    heroGradient: 'linear-gradient(135deg, rgba(15,23,42,0.85), rgba(203,108,230,0.16))',
    excerpt: 'Set up product and marketing analytics that give weekly, actionable insights—not bloated dashboards.',
    seoDescription: 'Practical analytics stack for marketing and product: events, conversions, attribution, and weekly rituals that improve revenue.',
    tags: ['Analytics', 'Attribution', 'Growth'],
    keyPoints: [
      'Measure leading indicators weekly: activation, retained usage, and content entrances.',
      'Use lightweight dashboards with 8–10 tiles instead of 40 charts.',
      'Pair quant data with monthly user calls to keep context.',
    ],
    sections: [
      {
        heading: 'Events that matter',
        paragraph: 'Instrument only the events that map to activation, retention, and revenue.',
        bullets: [
          'Activation: first key action completed (e.g., first integration connected).',
          'Engagement: weekly active usage of the core feature, not logins.',
          'Revenue: conversion by channel with last-touch and data-driven attribution.',
        ],
      },
      {
        heading: 'Stack that scales',
        paragraph: 'You can stay nimble without enterprise tooling.',
        bullets: [
          'Use CDP or tag manager to keep schemas clean; enforce naming conventions.',
          'Create weekly snapshots of KPIs to spot drift early.',
          'Automate alerts for anomalies in signups, demo requests, and churn.',
        ],
      },
      {
        heading: 'Rituals for action',
        paragraph: 'Data gets used when it is part of a meeting, not a dashboard.',
        bullets: [
          'Weekly growth standup: wins, blockers, and one experiment to ship.',
          'Monthly research call highlights to pair with quantitative trends.',
          'Quarterly metrics review to retire KPIs that no longer predict revenue.',
        ],
      },
    ],
  },
  {
    slug: 'paid-ads-and-seo',
    title: 'When Paid Ads and SEO Should Work Together',
    category: 'Growth',
    date: '2026-08-11',
    readTime: 6,
    author: TEAM_AUTHOR,
    heroGradient: 'linear-gradient(135deg, rgba(93,224,230,0.2), rgba(15,23,42,0.9))',
    excerpt: 'Use paid to validate messaging and keywords, then let SEO compound with confidence.',
    seoDescription: 'Framework to align paid ads and SEO: validate messaging, share learnings, build retargeting, and invest where CAC drops.',
    tags: ['Paid Media', 'SEO', 'Growth Strategy'],
    keyPoints: [
      'Use paid search to test SERP messaging and headlines before scaling content.',
      'Retarget organic visitors with product proof instead of generic ads.',
      'Share winning CTAs and angles between channels every two weeks.',
    ],
    sections: [
      {
        heading: 'Validation loop',
        paragraph: 'Stop guessing which angles work. Paid is your lab; organic is your factory.',
        bullets: [
          'Run small-budget search ads on target keywords to test titles and CTAs.',
          'Feed winning angles into your blog briefs and landing page copy.',
          'Kill angles that do not convert within 200–300 clicks.',
        ],
      },
      {
        heading: 'Shared playbooks',
        paragraph: 'Both channels benefit when you reduce silos.',
        bullets: [
          'Sync search term reports with SEO keyword research monthly.',
          'Use paid heatmaps and scroll maps to refine organic pages.',
          'Retarget high-intent organic visitors with social proof ads, not discounts.',
        ],
      },
      {
        heading: 'Budget signals',
        paragraph: 'Invest where CAC trends down and intent trends up.',
        bullets: [
          'Track blended CAC by intent bucket, not by channel alone.',
          'Move spend toward queries where organic rankings are rising.',
          'Pause bids where content ranks top 3 and conversion rates are stable.',
        ],
      },
    ],
  },
  {
    slug: 'founder-led-content',
    title: 'Founder-Led Content That Builds Trust',
    category: 'Brand',
    date: '2026-07-23',
    readTime: 4,
    author: TEAM_AUTHOR,
    heroGradient: 'linear-gradient(135deg, rgba(247,248,255,0.95), rgba(203,108,230,0.18))',
    excerpt: 'Turn founder knowledge into repeatable stories that rank, resonate, and convert.',
    seoDescription: 'Founder-led content framework: narratives, proof, formats, and distribution that earn trust and rankings.',
    tags: ['Brand', 'Content', 'Leadership'],
    keyPoints: [
      'Anchor stories in real customer moments, not company-first messaging.',
      'Use repeatable formats: teardown, “we tried this”, and customer spotlight.',
      'Record once, publish everywhere with lightweight editing workflows.',
    ],
    sections: [
      {
        heading: 'Narratives that stick',
        paragraph: 'Great founder content is specific, vulnerable, and useful.',
        bullets: [
          'Tell one story per post: the problem, the failed attempt, the better path.',
          'Include numbers and screenshots to ground the narrative.',
          'End with a takeaway the reader can apply immediately.',
        ],
      },
      {
        heading: 'Formats that scale',
        paragraph: 'Reduce friction so the founder shows up often.',
        bullets: [
          'Record 20-minute calls and turn them into articles, clips, and slides.',
          'Use a consistent outline so editors can polish fast.',
          'Publish to LinkedIn, newsletter, and blog with channel-specific hooks.',
        ],
      },
      {
        heading: 'Proof and distribution',
        paragraph: 'Trust grows when content is backed by real outcomes.',
        bullets: [
          'Add mini-case studies with timelines and metrics.',
          'Link to product pages where the story resolves with your solution.',
          'Engage in comments for 48 hours after publishing to keep momentum.',
        ],
      },
    ],
  },
];
