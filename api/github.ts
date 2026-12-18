/**
 * Serverless proxy for the GitHub REST API.
 *
 * The browser cannot call GitHub directly at any scale: unauthenticated requests
 * are capped at 60/hour per visitor IP, and the portfolio spends two of those on
 * every page load. Once the budget is gone GitHub answers 403 and the GitHub
 * section drops to a bare profile link.
 *
 * Proxying through here fixes both halves of that. The request carries a
 * server-side token (5,000/hour, and the token never reaches the browser), and
 * the response is cached by Vercel's edge, so GitHub is hit roughly once an hour
 * for the whole site rather than twice per visitor.
 *
 * The username is deliberately fixed server-side. Reading it from the query
 * string would turn this endpoint into an open proxy for anyone who wanted to
 * spend our token on their own requests.
 */

const USERNAME = process.env['GITHUB_USERNAME'] ?? 'SalmanKurshid';
const TOKEN = process.env['GITHUB_TOKEN'];

const UPSTREAM = 'https://api.github.com';
const TIMEOUT_MS = 8000;

/** Cached for an hour at the edge; stale copies keep serving for a day while revalidating. */
const CACHE_CONTROL = 'public, s-maxage=3600, stale-while-revalidate=86400';

interface GhUser {
  public_repos: number;
  followers: number;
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

function upstreamHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    // GitHub rejects API requests that arrive without a User-Agent.
    'User-Agent': 'salman-dev-portfolio',
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (TOKEN) headers['Authorization'] = `Bearer ${TOKEN}`;
  return headers;
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${UPSTREAM}${path}`, {
    headers: upstreamHeaders(),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!res.ok) {
    const remaining = res.headers.get('x-ratelimit-remaining');
    throw new Error(
      `GitHub responded ${res.status} for ${path}` +
        (remaining === '0' ? ' (rate limit exhausted — is GITHUB_TOKEN set?)' : ''),
    );
  }

  return (await res.json()) as T;
}

function json(body: unknown, status: number, cache: string): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': cache },
  });
}

/**
 * Vercel runs a default-exported function as a Node `(req, res)` handler and
 * ignores a returned Response, so the function crashed. Named HTTP-method
 * exports use the Web Request/Response signature instead.
 */
export async function GET(): Promise<Response> {
  try {
    const [user, repos] = await Promise.all([
      getJson<GhUser>(`/users/${USERNAME}`),
      getJson<GhRepo[]>(`/users/${USERNAME}/repos?per_page=100&sort=updated`),
    ]);

    // Trim the payload to what the client actually renders — the raw repo list
    // for 100 repos is a few hundred KB of mostly unused URLs.
    return json(
      {
        user: {
          public_repos: user.public_repos,
          followers: user.followers,
          html_url: user.html_url,
        },
        repos: repos.map((r) => ({
          name: r.name,
          description: r.description,
          language: r.language,
          stargazers_count: r.stargazers_count,
          forks_count: r.forks_count,
          html_url: r.html_url,
          topics: r.topics ?? [],
          fork: r.fork,
        })),
      },
      200,
      CACHE_CONTROL,
    );
  } catch (err) {
    // Never cache a failure. The client then tries GitHub directly, and if that
    // fails too it shows only a link to the profile.
    return json({ error: (err as Error).message }, 502, 'no-store');
  }
}
