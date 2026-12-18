import { RenderMode, ServerRoute } from '@angular/ssr';

import projects from '../../public/data/projects.json';

/**
 * Build-time prerendering. The home page and every project page ship as full
 * HTML; project routes come from the slugs in public/data/projects.json, so a
 * new project is prerendered without touching this file. Anything else (the
 * 404 page) is rendered in the browser from index.csr.html.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  {
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => projects.map(({ slug }) => ({ slug })),
  },
  { path: '**', renderMode: RenderMode.Client },
];
