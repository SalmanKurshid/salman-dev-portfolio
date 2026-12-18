# Salman Barbhuiya — Portfolio

Personal portfolio of **Salman Barbhuiya, Senior Full Stack Software Engineer**: production platforms with TypeScript, Angular, Node.js and Python, most recently generative AI features for an AI agent platform.

Built with **Angular 19** (standalone components, **Signals**, `OnPush`) and SCSS, **prerendered at build time** so every page ships as full HTML for recruiters, search engines and link previews. Live at <https://salman-barbhuiya-portfolio.vercel.app>.

![Portfolio preview](public/assets/og-image.svg)

---

## ✨ Features

- **Modern Angular 19** — 100% standalone components, Signals-based state, lazy-loaded routes, `OnPush` everywhere, strict TypeScript.
- **Build-time prerendering** — Angular SSR in static output mode. The home page and every `/projects/<slug>` page are generated as HTML (project routes come from the slugs in `projects.json`), then hydrated in the browser.
- **Sections** — Hero, About + timeline, Skills (grouped chips), Experience, Projects (filter + search + case-study pages), GitHub (live API), Résumé, Contact.
- **Project case studies** — each project has its own route with an overview, what I built, an optional architecture diagram and the tech stack.
- **GitHub integration** — live stats and an explicit repository allowlist. No offline copy: if the API fails, only a profile link is shown.
- **Contact form** — Angular reactive forms with validation, delivered by Web3Forms (with a honeypot field); an optional Node.js/Express + MongoDB backend is included.
- **Editable via JSON** — experience and projects live in `public/data/*.json`.
- **SEO** — per-page titles, descriptions and canonical URLs, Open Graph + Twitter cards, JSON-LD `Person`, sitemap, robots.
- **PWA** — installable, with a service worker that picks up new deploys on reload.
- **Accessibility** — semantic landmarks, skip link, focus-visible styles, keyboard-friendly in-page navigation and `prefers-reduced-motion` support.

---

## 🧱 Tech stack

| Layer        | Tech                                                        |
| ------------ | ----------------------------------------------------------- |
| Framework    | Angular 19 (standalone, Signals, Router with view transitions) |
| Rendering    | `@angular/ssr` static prerendering + client hydration       |
| Language     | TypeScript (strict)                                         |
| Styling      | SCSS with a token-based theme system                        |
| Reactivity   | RxJS + Angular Signals                                      |
| PWA          | `@angular/service-worker`                                   |
| Backend (opt)| Node.js, Express, Mongoose (MongoDB)                        |
| Hosting      | Vercel (static files + SPA fallback + caching headers)      |

---

## 📂 Project structure

```
salman-dev-portfolio/
├── public/
│   ├── data/                 # JSON-editable content (experience, projects)
│   ├── assets/               # avatar, project covers, icons, OG image, résumé PDF
│   ├── favicon.svg
│   ├── manifest.webmanifest
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── models/        # strongly-typed domain models
│   │   │   └── services/      # theme, portfolio, data, github, contact, seo
│   │   ├── shared/
│   │   │   ├── components/     # navbar, footer, icon, skeleton, scroll-progress, …
│   │   │   └── directives/     # reveal-on-scroll, count-up
│   │   ├── data/               # static, type-checked content (profile, skills, …)
│   │   ├── features/           # hero, about, skills, experience, projects, github, …
│   │   ├── app.component.ts
│   │   ├── app.config.ts          # browser providers (hydration, router, SW)
│   │   ├── app.config.server.ts   # prerendering providers
│   │   ├── app.routes.ts
│   │   └── app.routes.server.ts   # which routes are prerendered
│   ├── environments/
│   ├── index.html              # SEO meta, OG tags, JSON-LD, font preconnect
│   ├── main.ts
│   ├── main.server.ts          # build-time prerender entry
│   └── styles.scss             # design tokens + global styles
├── server/                     # optional contact-form API (Express + MongoDB)
├── api/
│   └── github.ts               # serverless GitHub proxy (token stays server-side)
├── angular.json
├── ngsw-config.json            # service worker config
├── vercel.json                 # deployment config
└── package.json
```

---

## 🚀 Getting started

### Prerequisites

- Node.js **18.19+** (or 20+/22+)
- npm 9+

### Install & run

```bash
npm install
npm start            # dev server at http://localhost:4200
```

### Build for production

```bash
npm run build:prod   # outputs to dist/salman-dev-portfolio/browser
```

The build prerenders `/` and every `/projects/<slug>` into `index.html` files, and writes `index.csr.html`, the client-only shell used for any other URL (such as the 404 page).

---

## ✏️ Customizing the content

| Content                    | Where to edit                                   |
| -------------------------- | ----------------------------------------------- |
| Name, title, tagline, About, socials, stats | `src/app/data/profile.data.ts` |
| Skills (grouped chips)     | `src/app/data/skills.data.ts`                   |
| Career timeline            | `src/app/data/skills.data.ts` (`TIMELINE`)      |
| GitHub repository allowlist | `src/app/data/github.data.ts` (`GITHUB_REPO_ALLOWLIST`) |
| GitHub username            | `src/environments/*`                            |
| Experience                 | `public/data/experience.json`                   |
| Projects                   | `public/data/projects.json` (new slugs are prerendered automatically; add them to `sitemap.xml`) |
| Résumé PDF                 | replace `public/assets/resume/Salman_Barbhuiya_Senior_Full_Stack_Engineer.pdf` |
| Page metadata              | `src/index.html`, `src/app/core/services/seo.service.ts` |
| OG image                   | `public/assets/og-image.svg` and the 1200×630 `og-image.png` rendered from it |

> Content is prerendered, so edits to `public/data/*.json` need a rebuild to reach the HTML.
> The résumé PDF is the source of truth: keep the site in step with it.

> The GitHub username is read from `src/environments/environment.ts`. See
> [GitHub API rate limits](#-github-api-rate-limits) for how live data is kept working.

---

## 🖼️ Images

- `public/assets/images/avatar.jpg` — profile photo (`avatarUrl` in `profile.data.ts`).
- `public/assets/projects/*.svg` — abstract project covers. The products are proprietary, so the site shows no screenshots of them.
- `public/assets/og-image.svg` / `og-image.png` — the 1200×630 social share card.

---

## 📨 Optional: contact-form backend

Submissions are delivered by [Web3Forms](https://web3forms.com) when `web3formsKey` is set in the environment files; a hidden `botcheck` honeypot drops bot submissions. To store messages in MongoDB instead:

```bash
cd server
npm install
cp .env.example .env     # set MONGODB_URI (and CORS_ORIGIN in prod)
npm start                # API at http://localhost:4000
```

Then point the frontend at it by setting `contactApiUrl` in
`src/environments/environment.ts` (and `environment.prod.ts`):

```ts
export const environment = {
  production: false,
  contactApiUrl: 'http://localhost:4000',
  githubUsername: 'SalmanKurshid',
};
```

**Endpoints**

- `GET /api/health` — service + DB status
- `POST /api/contact` — `{ name, email, subject, message }` → validates, rate-limits, stores

Without `MONGODB_URI`, the server validates and logs submissions but does not persist them.

---

## 🔓 GitHub API rate limits

Unauthenticated GitHub API requests are capped at **60/hour per IP**, and the
GitHub section spends two of those per page load. Once the budget is gone GitHub
returns `403`.

Three layers keep live data showing:

| Layer | Where | Effect |
| ----- | ----- | ------ |
| Serverless proxy | `api/github.ts` | Authenticates server-side → **5,000/hour**, and the token never reaches the browser |
| Edge cache | `s-maxage=3600` on the proxy response | GitHub is hit ~once an hour for the **whole site**, not per visitor |
| localStorage cache | `GithubService` | A visitor's reloads reuse the result for an hour |

If every layer fails, the section shows only a link to the GitHub profile; there is
deliberately no offline copy of GitHub data. Only repositories listed in
`GITHUB_REPO_ALLOWLIST` are ever shown. Nothing is fetched while prerendering.

### Setting the token

The proxy works without a token, but only at the same 60/hour (shared across all
visitors, which is worse). To get the real limit:

1. Create a **fine-grained personal access token** at
   [github.com/settings/tokens](https://github.com/settings/tokens) — no scopes
   and no repository access are needed, since it only reads public data.
2. In Vercel: **Project → Settings → Environment Variables**, add
   `GITHUB_TOKEN` = your token (Production + Preview).
3. Redeploy.

Optionally set `GITHUB_USERNAME` too; it defaults to `SalmanKurshid`.

> The username is fixed server-side on purpose — taking it from the query string
> would let anyone spend your token on their own requests.

Verify after deploying:

```bash
curl -s https://<your-domain>/api/github | head -c 200
```

`ng serve` has no functions runtime, so in dev the service calls `api.github.com`
directly (`githubProxyUrl` is empty in `environment.ts`). Run `vercel dev` to
exercise the proxy locally.

---

## ☁️ Deploying to Vercel

1. Push this repo to GitHub.
2. In Vercel, **Import Project** → select the repo.
3. Vercel reads `vercel.json` automatically:
   - **Build Command:** `npm run build:prod`
   - **Output Directory:** `dist/salman-dev-portfolio/browser`
4. Add the `GITHUB_TOKEN` environment variable (see
   [GitHub API rate limits](#-github-api-rate-limits)).
5. Deploy. Prerendered pages are served as files; any other URL falls back to
   `index.csr.html` (`/api/*` is excluded so the proxy resolves). Hashed bundles are
   cached for a year, other assets (including the résumé) revalidate hourly, and the
   service-worker files are never cached.

Or via CLI:

```bash
npm i -g vercel
vercel            # preview
vercel --prod     # production
```

> **Backend on Vercel:** the `/server` Express app is a long-running server, best deployed to Railway, Render, or Fly.io. (It can be adapted to Vercel Serverless Functions if preferred.) Remember to set `CORS_ORIGIN` to your deployed frontend URL.

---

## ♿ Accessibility & ⚡ performance

- Semantic landmarks (`header`, `main`, `nav`, `footer`), a skip link, and visible focus states.
- In-page links move keyboard focus to the target section; ARIA on the theme switch, search and filters.
- Respects `prefers-reduced-motion`: no reveal, count-up or smooth-scroll animation.
- Prerendered HTML, lazy-loaded routes and images, font `display=swap`, and preconnect hints.
- Targets Lighthouse (mobile) Performance 90+ and Accessibility, Best Practices and SEO 95+.

---

## 📜 License

MIT © Salman Barbhuiya
