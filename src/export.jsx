// servicesinfo.jsx
import React from 'react';
import { FiCode, FiCpu, FiTarget, FiCloud, FiUsers } from 'react-icons/fi';

export const servicesinfo = [
  {
    icon: <FiCode />,
    title: "Custom Software",
    about:
      "Web applications, SaaS products and internal systems shaped around how you work, built to be maintained and extended, with security considered from the start.",
    label: "Learn More",
  },
  {
    icon: <FiCpu />,
    title: "AI & Machine Learning",
    about:
      "AI features that do a defined job: assistants over your own documents, LLM integrations, automation and predictive analytics.",
    label: "Learn More",
  },
  {
    icon: <FiTarget />,
    title: "Digital Transformation",
    about:
      "Step-by-step modernization of older systems: cloud migration, better release pipelines and splitting up code only where it pays off.",
    label: "Learn More",
  },
  {
    icon: <FiCloud />,
    title: "Cloud Infrastructure",
    about:
      "Cloud-native architectures on AWS, Azure, and GCP. We implement Infrastructure as Code (IaC), auto-scaling, and cost-optimization strategies.",
    label: "Learn More",
  },
  {
    icon: <FiUsers />,
    title: "Dedicated Teams",
    about:
      "Add engineering capacity to your team. Our engineers work inside your workflow, with your tools and your priorities.",
    label: "Learn More",
  },
];



export const engagementModels = [
  {
    type: "Fixed Price Project",
    about: "Ideal for well-defined scopes with clear deliverables and timelines.",
    specs: "What is included:",
    features: [
      "Detailed technical specification",
      "Fixed budget and timeline",
      "A named point of contact",
      "QA and UAT support",
    ],
  },
  {
    type: "Dedicated Team",
    about: "For long-term product development requiring flexibility and scale.",
    specs: "Your extended engineering arm:",
    features: [
      "Engineers assigned to your product",
      "Direct communication channels",
      "Agile/Scrum methodology",
      "Monthly progress reports",
    ],
  },
  {
    type: "Staff Augmentation",
    about: "Fill a specific skill gap in your existing team.",
    specs: "On-demand expertise:",
    features: [
      "Added when your roadmap needs it",
      "Short or long-term contracts",
      "Works inside your team's process",
      "Specific domain expertise (AI, DevOps)",
    ],
  },
];



// Illustrative project outlines, NOT client work. Do not add client names, results or
// figures here: publish a case study only for real work the client has agreed to share.
export const exampleProjects = [
  {
    id: 1,
    title: 'AI assistant for company documents',
    category: 'AI',
    description:
      'A private assistant that answers staff questions from your own policies, manuals and project files, and shows its sources.',
    scenario:
      'A growing company keeps answers spread across shared drives, wikis and inboxes, so the same questions reach the same few people every week.',
    problem: 'Finding the current version of an answer takes longer than the task that needed it.',
    approach:
      'Start with one team and a small, trusted set of documents. Add retrieval over those files, respect existing access permissions and show the source behind every answer.',
    firstRelease: 'Document import, permission-aware search, answers with source links and a way to report a wrong answer.',
    measure: 'Answer accuracy on an agreed test set, how often staff return and which questions still go to people.',
    technologies: ['Python', 'OpenAI APIs', 'React', 'PostgreSQL', 'Docker'],
    service: { slug: 'ai-development', label: 'AI development' },
  },
  {
    id: 2,
    title: 'Booking app for a service business',
    category: 'Mobile',
    description:
      'A mobile app where customers book, reschedule and get reminders, with a simple web dashboard for staff.',
    scenario:
      'A clinic, salon or repair service takes bookings by phone and chat, and keeps the calendar by hand.',
    problem: 'Staff spend the day confirming times, and missed or double bookings are easy to make.',
    approach:
      'Build one cross-platform app for the booking journey first, with a web dashboard for availability. Add payments only once the booking flow works well.',
    firstRelease: 'Sign-in, available time slots, booking and rescheduling, reminders and a staff calendar.',
    measure: 'Share of bookings made in the app, missed appointments and time staff spend on the phone.',
    technologies: ['React Native', 'Node.js', 'PostgreSQL', 'AWS'],
    service: { slug: 'mobile-app-development', label: 'Mobile app development' },
  },
  {
    id: 3,
    title: 'Online store rebuild',
    category: 'E-commerce',
    description:
      'Moving a slow or hard-to-change store to a cleaner build without losing products, orders or search visibility.',
    scenario:
      'A retailer has outgrown a theme full of add-ons, and every small change risks breaking checkout.',
    problem: 'Pages are slow on phones, and stock and orders are copied between systems by hand.',
    approach:
      'Audit what the current store really uses, choose Shopify or a custom storefront accordingly, then plan redirects and data migration before any design work.',
    firstRelease: 'Product catalog, cart and checkout, one back-office integration and a redirect map for old URLs.',
    measure: 'Mobile page speed, checkout completion, manual order handling and organic traffic after the move.',
    technologies: ['Shopify', 'Next.js', 'Node.js'],
    service: { slug: 'ecommerce-development', label: 'E-commerce development' },
  },
  {
    id: 4,
    title: 'Operations dashboard that replaces spreadsheets',
    category: 'Web application',
    description:
      'One internal web system for records that currently live in several spreadsheets and email threads.',
    scenario:
      'An operations team tracks jobs, stock or approvals in spreadsheets that only a few people fully understand.',
    problem: 'Totals disagree, history is lost and nobody is sure which file is current.',
    approach:
      'Map the process as it runs today, replace the most painful workflow first, and import existing data with checks before retiring each spreadsheet.',
    firstRelease: 'Roles and permissions, the core record workflow, search, an activity history and exports.',
    measure: 'Time to complete the workflow, correction rate and how many spreadsheets are still in use.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    service: { slug: 'custom-software-development', label: 'Custom software development' },
  },
];
