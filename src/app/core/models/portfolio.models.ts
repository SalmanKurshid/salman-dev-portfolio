/**
 * Central model definitions for the portfolio domain.
 * All data fed into the UI is strongly typed against these contracts.
 */

export interface SocialLink {
  readonly label: string;
  readonly url: string;
  /** Inline SVG path data or an icon key resolved by the icon component. */
  readonly icon: string;
}

export interface Stat {
  readonly label: string;
  readonly value: number;
  readonly suffix?: string;
  readonly prefix?: string;
}

export interface Profile {
  readonly name: string;
  readonly title: string;
  readonly tagline: string;
  readonly summary: string;
  readonly location: string;
  readonly email: string;
  readonly phone?: string;
  readonly availability: 'available' | 'open' | 'unavailable';
  readonly availabilityLabel: string;
  readonly resumeUrl: string;
  readonly avatarUrl: string;
  readonly socials: readonly SocialLink[];
  readonly stats: readonly Stat[];
  readonly techHighlights: readonly string[];
}

export type SkillCategoryKey = 'frontend' | 'backend' | 'database' | 'tools';

export interface Skill {
  readonly name: string;
  /** Proficiency 0–100, used by the animated progress indicators. */
  readonly level: number;
  readonly icon: string;
}

export interface SkillCategory {
  readonly key: SkillCategoryKey;
  readonly title: string;
  readonly description: string;
  readonly skills: readonly Skill[];
}

export interface Experience {
  readonly id: string;
  readonly role: string;
  readonly company: string;
  readonly location: string;
  readonly start: string;
  readonly end: string;
  readonly current: boolean;
  readonly summary: string;
  readonly responsibilities: readonly string[];
  readonly achievements: readonly string[];
  readonly tech: readonly string[];
}

export interface TimelineItem {
  readonly year: string;
  readonly title: string;
  readonly description: string;
}

export type ProjectCategory = 'fullstack' | 'frontend' | 'backend' | 'realtime';

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly description: string;
  readonly category: ProjectCategory;
  readonly featured: boolean;
  readonly year: string;
  readonly image: string;
  readonly accent: string;
  readonly features: readonly string[];
  readonly challenges: readonly string[];
  readonly solutions: readonly string[];
  readonly architecture: string;
  readonly architectureDiagram: readonly string[];
  readonly tech: readonly string[];
  /** Optional — omit for proprietary / NDA work that has no public repo. */
  readonly githubUrl?: string;
  /** Optional — omit for proprietary / NDA work that has no public demo. */
  readonly demoUrl?: string;
  /** When true, the card shows a "Proprietary" badge instead of links. */
  readonly proprietary?: boolean;
  /** Optional company/context label, e.g. "Silverpush". */
  readonly company?: string;
}

export interface Testimonial {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly company: string;
  readonly avatar: string;
  readonly relationship: 'manager' | 'colleague' | 'client';
  readonly quote: string;
}

export interface GithubRepo {
  readonly name: string;
  readonly description: string;
  readonly language: string;
  readonly stars: number;
  readonly forks: number;
  readonly url: string;
  readonly topics: readonly string[];
}

export interface GithubStats {
  readonly username: string;
  readonly profileUrl: string;
  readonly publicRepos: number;
  readonly followers: number;
  readonly following: number;
  readonly totalStars: number;
  readonly contributionsThisYear: number;
  readonly languageDistribution: readonly { name: string; percent: number; color: string }[];
  readonly featuredRepos: readonly GithubRepo[];
}

export interface ContactPayload {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

export interface NavItem {
  readonly label: string;
  readonly fragment: string;
}
