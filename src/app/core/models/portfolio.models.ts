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
  /** Rendered before the number, e.g. "~" for approximate figures. */
  readonly prefix?: string;
  readonly suffix?: string;
}

export interface Profile {
  /** Display name. */
  readonly name: string;
  /** Legal full name, used in structured data. */
  readonly fullName: string;
  readonly title: string;
  readonly tagline: string;
  /** First-person "About" paragraph. */
  readonly summary: string;
  readonly location: string;
  /** e.g. "Open to remote roles and relocation". */
  readonly workPreference: string;
  readonly email: string;
  readonly availability: 'available' | 'open' | 'unavailable';
  readonly availabilityLabel: string;
  readonly resumeUrl: string;
  readonly avatarUrl: string;
  readonly socials: readonly SocialLink[];
  readonly stats: readonly Stat[];
  readonly techHighlights: readonly string[];
}

export type SkillCategoryKey =
  | 'ai'
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'data'
  | 'tools'
  | 'earlier';

export interface SkillCategory {
  readonly key: SkillCategoryKey;
  readonly title: string;
  readonly skills: readonly string[];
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

export type ProjectCategory = 'ai' | 'fullstack' | 'frontend' | 'backend';

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly description: string;
  readonly category: ProjectCategory;
  readonly featured: boolean;
  /** Optional — omitted where no year has been confirmed. */
  readonly year?: string;
  readonly image: string;
  /** Alt text for the cover image. */
  readonly imageAlt: string;
  readonly accent: string;
  /** What I built — one bullet per contribution. */
  readonly features: readonly string[];
  /** Optional architecture summary and layer diagram. */
  readonly architecture?: string;
  readonly architectureDiagram?: readonly string[];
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

export interface GithubRepo {
  readonly name: string;
  readonly description: string;
  readonly language: string;
  readonly stars: number;
  readonly forks: number;
  readonly url: string;
  readonly topics: readonly string[];
}

/** Live data from the GitHub API. There is deliberately no offline copy. */
export interface GithubStats {
  readonly username: string;
  readonly profileUrl: string;
  readonly publicRepos: number;
  readonly followers: number;
  readonly totalStars: number;
  readonly languageDistribution: readonly { name: string; percent: number; color: string }[];
  /** Only repositories named in GITHUB_REPO_ALLOWLIST. */
  readonly featuredRepos: readonly GithubRepo[];
}

export interface ContactPayload {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
  /** Spam honeypot. Hidden from people; bots that fill it get dropped by Web3Forms. */
  readonly botcheck: string;
}

export interface NavItem {
  readonly label: string;
  readonly fragment: string;
}
