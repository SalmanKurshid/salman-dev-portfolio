import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { onWindowScroll } from '@shared/utils/window-scroll';

/** Floating button that scrolls to the top once the user has scrolled down. */
@Component({
  selector: 'app-back-to-top',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible()) {
      <button
        type="button"
        class="back-to-top"
        aria-label="Back to top"
        (click)="scrollTop()"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d="M12 6.41 6.41 12 5 10.59l7-7 7 7L17.59 12 12 6.41Z" />
          <path fill="currentColor" d="M11 8h2v12h-2z" />
        </svg>
      </button>
    }
  `,
  styles: [
    `
      .back-to-top {
        position: fixed;
        right: clamp(1rem, 3vw, 2rem);
        bottom: clamp(1rem, 3vw, 2rem);
        z-index: 90;
        width: 46px;
        height: 46px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        border: 1px solid var(--border);
        color: var(--text-primary);
        background: var(--surface-glass);
        backdrop-filter: blur(12px);
        cursor: pointer;
        box-shadow: var(--shadow-md);
        transition:
          transform 0.25s ease,
          background 0.25s ease,
          border-color 0.25s ease;
        animation: fade-in-up 0.3s ease both;
      }
      .back-to-top:hover {
        transform: translateY(-3px);
        border-color: var(--accent);
        color: var(--accent);
      }
    `,
  ],
})
export class BackToTopComponent {
  readonly visible = signal(false);

  constructor() {
    onWindowScroll(() => this.visible.set(window.scrollY > 600));
  }

  scrollTop(): void {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    // Move focus with the view so keyboard users continue from the top.
    document.querySelector<HTMLElement>('.skip-link')?.focus({ preventScroll: true });
  }
}
