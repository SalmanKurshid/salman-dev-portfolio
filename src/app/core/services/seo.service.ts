import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export const SITE_URL = 'https://salman-barbhuiya-portfolio.vercel.app';
export const SITE_NAME = 'Salman Barbhuiya';
export const SITE_TITLE = 'Salman Barbhuiya — Senior Full Stack Software Engineer';
export const SITE_DESCRIPTION =
  'Senior full stack engineer building production platforms with TypeScript, Angular, Node.js and Python, most recently generative AI features.';
const DEFAULT_IMAGE = `${SITE_URL}/assets/og-image.png`;
const MAX_DESCRIPTION = 155;

export interface SeoData {
  title: string;
  description: string;
  /** Site-relative path, e.g. "/projects/zimmer-ai-agent-platform". */
  path?: string;
  /** Site-relative or absolute image URL; defaults to the Open Graph card. */
  image?: string;
  imageAlt?: string;
  type?: 'profile' | 'article' | 'website';
  /** Set false for pages that shouldn't be indexed (e.g. 404). */
  index?: boolean;
}

/**
 * Sets the document title, description, canonical URL, robots and Open Graph /
 * Twitter tags. Runs during prerendering too, so every static page ships with
 * its own metadata.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  update({
    title,
    description,
    path,
    image,
    imageAlt,
    type = 'website',
    index = true,
  }: SeoData): void {
    const desc = clampDescription(description);
    const img = image ? absolute(image) : DEFAULT_IMAGE;
    const alt = imageAlt ?? title;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: desc });
    this.meta.updateTag({ name: 'robots', content: index ? 'index, follow' : 'noindex' });

    this.meta.updateTag({ property: 'og:type', content: type });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: desc });
    this.meta.updateTag({ property: 'og:image', content: img });
    this.meta.updateTag({ property: 'og:image:alt', content: alt });

    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: desc });
    this.meta.updateTag({ name: 'twitter:image', content: img });
    this.meta.updateTag({ name: 'twitter:image:alt', content: alt });

    if (path !== undefined) {
      const url = absolute(path);
      this.meta.updateTag({ property: 'og:url', content: url });
      this.setCanonical(url);
    }
  }

  private setCanonical(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}

function absolute(pathOrUrl: string): string {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}/${pathOrUrl.replace(/^\//, '')}`;
}

/** Keeps descriptions within search-snippet length, cutting at a word boundary. */
function clampDescription(text: string): string {
  if (text.length <= MAX_DESCRIPTION) return text;
  const cut = text.slice(0, MAX_DESCRIPTION - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.–—-]+$/, '')}…`;
}
