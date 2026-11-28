// Single source of truth for the technologies shown on the homepage
// marquee (TechStack.jsx) and on the /technologies page (TechnologiesContent.jsx).
import {
  FaReact, FaNodeJs, FaPython, FaAws, FaDocker, FaDatabase, FaMobileAlt, FaCloud,
  FaServer, FaBrain, FaVuejs, FaBootstrap, FaSwift, FaGithub, FaWordpress,
  FaShopify, FaFigma
} from 'react-icons/fa';
import { VscAzure } from 'react-icons/vsc';
import {
  SiNextdotjs, SiTypescript, SiTailwindcss, SiNestjs, SiExpress, SiDjango, SiLaravel,
  SiGraphql, SiFlutter, SiKotlin, SiMongodb, SiMysql, SiPostgresql, SiRedis, SiFirebase,
  SiTensorflow, SiPytorch, SiKubernetes, SiAdobexd, SiOpenai, SiGooglecloud, SiTerraform
} from 'react-icons/si';

// Category ids are used for filtering on the /technologies page.
export const technologyCategories = [
  { id: 'frontend', name: 'Frontend', Icon: FaReact },
  { id: 'backend', name: 'Backend', Icon: FaServer },
  { id: 'mobile', name: 'Mobile', Icon: FaMobileAlt },
  { id: 'ai-ml', name: 'AI/ML', Icon: FaBrain },
  { id: 'devops', name: 'DevOps & Cloud', Icon: FaCloud },
  { id: 'database', name: 'Databases', Icon: FaDatabase },
  { id: 'cms', name: 'CMS & eCommerce', Icon: FaWordpress },
  { id: 'design', name: 'UI/UX & Design', Icon: FaFigma },
];

// Union of the technologies previously listed in TechStack.jsx and TechnologiesContent.jsx.
export const technologies = [
  // Frontend
  { name: 'React.js', Icon: FaReact, category: 'frontend', color: '#61DAFB', description: 'Interactive UIs' },
  { name: 'Next.js', Icon: SiNextdotjs, category: 'frontend', color: '#000000', description: 'Production Framework' },
  { name: 'TypeScript', Icon: SiTypescript, category: 'frontend', color: '#3178C6', description: 'Type Safety' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, category: 'frontend', color: '#06B6D4', description: 'Rapid Styling' },
  { name: 'Vue.js', Icon: FaVuejs, category: 'frontend', color: '#4FC08D', description: 'Progressive UI Framework' },
  { name: 'Bootstrap', Icon: FaBootstrap, category: 'frontend', color: '#7952B3', description: 'Responsive Components' },

  // Backend
  { name: 'Node.js', Icon: FaNodeJs, category: 'backend', color: '#339933', description: 'Scalable Server' },
  { name: 'NestJS', Icon: SiNestjs, category: 'backend', color: '#E0234E', description: 'Enterprise Node.js' },
  { name: 'Express.js', Icon: SiExpress, category: 'backend', color: '#000000', description: 'Lightweight Web Framework' },
  { name: 'Django', Icon: SiDjango, category: 'backend', color: '#092E20', description: 'Python Web Framework' },
  { name: 'Laravel', Icon: SiLaravel, category: 'backend', color: '#FF2D20', description: 'PHP Web Framework' },
  { name: 'Python', Icon: FaPython, category: 'backend', color: '#3776AB', description: 'Versatile Backend' },
  { name: 'GraphQL', Icon: SiGraphql, category: 'backend', color: '#E10098', description: 'Flexible API' },

  // Mobile
  { name: 'Flutter', Icon: SiFlutter, category: 'mobile', color: '#02569B', description: 'Cross-Platform Apps' },
  { name: 'React Native', Icon: FaReact, category: 'mobile', color: '#61DAFB', description: 'Cross-Platform Apps' },
  { name: 'Swift', Icon: FaSwift, category: 'mobile', color: '#F05138', description: 'Native iOS' },
  { name: 'Kotlin', Icon: SiKotlin, category: 'mobile', color: '#7F52FF', description: 'Native Android' },

  // Databases
  { name: 'MongoDB', Icon: SiMongodb, category: 'database', color: '#47A248', description: 'NoSQL Database' },
  { name: 'MySQL', Icon: SiMysql, category: 'database', color: '#4479A1', description: 'Relational SQL' },
  { name: 'PostgreSQL', Icon: SiPostgresql, category: 'database', color: '#4169E1', description: 'Relational SQL' },
  { name: 'Redis', Icon: SiRedis, category: 'database', color: '#DC382D', description: 'In-Memory Cache' },
  { name: 'Firebase', Icon: SiFirebase, category: 'database', color: '#DD2C00', description: 'Managed Backend Services' },

  // AI/ML
  { name: 'TensorFlow', Icon: SiTensorflow, category: 'ai-ml', color: '#FF6F00', description: 'ML Framework' },
  { name: 'PyTorch', Icon: SiPytorch, category: 'ai-ml', color: '#EE4C2C', description: 'Deep Learning' },
  { name: 'OpenAI APIs', Icon: SiOpenai, category: 'ai-ml', color: '#412991', description: 'LLM Integration' },

  // DevOps & Cloud
  { name: 'AWS', Icon: FaAws, category: 'devops', color: '#FF9900', description: 'Cloud Infrastructure' },
  { name: 'Azure', Icon: VscAzure, category: 'devops', color: '#0078D4', description: 'Cloud Platform' },
  { name: 'GCP', Icon: SiGooglecloud, category: 'devops', color: '#4285F4', description: 'Cloud Platform' },
  { name: 'Terraform', Icon: SiTerraform, category: 'devops', color: '#7B42BC', description: 'Infrastructure as Code' },
  { name: 'Docker', Icon: FaDocker, category: 'devops', color: '#2496ED', description: 'Containerization' },
  { name: 'Kubernetes', Icon: SiKubernetes, category: 'devops', color: '#326CE5', description: 'Orchestration' },
  { name: 'GitHub Actions', Icon: FaGithub, category: 'devops', color: '#2088FF', description: 'CI/CD Pipelines' },

  // CMS & eCommerce
  { name: 'WordPress', Icon: FaWordpress, category: 'cms', color: '#21759B', description: 'Content Management' },
  { name: 'Shopify', Icon: FaShopify, category: 'cms', color: '#7AB55C', description: 'eCommerce Platform' },

  // UI/UX & Design
  { name: 'Figma', Icon: FaFigma, category: 'design', color: '#F24E1E', description: 'Interface Design' },
  { name: 'Adobe XD', Icon: SiAdobexd, category: 'design', color: '#FF61F6', description: 'Prototyping' },
];
