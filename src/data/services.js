// Single source of truth for the /services hub, the service pages, their metadata
// and their sitemap entries. Plain data with no imports, so scripts can read it too.
// The FAQ answers here are shown on the page and repeated word for word in FAQPage JSON-LD.
// Bump `updated` when the copy of a service changes.

// How every engagement runs. `noteKey` picks the service-specific line shown under a step.
export const engagementSteps = [
  {
    title: 'Free 30-minute discovery call',
    text: 'We talk through your goals, constraints and what already exists.',
  },
  {
    title: 'Proposal',
    text: 'You get a proposal covering scope, timeline and investment.',
  },
  {
    title: 'Paid discovery phase, 1–2 weeks',
    text: 'Requirements are finalized before design and development begin.',
    noteKey: 'discovery',
  },
  {
    title: 'Design and development in 2-week sprints',
    text: 'Every sprint ends with a demo of the work.',
    noteKey: 'build',
  },
  {
    title: 'After launch',
    text: 'Flexible support packages cover bug fixes, security updates, performance monitoring and feature enhancements, with a monthly retainer option. We also provide documentation and knowledge transfer for in-house teams.',
  },
];

export const communicationSummary =
  'We fit into your existing workflow, for example Slack for daily messages. You have a named point of contact, a shared task board, weekly video check-ins, a demo every two weeks and agreed overlapping hours.';

export const services = [
  {
    slug: 'custom-software-development',
    name: 'Custom software development',
    metaTitle: 'Custom Software Development Services',
    metaDescription:
      'Custom software development for web apps, SaaS platforms and internal systems: what you get, how projects run and what to prepare before you start.',
    updated: '2026-11-28',
    summary: 'Web applications, SaaS platforms and internal business systems built around how your organization works.',
    intro:
      'Custom software makes sense when off-the-shelf tools stop fitting your workflow, or when the product itself is what you sell. We design and build web applications, SaaS platforms and enterprise systems.',
    audience: [
      'Founders turning a product idea into a first release that real customers can use.',
      'Operations teams running a core process on spreadsheets, email and manual re-entry.',
      'Established companies that need an ERP, CRM or other internal system that follows their own rules.',
      'Engineering leaders whose roadmap is larger than their current team can cover.',
    ],
    problems: [
      {
        title: 'Tools that almost fit',
        text: 'Workarounds pile up around a packaged product until staff spend their time maintaining them.',
      },
      {
        title: 'Data in too many places',
        text: 'People copy records between systems, totals disagree and nobody is sure which version is current.',
      },
      {
        title: 'Software that is risky to change',
        text: 'Small updates break unrelated features because there are no tests and the structure was never written down.',
      },
    ],
    deliverables: [
      'A technical specification explaining what will be built and how the parts connect',
      'Interface designs, then working software that grows sprint by sprint',
      'APIs and integrations with the systems you already run',
      'Automated tests, a CI/CD pipeline and user acceptance testing support',
      'Documentation and knowledge transfer for your in-house team',
    ],
    tradeoffs: [
      {
        title: 'Build or buy',
        text: 'If a packaged product covers the need with light configuration, buying it is usually the cheaper path. Build when the process sets you apart, when licenses and workarounds cost more than solving the problem properly, or when integration is the real work.',
      },
      {
        title: 'One application or microservices',
        text: 'A single, well-structured application is quicker to build and easier to operate for most first releases. Splitting it pays off when separate teams must release independently or parts of the system scale very differently.',
      },
      {
        title: 'Replace everything or one piece at a time',
        text: 'A full rewrite delays every benefit until the end. Replacing one workflow at a time returns value sooner, at the price of running old and new side by side for a while.',
      },
    ],
    prepare: [
      'Who will use the system and the main tasks they must complete',
      'The systems it has to connect to, and whether each offers an API',
      'Sample data with anything sensitive removed',
      'Compliance or hosting rules you already work under',
      'One person who can settle scope questions during sprints',
    ],
    engagement: {
      discovery: 'Here we settle user roles, the data model, integrations and where the first release stops.',
      build: 'Demos show working screens and flows, so you can reorder priorities before the next sprint.',
      model:
        'A Fixed Price Project suits a well-defined scope. If you expect to learn as you go, a Dedicated Team leaves more room to change direction.',
    },
    technologies: [
      'React.js', 'Next.js', 'Vue.js', 'TypeScript', 'Node.js', 'NestJS', 'Python', 'Django',
      'Laravel', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'GraphQL', 'Docker',
    ],
    faqs: [
      {
        question: 'How long does a custom software project take?',
        answer:
          'As a rough guide, a focused MVP takes 8–12 weeks, and larger builds with complex integrations take 4–6 months or more. The proposal sets out a timeline and the discovery phase refines it.',
      },
      {
        question: 'What should go into the first release?',
        answer:
          'The smallest set of features that lets a real user finish a real task from start to end. Reporting, admin conveniences and rare edge cases can usually follow, unless the business cannot operate legally or safely without them.',
      },
      {
        question: 'Do we need a written specification before the first call?',
        answer:
          'No. A clear description of the problem, the users and the systems involved is enough to start. Detailed requirements are finalized during the paid discovery phase.',
      },
      {
        question: 'Can you work with our existing system instead of replacing it?',
        answer:
          'Yes, integrating and modernizing legacy systems is part of what we do. Whether to extend or replace depends on how the current system is structured, whether it can be tested safely and whether its data can be reached reliably.',
      },
      {
        question: 'What if requirements change during development?',
        answer:
          'Priorities can be reordered between 2-week sprints. A change that adds scope can affect timeline or cost, so discuss that before the work starts.',
      },
    ],
    related: ['app-rescue-and-code-audit', 'spreadsheet-and-access-replacement', 'cloud-devops'],
  },
  {
    slug: 'ai-development',
    name: 'AI and machine learning development',
    metaTitle: 'AI Development: RAG Chatbots & LLM Integration',
    metaDescription:
      'AI and machine learning development: LLM integrations, retrieval assistants and predictive models, with the trade-offs to weigh before you build.',
    updated: '2026-11-28',
    summary: 'LLM integrations, retrieval-augmented assistants, predictive analytics and automated AI pipelines.',
    intro:
      'Useful AI work starts from a specific task or decision and the data behind it. We build predictive models, custom large language model (LLM) integrations, retrieval-augmented (RAG) assistants and automated pipelines inside the software your people use.',
    audience: [
      'Product teams adding an assistant, search or summaries to an existing application.',
      'Operations teams spending hours reading, sorting or retyping documents and messages.',
      'Companies with historical data they want to use for forecasting.',
      'Leaders with a promising prototype that is not yet reliable enough for customers.',
    ],
    focus: {
      heading: 'RAG chatbots over your own documents',
      paragraphs: [
        'A retrieval-augmented (RAG) chatbot looks up relevant passages in your documents before it answers, so replies can reflect your policies and products and point to where they came from.',
        'Much of the early work is in the content: choosing which sources can be trusted, removing outdated copies and making sure people only retrieve documents they are allowed to see. Test it with real questions, including ones it should decline to answer.',
      ],
      link: {
        href: '/blog/private-ai-assistant-company-documents',
        label: 'What to prepare before building a private AI assistant',
      },
    },
    problems: [
      {
        title: 'Demos that fail on real input',
        text: 'A prompt that works on five examples breaks on the sixth because nobody measured it.',
      },
      {
        title: 'Answers without a source',
        text: 'A general model does not know your policies or products and can state something wrong with confidence.',
      },
      {
        title: 'Experiments that never ship',
        text: 'A good result sits in a notebook with no pipeline, monitoring or place in the product.',
      },
    ],
    deliverables: [
      'LLM integrations, retrieval-augmented (RAG) assistants or predictive models built into your application',
      'Automated AI and data pipelines',
      'A detailed technical specification for fixed-price work',
      'Documentation and knowledge transfer for your in-house team',
    ],
    tradeoffs: [
      {
        title: 'Hosted model or your own',
        text: 'A hosted service such as the OpenAI API lets you test quickly with little infrastructure. Hosting a model yourself gives more control over where data goes, but adds engineering and running work. Settle your data rules before choosing.',
      },
      {
        title: 'Retrieval or fine-tuning',
        text: 'When answers depend on documents that change, retrieval is usually the better first step: update the document and the answer can follow. Fine-tuning suits consistent format or behavior more than fresh facts.',
      },
      {
        title: 'Automate or assist',
        text: 'Where a wrong output is costly, keep a person approving the result. Full automation fits work that is easy to check or cheap to correct.',
      },
    ],
    prepare: [
      'One task you want improved, and how it is done today',
      'Representative examples, including awkward ones, with sensitive details removed',
      'What a wrong answer would cost, and who would notice',
      'Rules on where your data may be processed',
    ],
    engagement: {
      discovery: 'Here we settle the task, the data available and what a good result looks like.',
      build: 'Demos are the time to try your own examples against the feature, so weak spots surface early.',
      model: 'AI results are uncertain at the outset, so a narrow first milestone is wiser than a large fixed scope.',
    },
    technologies: [
      'Python', 'TensorFlow', 'PyTorch', 'OpenAI APIs', 'Node.js', 'PostgreSQL', 'Redis',
      'Docker', 'AWS', 'Azure', 'GCP',
    ],
    faqs: [
      {
        question: 'Do we need a large dataset?',
        answer:
          'It depends on the approach. An assistant built on an existing language model can start with your documents and a set of test questions. Training a predictive model needs enough past examples with known outcomes, which should be confirmed before you commit to building.',
      },
      {
        question: 'How do you stop a chatbot from making things up?',
        answer:
          'No method removes the risk completely. It can be reduced by grounding answers in your documents, showing sources, letting the system say it does not know, testing against known questions and routing sensitive cases to a person.',
      },
      {
        question: 'Is AI the right tool for our problem?',
        answer:
          'Not always. If the rules are clear and stable, ordinary code is cheaper to run and easier to test. AI earns its place where input is messy, such as free text, or where patterns in past data predict something useful.',
      },
      {
        question: 'What happens to our data?',
        answer:
          'That has to be decided for each project. Bring your legal and contractual restrictions to the discovery call, because they affect which model providers and hosting options are acceptable.',
      },
      {
        question: 'What costs continue after launch?',
        answer:
          'Hosted models usually charge by usage, and any model needs monitoring and periodic retesting as inputs change. Estimate expected volume early so running costs are part of the decision.',
      },
    ],
    related: ['custom-software-development', 'cloud-devops', 'mobile-app-development'],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile app development for iOS and Android',
    metaTitle: 'Mobile App Development: iOS & Android',
    metaDescription:
      'iOS and Android app development with React Native, Flutter, Swift or Kotlin. Compare approaches, see what is delivered and what to prepare.',
    updated: '2026-11-28',
    summary: 'iOS and Android apps with React Native, Flutter, Swift or Kotlin, plus the backend behind them.',
    intro:
      'We build iOS and Android apps with React Native or Flutter, or natively in Swift and Kotlin, together with the backend and APIs behind them.',
    audience: [
      'Startups testing a mobile-first product with early users.',
      'Businesses with a web platform whose customers expect an app.',
      'Field, delivery and operations teams who record work away from a desk.',
      'Owners of an older app that is slow, hard to update or behind current operating systems.',
    ],
    problems: [
      {
        title: 'Two apps drifting apart',
        text: 'Separate iOS and Android codebases collect different features and different bugs.',
      },
      {
        title: 'Work lost on weak connections',
        text: 'Forms fail when the signal drops, and people go back to paper or memory.',
      },
      {
        title: 'Updates that stall',
        text: 'Without a repeatable build and test routine, every release becomes a small project of its own.',
      },
    ],
    deliverables: [
      'User flows and interface designs for the screens that matter most',
      'A working app for iOS, Android or both, reviewed in sprint demos',
      'The backend services, APIs, sign-in and database the app depends on',
      'QA and user acceptance testing support',
      'Documentation and knowledge transfer so your developers can pick up the code',
    ],
    tradeoffs: [
      {
        title: 'Cross-platform or native',
        text: 'React Native and Flutter share most code between platforms, which suits many business apps. Native Swift and Kotlin make sense when the app leans heavily on device hardware, demanding graphics or the newest platform features.',
      },
      {
        title: 'App or responsive website',
        text: 'If people use it rarely and arrive from a link or search, a web application is often enough. An app justifies its upkeep when use is frequent or depends on notifications, camera, location or offline work.',
      },
      {
        title: 'How much works offline',
        text: 'Offline support needs rules for syncing and for two people editing the same record. Decide early which actions must work without a connection.',
      },
    ],
    prepare: [
      'Who uses the app, where they are and how often',
      'The platforms and oldest devices you need to support',
      'Apple and Google developer accounts, ideally registered to your own organization',
      'Existing APIs, designs and brand guidelines',
    ],
    engagement: {
      discovery: 'Here we map the main user journeys, choose cross-platform or native, and list device, offline and app store requirements.',
      build: 'Demos let you judge real flows early instead of relying on static mock-ups.',
      model: 'A first release with a clear feature list fits a Fixed Price Project. Ongoing product work fits a Dedicated Team.',
    },
    technologies: [
      'React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Node.js', 'PostgreSQL', 'MongoDB', 'Figma',
    ],
    faqs: [
      {
        question: 'Should we launch on iOS and Android at the same time?',
        answer:
          'If your users are split between them, a cross-platform build covers both from one codebase. If nearly all of them use one platform, starting there narrows testing and gets feedback sooner.',
      },
      {
        question: 'How long does a mobile MVP take?',
        answer:
          'As a rough guide, a focused MVP takes 8–12 weeks, and larger builds with complex integrations take 4–6 months or more. Apple and Google control store review times, so leave room for them in your launch plan.',
      },
      {
        question: 'What is needed to assess an existing app?',
        answer:
          'The source code, build instructions, access to the store accounts and backend, and a list of known problems. With those, you can weigh repairing it, upgrading it in stages or rebuilding it.',
      },
      {
        question: 'What should we plan for app store submission?',
        answer:
          'Agree in the proposal who submits. Register the developer accounts to your organization, prepare the privacy details and screenshots the stores ask for, and expect that a reviewer may request changes before approval.',
      },
      {
        question: 'What maintenance does an app need?',
        answer:
          'Both platforms change every year, and libraries need security fixes. Support packages after launch cover bug fixes, security updates, performance monitoring and feature enhancements.',
      },
    ],
    related: ['custom-software-development', 'ai-development', 'cloud-devops'],
  },
  {
    slug: 'cloud-devops',
    name: 'Cloud, DevOps and legacy modernization',
    metaTitle: 'Cloud, DevOps & Legacy Modernization',
    metaDescription:
      'Cloud migration, DevOps and legacy modernization on AWS, Azure and GCP: infrastructure as code, CI/CD, and the trade-offs to weigh first.',
    updated: '2026-11-28',
    summary: 'Cloud-native architecture on AWS, Azure and GCP, legacy modernization, infrastructure as code and CI/CD.',
    intro:
      'A cloud move is worth making when it solves a real problem, such as aging servers, risky releases, scaling limits or unexplained cost. We design cloud-native architectures on AWS, Azure and GCP, modernize legacy systems, and set up infrastructure as code, containers and CI/CD pipelines.',
    audience: [
      'Companies running business-critical software on aging servers.',
      'Engineering teams that deploy by hand and dread release day.',
      'Products whose cloud bill grows faster than their usage.',
      'Organizations planning a move to microservices or DevOps practices.',
    ],
    problems: [
      {
        title: 'Fragile releases',
        text: 'Deployment depends on one person remembering the steps in the right order.',
      },
      {
        title: 'Environments that differ',
        text: 'Something passes testing and fails in production because the two were configured by hand.',
      },
      {
        title: 'Spending nobody can explain',
        text: 'Oversized or forgotten resources run all month with no clear owner or purpose.',
      },
    ],
    deliverables: [
      'Migration of legacy systems to cloud-native architecture',
      'Cloud architecture with auto-scaling where the workload calls for it',
      'Infrastructure as code, so environments can be reviewed and rebuilt',
      'CI/CD pipelines, containerization and, where justified, Kubernetes',
      'Observability, cost optimization, documentation and knowledge transfer',
    ],
    tradeoffs: [
      {
        title: 'Move as it is or redesign',
        text: 'Moving a system unchanged is quicker and less risky, but keeps its limits and can cost more to run. Redesigning brings more benefit and takes longer. A common route is to move first, then improve the parts that hurt.',
      },
      {
        title: 'Kubernetes or something simpler',
        text: 'Kubernetes helps when many services need consistent deployment and scaling. For one or two services, a managed platform or plain containers usually means less to operate.',
      },
      {
        title: 'Managed services or portability',
        text: 'Managed databases and queues cut operational work but tie you more closely to one provider. Choose deliberately, component by component.',
      },
    ],
    prepare: [
      'A list of applications, databases and servers, even if incomplete',
      'Recent hosting bills and known performance or reliability problems',
      'How much downtime is acceptable at cutover, and when your quiet periods fall',
      'Data location, audit and security requirements',
    ],
    engagement: {
      discovery: 'Here we list systems and dependencies, rank the risks and agree the order of migration.',
      build: 'Work moves in slices, aiming for something testable each sprint instead of one large switch at the end.',
      model: 'A well-scoped migration can be a Fixed Price Project. Staff Augmentation fits when your own team needs DevOps expertise alongside it.',
    },
    technologies: [
      'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'PostgreSQL', 'Redis',
    ],
    faqs: [
      {
        question: 'Which cloud provider should we choose?',
        answer:
          'Often the one your team already knows or your other systems already use. AWS, Azure and GCP all cover common needs, so compare data location, existing licenses, particular services you depend on and the skills you can hire.',
      },
      {
        question: 'Can we migrate without downtime?',
        answer:
          'Sometimes, by running a parallel environment and replicating data, but that adds work. A short planned window is often simpler and safer. Decide according to what an hour offline would actually cost you.',
      },
      {
        question: 'Will moving to the cloud lower our costs?',
        answer:
          'Not automatically. Savings tend to come from right-sizing, switching off idle resources and scaling with demand. A system copied unchanged can cost more, so estimate running costs before moving.',
      },
      {
        question: 'Do we have to adopt microservices?',
        answer:
          'No. Microservices help with independent releases and uneven scaling, but add networking and monitoring complexity. A well-organized single application with automated deployment is a perfectly reasonable goal.',
      },
      {
        question: 'Who runs the infrastructure after launch?',
        answer:
          'Plan this before launch. Your team can run it using the documentation and knowledge transfer we provide. Our support packages cover bug fixes, security updates, performance monitoring and feature enhancements; ask us whether infrastructure operation or alert response can be included, so that every alert has an owner.',
      },
    ],
    related: ['custom-software-development', 'dedicated-development-teams', 'ecommerce-development'],
  },
  {
    slug: 'dedicated-development-teams',
    name: 'Dedicated development teams',
    metaTitle: 'Hire Dedicated Developers in Pakistan',
    metaDescription:
      'Hire dedicated developers or add staff augmentation from a software agency in Islamabad, Pakistan. Compare engagement models and what to prepare.',
    updated: '2026-11-28',
    summary: 'Engineers who join your workflow, as a dedicated team or through staff augmentation.',
    intro:
      'A dedicated team adds engineering capacity that works within your roadmap, tools and routines. Our engineers join your workflow for long-term product development, or fill a specific skill gap through staff augmentation. We are based in Gulberg Greens, Islamabad, and take on remote work for teams in other countries.',
    audience: [
      'Product companies with more roadmap than people.',
      'CTOs who need AI, DevOps or other specific expertise sooner than hiring allows.',
      'Founders with a product to run and no engineering team yet.',
      'Teams that want to keep technical direction in-house while adding capacity.',
    ],
    problems: [
      {
        title: 'Hiring lag',
        text: 'Recruiting takes time while features you have already committed to wait.',
      },
      {
        title: 'Skill gaps',
        text: 'Your developers are strong but have not worked with the infrastructure or AI models the next piece of work needs.',
      },
      {
        title: 'Context lost between projects',
        text: 'Short, disconnected engagements mean explaining the product from the beginning every time.',
      },
    ],
    deliverables: [
      'Engineers matched to your stack and integrated into your process',
      'An Agile or Scrum working rhythm with sprint demos every two weeks',
      'Direct communication channels, including Slack and weekly video standups',
      'Monthly progress reports for a Dedicated Team',
      'Documentation and knowledge transfer as work moves back in-house',
    ],
    tradeoffs: [
      {
        title: 'Dedicated team or staff augmentation',
        text: 'A dedicated team takes on a stream of work and builds up its own continuity. Staff augmentation adds specialists to your team, which suits you if you already have strong technical leadership.',
      },
      {
        title: 'Team or fixed price project',
        text: 'A fixed price works when the deliverable is clear and unlikely to change. A team suits an evolving product, where you keep steering priorities instead of locking a feature list up front.',
      },
      {
        title: 'Start small or all at once',
        text: 'Adding several people together rarely multiplies output straight away. A smaller start, written setup steps and a first task with a visible result usually work better.',
      },
    ],
    prepare: [
      'The roles and skills you need, and for roughly how long',
      'Your stack, how access is granted and notes for setting up a development environment',
      'How you plan, review and release work today',
      'A person on your side who sets priorities and answers questions',
    ],
    engagement: {
      discovery: 'Here we go through the backlog, required skills, access, ways of working and the goal for the first sprint.',
      build: 'Engineers join your planning and review routine, and you can reset priorities between sprints.',
      model:
        'Choose a Dedicated Team for long-term product development, or Staff Augmentation for short or long-term specialist help. With staff augmentation, your own leads can direct day-to-day work.',
    },
    technologies: [
      'React.js', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Django', 'Laravel', 'React Native',
      'Flutter', 'AWS', 'Docker', 'Kubernetes', 'TensorFlow', 'PyTorch',
    ],
    faqs: [
      {
        question: 'Who manages the engineers day to day?',
        answer:
          'With a dedicated team, your point of contact coordinates delivery while you set priorities. With staff augmentation, specialists commonly take direction from your own leads. Agree which arrangement you want before work starts.',
      },
      {
        question: 'How do time zones work?',
        answer:
          'We are based in Pakistan (UTC+5) and agree overlapping hours with you. Say which meetings and response windows matter most so the overlap covers them.',
      },
      {
        question: 'How long should an engagement be?',
        answer:
          'Dedicated teams suit long-term product development, while staff augmentation can be short or long-term. Very short assignments spend a large share of their time on onboarding, so weigh that when choosing.',
      },
      {
        question: 'How do we judge whether it is working?',
        answer:
          'Agree a few signals early: whether sprint goals are met, how much rework appears, how quickly blockers are cleared and how code reviews go. Look at them together at regular points.',
      },
      {
        question: 'How do we hand work back to our own team?',
        answer:
          'Plan it from the start. Keep documentation current, have your engineers review code as it is written, and schedule knowledge transfer well before the engagement ends.',
      },
    ],
    related: ['custom-software-development', 'cloud-devops', 'ai-development'],
  },
  {
    slug: 'app-rescue-and-code-audit',
    name: 'App rescue and code audit',
    metaTitle: 'App Rescue and Code Audit for AI-Built Apps',
    metaDescription:
      'Take over an app whose developer has left, or check an AI-built app before real users rely on it. Starts with a paid code audit and a fix-or-rebuild plan.',
    updated: '2026-11-29',
    summary: 'A code audit and takeover for stalled projects and for apps built with AI tools that now need to be dependable.',
    intro:
      'Maybe the developer has gone, or an app built with AI tools such as Lovable, Bolt or Cursor works in a demo and worries you in production. We start with a paid code audit, so you know what you have before deciding whether to fix it or rebuild it.',
    audience: [
      'Founders whose developer or agency has stopped responding.',
      'Teams with an AI-built prototype that real customers are about to use.',
      'Owners of an app nobody dares to change.',
      'Buyers who want a second opinion before paying for a rebuild.',
    ],
    problems: [
      {
        title: 'Nobody knows how it works',
        text: 'There is no documentation, setup is a mystery and each change risks breaking something else.',
      },
      {
        title: 'Security was never checked',
        text: 'Access rules, secret keys and input handling may have been left at whatever made the demo work.',
      },
      {
        title: 'Accounts are in the wrong hands',
        text: 'Code, hosting, domains or app store listings sit in accounts you do not control.',
      },
    ],
    deliverables: [
      'A written audit covering structure, security risks, dependencies and deployment',
      'A list of issues in order of risk, in plain language',
      'A recommendation to fix, partly rebuild or replace, with the reasons',
      'A setup guide so the project can be run by someone new',
      'If you continue with us, the agreed fixes with tests around the parts they touch',
    ],
    tradeoffs: [
      {
        title: 'Fix or rebuild',
        text: 'Fixing keeps what works and costs less at first. Rebuilding makes sense when the structure itself blocks every change. The audit is there to tell the two apart.',
      },
      {
        title: 'Speed or safety',
        text: 'Adding features to an unchecked codebase is quick until it is not. Closing security gaps first delays features and lowers the chance of an incident.',
      },
      {
        title: 'What an audit is not',
        text: 'It is a review of code and configuration. It is not a penetration test or a certification, and no review finds every flaw.',
      },
    ],
    prepare: [
      'Access to the source code, or a note of who holds it',
      'A list of the accounts the app depends on and who controls them',
      'What is broken, and what must keep working',
      'Whether the app already holds real user data',
    ],
    engagement: {
      discovery: 'Here we agree what the audit covers, how access is granted and how sensitive data is protected.',
      build: 'Fixes are ordered by risk, so the most urgent problems are dealt with first.',
      model: 'Start with the audit as a small fixed piece of work. You can take the report elsewhere or continue with us.',
      // Replaces the shared steps: the audit is the first paid step, with no separate discovery phase.
      steps: [
        { title: 'Free 30-minute discovery call', text: 'We talk through the app, what is wrong and who holds access.' },
        { title: 'Written quote for the audit', text: 'It sets out what is reviewed, the price, how access is granted and how sensitive data is protected.' },
        { title: 'Paid audit and written report', text: 'You get the findings in order of risk and a fix, partial rebuild or replace recommendation.' },
        { title: 'Optional fixes', text: 'If you continue with us, fixes are proposed separately and delivered in 2-week sprints with a demo.' },
      ],
    },
    technologies: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Firebase', 'AWS'],
    faqs: [
      {
        question: 'Can we take the audit report to another team?',
        answer: 'Yes. The report is written so that another developer can act on it.',
      },
      {
        question: 'What if we do not have access to the code?',
        answer: 'Recovering access comes first and may need the previous developer, your agreement with them or legal advice. We can list what you need to ask for.',
      },
      {
        question: 'Will you fix an app built with AI tools?',
        answer: 'We review the code it produced like any other codebase. The audit says which parts are worth keeping and which are not.',
      },
    ],
    related: ['custom-software-development', 'cloud-devops', 'mobile-app-development'],
  },
  {
    slug: 'spreadsheet-and-access-replacement',
    name: 'Spreadsheet and Access replacement',
    metaTitle: 'Replace Spreadsheets or Access With a Web App',
    metaDescription:
      'Replace a shared spreadsheet or Microsoft Access database with a web application: what moves first, how data is checked and what you need to prepare.',
    updated: '2026-11-29',
    summary: 'Turn a business-critical spreadsheet or Access database into a web application your team can share safely.',
    intro:
      'A spreadsheet or Access file often ends up running the business. We replace it with a web application with user accounts and an activity history, one workflow at a time to limit disruption.',
    audience: [
      'Operations teams whose process lives in a file only one person understands.',
      'Businesses that need people in different places to work on the same records.',
      'Owners of an Access database that is slow, fragile or tied to one computer.',
      'Teams that need an audit trail of who changed what.',
    ],
    problems: [
      {
        title: 'Several versions of the truth',
        text: 'Copies travel by email and totals no longer agree.',
      },
      {
        title: 'One person holds the knowledge',
        text: 'Formulas and macros nobody else can read become a risk when that person is away.',
      },
      {
        title: 'No permissions or history',
        text: 'Anyone with the file can change or delete anything, and you cannot tell what happened.',
      },
    ],
    deliverables: [
      'A written map of the current process, including the rules hidden in formulas',
      'A web application with roles, permissions and an activity history',
      'Backups set up in your hosting account, with the proposal saying who checks them after launch',
      'Import of existing records, with checks and a list of rows that need attention',
      'Exports so you can still get your data out',
      'A period of running old and new side by side before the file is retired',
    ],
    tradeoffs: [
      {
        title: 'Build or buy',
        text: 'If a packaged product already matches your process, buy it. Build when the workarounds would cost more than the software.',
      },
      {
        title: 'Everything at once or one workflow',
        text: 'Replacing one painful workflow first shows value early and keeps the risk small. A single large switch is harder to test and to undo.',
      },
    ],
    prepare: [
      'A copy of the spreadsheet or database, with sensitive values removed or replaced',
      'Who uses it, how often and for what',
      'The reports you rely on',
      'The parts that go wrong most often',
    ],
    engagement: {
      discovery: 'Here we trace the process with the people who use the file and agree which workflow moves first.',
      build: 'Each sprint ends with something your team can try with sample data.',
      model: 'A Fixed Price Project suits a clearly bounded first workflow. A Dedicated Team suits a longer programme of replacements.',
    },
    technologies: ['React.js', 'Next.js', 'Node.js', 'Python', 'Django', 'Laravel', 'PostgreSQL', 'MySQL'],
    faqs: [
      {
        question: 'Do we have to stop using the spreadsheet during the build?',
        answer: 'No. Keep working as usual. Data is imported and checked near the switch, and both can run side by side for an agreed period.',
      },
      {
        question: 'Can you work from a copy without real customer data?',
        answer: 'Usually, yes. Replace names and other personal values with realistic stand-ins before sharing the file.',
      },
      {
        question: 'Who owns the new application and its data?',
        answer: 'Agree it in writing before work starts. We recommend that the hosting and database accounts are in your company’s name.',
      },
    ],
    related: ['custom-software-development', 'cloud-devops', 'dedicated-development-teams'],
  },
  {
    slug: 'ecommerce-development',
    name: 'E-commerce development',
    metaTitle: 'E-Commerce Development: Shopify & Custom',
    metaDescription:
      'E-commerce development on Shopify, WordPress or a custom stack. Compare platform options, see what is delivered and plan a safer migration.',
    updated: '2026-11-28',
    summary: 'Online stores on Shopify or WordPress, and custom commerce platforms with Next.js and Node.js.',
    intro:
      'We build commerce platforms on Shopify and WordPress, and custom storefronts with technologies such as Next.js and Node.js.',
    audience: [
      'Brands preparing their first online store.',
      'Retailers whose current store has become slow or hard to change.',
      'Sellers with rules a standard theme cannot express, such as account-specific catalogs.',
      'Teams retyping orders and stock levels between the store and back-office systems.',
    ],
    problems: [
      {
        title: 'Slow product and checkout pages',
        text: 'Shoppers give up while heavy scripts and images load, especially on phones.',
      },
      {
        title: 'Stock and orders out of step',
        text: 'The store sells what the warehouse no longer has, or staff copy each order by hand.',
      },
      {
        title: 'Add-on sprawl',
        text: 'Each app or plugin solves one problem and brings cost, conflicts and another thing to update.',
      },
    ],
    deliverables: [
      'Storefront design and build for desktop and mobile screens',
      'Product catalog, cart and checkout set up on the chosen platform',
      'Integrations with the systems you already run',
      'QA and user acceptance testing support',
      'Documentation so your team can manage products and content',
    ],
    tradeoffs: [
      {
        title: 'Shopify, WordPress or custom',
        text: 'Shopify takes care of hosting and checkout, which suits many catalogs. WordPress with a commerce plugin fits when content leads and selling follows. A custom or headless build makes sense when your buying process outgrows those, provided you accept more to maintain.',
      },
      {
        title: 'Theme or bespoke design',
        text: 'A well-chosen theme launches sooner and is simpler to maintain. Bespoke design is worth it where the way you present or configure products affects whether people buy.',
      },
      {
        title: 'Changing platforms carries risk',
        text: 'A move can break links and lose search traffic. Map old addresses to new ones, migrate customer and order data deliberately and compare totals before switching.',
      },
    ],
    prepare: [
      'Catalog size, product variants and where product data lives today',
      'The countries, currencies, taxes and delivery methods you sell with',
      'Payment providers available where your business is registered',
      'Systems that must stay in sync, current traffic and your peak periods',
    ],
    engagement: {
      discovery: 'Here we choose the platform, list integrations and plan any migration of products, customers, orders and URLs.',
      build: 'You can walk through browsing and checkout in each demo and raise problems well before launch.',
      model: 'A defined store launch fits a Fixed Price Project. Continued improvement after launch suits a monthly retainer.',
    },
    technologies: [
      'Shopify', 'WordPress', 'Next.js', 'React.js', 'Node.js', 'GraphQL', 'MySQL', 'PostgreSQL', 'Redis', 'AWS',
    ],
    faqs: [
      {
        question: 'Which e-commerce platform should we use?',
        answer:
          'Start with the simplest one that handles your catalog, selling rules and markets. Custom software is justified when you can name the specific thing a platform cannot do for you.',
      },
      {
        question: 'What does a store migration involve?',
        answer:
          'Moving products, customers and order history, rebuilding integrations, redirecting old URLs and testing checkout end to end. Customer passwords often cannot be transferred between platforms, so plan how people will sign in again.',
      },
      {
        question: 'How should payment card details be handled?',
        answer:
          'A common approach is to use a checkout hosted by the platform or payment provider, so card details do not pass through your own servers. Confirm your remaining compliance duties with that provider.',
      },
      {
        question: 'How do we prepare for a big sales event?',
        answer:
          'Estimate peak traffic and hold back risky changes beforehand. For parts you host yourself, load test the pages that matter and cache what rarely changes. On a hosted platform such as Shopify, check its terms before running any load test. Decide who responds if something fails.',
      },
      {
        question: 'How long does an online store take to build?',
        answer:
          'It depends on the platform, catalog and integrations. As a rough guide for custom software, a focused MVP takes 8–12 weeks and complex builds take 4–6 months or more. The proposal gives the timeline for your scope.',
      },
    ],
    related: ['custom-software-development', 'cloud-devops', 'mobile-app-development'],
  },
];

export const getService = (slug) => services.find((service) => service.slug === slug);
