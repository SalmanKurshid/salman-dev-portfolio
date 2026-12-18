import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { onWindowScroll } from '@shared/utils/window-scroll';

/** Thin gradient bar showing reading progress across the page. */
@Component({
  selector: 'app-scroll-progress',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Decorative: reading position is already conveyed by the scrollbar.
  template: `
    <div class="scroll-progress" aria-hidden="true">
      <div class="scroll-progress__bar" [style.transform]="'scaleX(' + progress() / 100 + ')'"></div>
    </div>
  `,
  styles: [
    `
      .scroll-progress {
        position: fixed;
        inset: 0 0 auto 0;
        height: 3px;
        z-index: 100;
        background: transparent;
      }
      .scroll-progress__bar {
        height: 100%;
        width: 100%;
        transform-origin: 0 50%;
        background: var(--gradient-accent);
        will-change: transform;
      }
    `,
  ],
})
export class ScrollProgressComponent {
  readonly progress = signal(0);

  constructor() {
    onWindowScroll(() => this.update());
  }

  private update(): void {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const value = max > 0 ? (doc.scrollTop / max) * 100 : 0;
    this.progress.set(Math.min(100, Math.max(0, Math.round(value))));
  }
}
