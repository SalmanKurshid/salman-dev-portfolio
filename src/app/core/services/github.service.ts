import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of, forkJoin, map, catchError, defer, tap } from 'rxjs';

import { GithubRepo, GithubStats } from '@core/models/portfolio.models';
import { GITHUB_FALLBACK } from '@data/github.data';
import { environment } from '@env/environment';

interface GhUser {
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GhRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  topics?: string[];
  fork: boolean;
}

/**
 * Fetches live GitHub profile + repo stats, in three tiers of decreasing
 * preference:
 *
 *   1. `/api/github` — the serverless proxy, which authenticates server-side
 *      (5,000 req/hour) and is edge-cached, so GitHub sees ~one request an hour
 *      for the whole site. Configured in prod only.
 *   2. api.github.com directly — used in dev, and if the proxy ever errors.
 *      Unauthenticated, so capped at 60 req/hour per visitor IP.
 *   3. `GITHUB_FALLBACK` — curated data, so the section never renders empty.
 *
 * Successful results are cached in localStorage for an hour, so reloads and
 * repeat visits don't re-spend the budget. Failures are never cached.
 */
@Injectable({ providedIn: 'root' })
export class GithubService {
  private readonly http = inject(HttpClient);
  private readonly user = environment.githubUsername;
  private readonly proxyUrl = environment.githubProxyUrl;
  private readonly base = 'https://api.github.com';

  private static readonly CACHE_KEY = 'gh-stats-v1';
  private static readonly CACHE_TTL_MS = 60 * 60 * 1000;

  getStats(): Observable<GithubStats> {
    const cached = this.readCache();
    if (cached) return of(cached);

    return this.fetchStats().pipe(
      tap((stats) => this.writeCache(stats)),
      catchError(() => of(GITHUB_FALLBACK)),
    );
  }

  /** Proxy first where one is configured, falling back to the direct API. */
  private fetchStats(): Observable<GithubStats> {
    const direct$ = defer(() => this.fromDirectApi());

    return this.proxyUrl
      ? defer(() => this.fromProxy()).pipe(catchError(() => direct$))
      : direct$;
  }

  private fromProxy(): Observable<GithubStats> {
    return this.http
      .get<{ user: GhUser; repos: GhRepo[] }>(this.proxyUrl)
      .pipe(map(({ user, repos }) => this.transform(user, repos)));
  }

  private fromDirectApi(): Observable<GithubStats> {
    const user$ = this.http.get<GhUser>(`${this.base}/users/${this.user}`);
    const repos$ = this.http.get<GhRepo[]>(
      `${this.base}/users/${this.user}/repos?per_page=100&sort=updated`,
    );

    return forkJoin({ user: user$, repos: repos$ }).pipe(
      map(({ user, repos }) => this.transform(user, repos)),
    );
  }

  private readCache(): GithubStats | null {
    try {
      const raw = localStorage.getItem(GithubService.CACHE_KEY);
      if (!raw) return null;

      const { at, stats } = JSON.parse(raw) as { at: number; stats: GithubStats };
      const fresh = Date.now() - at < GithubService.CACHE_TTL_MS;

      return fresh ? stats : null;
    } catch {
      // Private browsing, disabled storage, or a stale shape from an older build.
      return null;
    }
  }

  private writeCache(stats: GithubStats): void {
    try {
      localStorage.setItem(
        GithubService.CACHE_KEY,
        JSON.stringify({ at: Date.now(), stats }),
      );
    } catch {
      // Caching is an optimisation; losing it is not worth failing the render.
    }
  }

  private transform(user: GhUser, repos: GhRepo[]): GithubStats {
    const owned = repos.filter((r) => !r.fork);
    const totalStars = owned.reduce((sum, r) => sum + r.stargazers_count, 0);

    const featuredRepos: GithubRepo[] = [...owned]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 4)
      .map((r) => ({
        name: r.name,
        description: r.description ?? 'No description provided.',
        language: r.language ?? 'Code',
        stars: r.stargazers_count,
        forks: r.forks_count,
        url: r.html_url,
        topics: r.topics ?? [],
      }));

    return {
      ...GITHUB_FALLBACK,
      username: this.user,
      profileUrl: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      totalStars,
      languageDistribution: this.languageDistribution(owned),
      featuredRepos: featuredRepos.length ? featuredRepos : GITHUB_FALLBACK.featuredRepos,
    };
  }

  private languageDistribution(repos: GhRepo[]): GithubStats['languageDistribution'] {
    const palette: Record<string, string> = {
      TypeScript: '#3178c6',
      JavaScript: '#f1e05a',
      HTML: '#e34c26',
      SCSS: '#c6538c',
      CSS: '#563d7c',
    };
    const counts = new Map<string, number>();
    for (const r of repos) {
      if (!r.language) continue;
      counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    const total = [...counts.values()].reduce((a, b) => a + b, 0) || 1;
    const top = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return top.length
      ? top.map(([name, count]) => ({
          name,
          percent: Math.round((count / total) * 100),
          color: palette[name] ?? '#8b8b9e',
        }))
      : GITHUB_FALLBACK.languageDistribution;
  }
}
