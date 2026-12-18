import { Directive, ElementRef, Input, OnDestroy, afterNextRender, inject } from '@angular/core';

/**
 * Fades an element in when it scrolls into view.
 *
 * Browser only: the hidden starting state (`.reveal`) is added after the first
 * render in the browser, so prerendered HTML is always fully visible, with or
 * without JavaScript. Under prefers-reduced-motion nothing is hidden or moved.
 *
 * Usage: <div appReveal [revealDelay]="120">…</div>
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  /** Stagger delay in milliseconds. */
  @Input() revealDelay = 0;

  constructor() {
    afterNextRender(() => this.init());
  }

  private init(): void {
    const node = this.el.nativeElement;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') return;

    node.classList.add('reveal');
    if (this.revealDelay) node.style.transitionDelay = `${this.revealDelay}ms`;

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('is-visible');
            this.observer?.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
