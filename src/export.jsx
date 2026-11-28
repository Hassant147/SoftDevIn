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
