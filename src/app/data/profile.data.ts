import { NavItem, Profile } from '@core/models/portfolio.models';

/**
 * Single source of truth for identity and headline content. Keep in step with
 * the résumé PDF at `resumeUrl`; the résumé wins where they disagree.
 */
export const PROFILE: Profile = {
  name: 'Salman Barbhuiya',
  fullName: 'Salman Kurshid Barbhuiya',
  title: 'Senior Full Stack Software Engineer',
  tagline:
    'Senior full stack engineer building production platforms with TypeScript, Angular, Node.js and Python, most recently generative AI features for an AI agent platform.',
  summary:
    "I'm a senior full stack engineer with 5+ years of experience building production platforms in advertising technology, at Silverpush and before that at Vdopia. I've shipped 5+ production products end to end on platforms with thousands of daily users: campaign management with geo-targeting and budget workflows, reporting dashboards, and ad-platform integrations with Facebook Ads, Taboola and TikTok. Most recently I built generative AI features for Zimmer, Silverpush's AI agent platform for ad optimisation: OpenAI, Anthropic Claude and Google Gemini integrations, prompt design, agent tools, Model Context Protocol (MCP) integrations and streaming chat interfaces. I've led teams of 3–4 engineers and mentored junior developers.",
  location: 'Gurugram, India',
  workPreference: 'Open to remote roles and relocation',
  email: 'salmankurshid2@gmail.com',
  availability: 'available',
  availabilityLabel: 'Open to new opportunities',
  resumeUrl: 'assets/resume/Salman_Barbhuiya_Senior_Full_Stack_Engineer.pdf',
  avatarUrl: 'assets/images/avatar.webp',
  socials: [
    { label: 'GitHub', url: 'https://github.com/SalmanKurshid', icon: 'github' },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/salman-barbhuiya-2a0882194',
      icon: 'linkedin',
    },
    { label: 'Email', url: 'mailto:salmankurshid2@gmail.com', icon: 'mail' },
  ],
  stats: [
    { label: 'Years of experience', value: 5, suffix: '+' },
    { label: 'Production products shipped', value: 5, suffix: '+' },
    { label: 'Less manual campaign setup', value: 40, prefix: '~', suffix: '%' },
    { label: 'Application uptime', value: 99, suffix: '%+' },
  ],
  techHighlights: ['TypeScript', 'Angular', 'Node.js', 'Python', 'LLM APIs', 'PostgreSQL'],
};

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'About', fragment: 'about' },
  { label: 'Skills', fragment: 'skills' },
  { label: 'Experience', fragment: 'experience' },
  { label: 'Projects', fragment: 'projects' },
  { label: 'GitHub', fragment: 'github' },
  { label: 'Contact', fragment: 'contact' },
];
