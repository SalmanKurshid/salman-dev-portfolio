import { SkillCategory, TimelineItem } from '@core/models/portfolio.models';

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    key: 'frontend',
    title: 'Frontend',
    description: 'Crafting fast, accessible, component-driven interfaces.',
    skills: [
      { name: 'Angular', level: 95, icon: 'angular' },
      { name: 'React.js', level: 85, icon: 'react' },
      { name: 'TypeScript', level: 92, icon: 'typescript' },
      { name: 'JavaScript (ES6+)', level: 92, icon: 'javascript' },
      { name: 'RxJS', level: 88, icon: 'rxjs' },
      { name: 'HTML5 / CSS3', level: 93, icon: 'html' },
      { name: 'Bootstrap', level: 88, icon: 'bootstrap' },
    ],
  },
  {
    key: 'backend',
    title: 'Backend',
    description: 'Designing secure, well-structured REST & GraphQL services.',
    skills: [
      { name: 'Node.js', level: 90, icon: 'nodejs' },
      { name: 'Express.js', level: 88, icon: 'express' },
      { name: 'REST APIs', level: 92, icon: 'api' },
      { name: 'GraphQL', level: 75, icon: 'api' },
      { name: 'PHP', level: 72, icon: 'php' },
      { name: 'Golang', level: 70, icon: 'go' },
    ],
  },
  {
    key: 'database',
    title: 'Databases',
    description: 'Modeling data for performance, integrity, and scale.',
    skills: [
      { name: 'MongoDB', level: 88, icon: 'mongodb' },
      { name: 'PostgreSQL', level: 82, icon: 'postgres' },
      { name: 'MySQL', level: 84, icon: 'mysql' },
      { name: 'Redis', level: 80, icon: 'redis' },
    ],
  },
  {
    key: 'tools',
    title: 'Cloud, Tools & AI',
    description: 'Shipping with good workflows and modern AI assistance.',
    skills: [
      { name: 'Git & CI/CD', level: 90, icon: 'git' },
      { name: 'Amazon S3', level: 80, icon: 'aws' },
      { name: 'Postman', level: 88, icon: 'postman' },
      { name: 'GitHub Copilot / Codex', level: 88, icon: 'github' },
      { name: 'Claude / ChatGPT', level: 88, icon: 'ai' },
    ],
  },
];

export const TIMELINE: readonly TimelineItem[] = [
  {
    year: '2021',
    title: 'B.Tech CSE → First Engineering Role',
    description:
      'Graduated in Computer Science (ranked 7th at Assam University) and joined Vdopia as an Associate Software Engineer, building back-end services in Golang and PHP.',
  },
  {
    year: '2022',
    title: 'Joined Silverpush · MEAN Stack',
    description:
      'Moved to Silverpush to lead MEAN-stack development on AI-powered contextual video advertising platforms serving thousands of daily active users.',
  },
  {
    year: '2023',
    title: 'Reusable Architecture at Scale',
    description:
      'Built reusable Angular component libraries and shared services that cut UI development effort ~30%, and shipped dashboards like Crafters and Cosmic with RxJS and lazy loading.',
  },
  {
    year: '2024',
    title: 'Recognition & AI-Assisted Delivery',
    description:
      'Named Employee of the Quarter, mentored junior developers, and integrated AI-assisted workflows (Copilot, Claude, ChatGPT) to accelerate delivery and code quality.',
  },
];
