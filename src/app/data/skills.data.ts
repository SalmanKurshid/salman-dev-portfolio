import { SkillCategory, TimelineItem } from '@core/models/portfolio.models';

/** Skills grouped by category, shown as chips. No proficiency levels by design. */
export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    key: 'ai',
    title: 'Generative AI',
    skills: [
      'OpenAI API',
      'Anthropic Claude API',
      'Google Gemini API',
      'LangChain',
      'LangGraph',
      'Prompt engineering',
      'Agent tool calling',
      'Model Context Protocol (MCP)',
      'Streaming responses',
    ],
  },
  {
    key: 'languages',
    title: 'Languages',
    skills: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'SQL'],
  },
  {
    key: 'frontend',
    title: 'Frontend',
    skills: [
      'Angular',
      'RxJS',
      'Reactive Forms',
      'Signals',
      'HTML5',
      'CSS3',
      'PWA',
      'Chat and streaming UIs',
      'React (basics)',
    ],
  },
  {
    key: 'backend',
    title: 'Backend & APIs',
    skills: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'Flask',
      'REST APIs',
      'OAuth 2.0',
      'Third-party API integration',
      'Facebook Ads',
      'Taboola',
      'TikTok Business API',
      'Google Sheets API',
    ],
  },
  {
    key: 'data',
    title: 'Data & Cloud',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Redis',
      'AWS S3',
      'Kubernetes (working knowledge)',
      'Keycloak',
      'HashiCorp Vault',
      'Apache Superset',
    ],
  },
  {
    key: 'tools',
    title: 'Tools',
    skills: [
      'Git',
      'GitHub',
      'Bitbucket',
      'Postman',
      'Claude Code',
      'GitHub Copilot / Codex',
      'Agile/Scrum',
    ],
  },
  {
    key: 'earlier',
    title: 'Earlier role',
    skills: ['Golang', 'PHP'],
  },
];

export const TIMELINE: readonly TimelineItem[] = [
  {
    year: '2021',
    title: 'B.Tech and first engineering role',
    description:
      'Completed a B.Tech in Computer Science at Assam University, ranked 7th in the programme, and joined Vdopia as an Associate Software Engineer.',
  },
  {
    year: '2022',
    title: 'Joined Silverpush',
    description: 'Full stack development on advertising platforms.',
  },
  {
    year: '2023',
    title: 'Employee of the Quarter',
    description:
      'Recognised as Employee of the Quarter, and introduced a shared Angular component library adopted across teams (~30% less UI effort).',
  },
  {
    year: 'Most recent',
    title: 'Generative AI for Zimmer',
    description: "Generative AI features for Zimmer, Silverpush's AI agent platform.",
  },
];
