import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

/**
 * In-page navigation for the "#section" links in the navbar, hero and footer.
 *
 * On the home page it scrolls to the section (smoothly unless the visitor
 * prefers reduced motion), moves keyboard focus there and updates the URL hash.
 * On other pages, where the section doesn't exist, it navigates home and lets
 * the router's anchor scrolling take over.
 */
@Injectable({ providedIn: 'root' })
export class SectionNavService {
  private readonly router = inject(Router);

  go(event: Event, fragment: string): void {
    event.preventDefault();

    const el = document.getElementById(fragment);
    if (!el) {
      void this.router.navigate(['/'], { fragment });
      return;
    }

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
    history.replaceState(null, '', `#${fragment}`);
  }
}
