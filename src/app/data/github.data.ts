import { GithubStats } from '@core/models/portfolio.models';

/**
 * Fallback GitHub data, used when the live GitHub API is unreachable
 * or rate-limited. The GithubService attempts a live fetch first.
 */
export const GITHUB_FALLBACK: GithubStats = {
  username: 'SalmanKurshid',
  profileUrl: 'https://github.com/SalmanKurshid',
  publicRepos: 14,
  followers: 24,
  following: 32,
  totalStars: 12,
  contributionsThisYear: 720,
  languageDistribution: [
    { name: 'TypeScript', percent: 44, color: '#3178c6' },
    { name: 'JavaScript', percent: 30, color: '#f1e05a' },
    { name: 'HTML', percent: 12, color: '#e34c26' },
    { name: 'SCSS', percent: 8, color: '#c6538c' },
    { name: 'Other', percent: 6, color: '#8b8b9e' },
  ],
  featuredRepos: [
    {
      name: 'angular-component-library',
      description: 'Reusable, themeable Angular component library with strict typing and a11y.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/SalmanKurshid',
      topics: ['angular', 'typescript', 'components'],
    },
    {
      name: 'node-rest-starter',
      description: 'Opinionated Node.js/Express REST API starter with JWT auth and validation.',
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/SalmanKurshid',
      topics: ['nodejs', 'express', 'rest-api'],
    },
    {
      name: 'rxjs-patterns',
      description: 'Practical RxJS patterns for real-world Angular apps.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/SalmanKurshid',
      topics: ['rxjs', 'angular', 'patterns'],
    },
    {
      name: 'salman-dev-portfolio',
      description: 'This portfolio — Angular 19, standalone components, Signals.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/SalmanKurshid',
      topics: ['angular', 'portfolio', 'signals'],
    },
  ],
};
