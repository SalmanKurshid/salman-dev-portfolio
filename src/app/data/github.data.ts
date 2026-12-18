/**
 * GitHub section configuration. There is deliberately no offline copy of
 * GitHub data: if the live API fails, the section shows only a profile link.
 */
export const GITHUB_PROFILE_URL = 'https://github.com/SalmanKurshid';

/**
 * Only these repositories are ever shown, in this order. Add a name here to
 * feature it; nothing is listed automatically.
 */
export const GITHUB_REPO_ALLOWLIST: readonly string[] = ['salman-dev-portfolio'];
