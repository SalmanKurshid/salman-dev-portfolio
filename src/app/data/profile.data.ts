import { NavItem, Profile } from '@core/models/portfolio.models';

export const PROFILE: Profile = {
  name: 'Salman Barbhuiya',
  title: 'Full-Stack / MEAN Stack Developer',
  tagline:
    'Building scalable web applications and ad-tech platforms with Angular, React, Node.js, and MongoDB.',
  summary:
    'Results-driven Full-Stack / MEAN Stack Developer with 4+ years of experience designing and shipping scalable web applications and advertising-tech platforms. I lead end-to-end feature development, build reusable Angular architectures and Node.js APIs, mentor peers, and fold modern AI-assisted workflows into delivery.',
  location: 'Gurugram, India',
  email: 'salmankurshid2@gmail.com',
  phone: '+91 8638184513',
  availability: 'available',
  availabilityLabel: 'Open to new opportunities',
  resumeUrl: 'assets/resume/Salman-Barbhuiya-Resume.pdf',
  avatarUrl: 'assets/images/avatar.jpg',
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
    { label: 'Years Experience', value: 4, suffix: '+' },
    { label: 'Production Projects', value: 15, suffix: '+' },
    { label: 'App Uptime', value: 99, suffix: '%+' },
    { label: 'Faster Campaign Setup', value: 40, suffix: '%' },
  ],
  techHighlights: [
    'Angular',
    'React',
    'TypeScript',
    'Node.js',
    'Express',
    'MongoDB',
    'RxJS',
  ],
};

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'About', fragment: 'about' },
  { label: 'Skills', fragment: 'skills' },
  { label: 'Experience', fragment: 'experience' },
  { label: 'Projects', fragment: 'projects' },
  { label: 'GitHub', fragment: 'github' },
  { label: 'Contact', fragment: 'contact' },
];
