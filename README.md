# Salman Barbhuiya — Developer Portfolio

A premium, production-ready personal portfolio for a **MEAN Stack Developer**, built with **Angular 19**, standalone components, **Signals**, and SCSS. Designed to impress recruiters, hiring managers, and technical interviewers — dark-mode-first, glassmorphism, smooth scroll-reveal animations, and a strong focus on performance, accessibility, and SEO.

![Portfolio preview](public/assets/og-image.svg)

---

## ✨ Features

- **Modern Angular 19** — 100% standalone components, Signals-based state, lazy-loaded routes, `OnPush` everywhere, strict TypeScript.
- **Premium UI/UX** — dark/light themes, gradient accents, glassmorphism, floating chips, animated counters, scroll-reveal, and a scroll progress bar.
- **Full section set** — Hero, About + timeline, Skills (animated progress), Experience, Projects (filter + search + case-study pages), GitHub showcase (live API), Résumé, Testimonials, Contact.
- **Project storytelling** — each project has a dedicated case-study route with challenges, solutions, an architecture diagram, and tech stack.
- **GitHub integration** — live stats and featured repos from the GitHub API, with a curated fallback when rate-limited.
- **Reactive contact form** — Angular reactive forms with full validation; optional Node.js/Express + MongoDB backend included.
- **Editable via JSON** — experience and projects are loaded from `public/data/*.json` and can be edited without a rebuild.
- **Performance & SEO** — lazy routes, image lazy-loading, preconnect, structured data (JSON-LD), Open Graph + Twitter cards, sitemap, robots, and a PWA service worker.
- **Accessibility** — semantic landmarks, skip link, focus-visible styles, ARIA on interactive widgets, and `prefers-reduced-motion` support.

---

## 🧱 Tech stack

| Layer        | Tech                                                        |
| ------------ | ----------------------------------------------------------- |
| Framework    | Angular 19 (standalone, Signals, Router with view transitions) |
| Language     | TypeScript (strict)                                         |
| Styling      | SCSS with a token-based theme system                        |
| Reactivity   | RxJS + Angular Signals                                      |
| PWA          | `@angular/service-worker`                                   |
| Backend (opt)| Node.js, Express, Mongoose (MongoDB)                        |
| Hosting      | Vercel (SPA rewrites + caching headers)                     |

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
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── environments/
│   ├── index.html              # SEO meta, OG tags, JSON-LD, font preconnect
│   ├── main.ts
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

---

## ✏️ Customizing the content

| Content                    | Where to edit                                   |
| -------------------------- | ----------------------------------------------- |
| Name, tagline, socials, stats | `src/app/data/profile.data.ts`               |
| Skills + proficiency       | `src/app/data/skills.data.ts`                   |
| Career timeline            | `src/app/data/skills.data.ts` (`TIMELINE`)      |
| Testimonials               | `src/app/data/testimonials.data.ts`             |
| GitHub fallback / username | `src/app/data/github.data.ts`, `src/environments/*` |
| **Experience** (no rebuild)| `public/data/experience.json`                   |
| **Projects** (no rebuild)  | `public/data/projects.json`                     |
| Résumé PDF                 | replace `public/assets/resume/Salman-Barbhuiya-Resume.pdf` |
| OG image                   | replace `public/assets/og-image.svg` (a 1200×630 PNG is recommended for best social previews) |

> The GitHub username is read from `src/environments/environment.ts`. See
> [GitHub API rate limits](#-github-api-rate-limits) for how live data is kept working.

---

## 🖼️ Replacing placeholder images

All images are lightweight SVG placeholders so the project builds and runs out of the box. Replace these with real assets:

- `public/assets/images/avatar.svg` → your photo (e.g. `avatar.webp`, then update `avatarUrl` in `profile.data.ts`).
- `public/assets/projects/*.svg` → real project screenshots (update `image` in `projects.json`).
- `public/assets/og-image.svg` → a 1200×630 social share image.

---

## 📨 Optional: contact-form backend

The frontend works fully without a backend — submissions are simulated client-side. To persist messages in MongoDB:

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
returns `403` and the section drops to the curated fallback in `github.data.ts`.

Three layers keep live data showing:

| Layer | Where | Effect |
| ----- | ----- | ------ |
| Serverless proxy | `api/github.ts` | Authenticates server-side → **5,000/hour**, and the token never reaches the browser |
| Edge cache | `s-maxage=3600` on the proxy response | GitHub is hit ~once an hour for the **whole site**, not per visitor |
| localStorage cache | `GithubService` | A visitor's reloads reuse the result for an hour |

If every layer fails, `GITHUB_FALLBACK` renders, so the section is never empty.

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
5. Deploy. SPA routes are rewritten to `index.html`, `/api/*` is excluded from that
   rewrite so the proxy resolves, and static assets get long-lived cache headers.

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
- ARIA roles on the theme switch, progress bars, search, and filters.
- Respects `prefers-reduced-motion` (animations + smooth scroll are disabled).
- Lazy-loaded routes, lazy images, font `display=swap`, and preconnect hints.
- Targets a **Lighthouse score of 90+** across Performance, Accessibility, Best Practices, and SEO.

---

## 📜 License

MIT © Salman Barbhuiya
