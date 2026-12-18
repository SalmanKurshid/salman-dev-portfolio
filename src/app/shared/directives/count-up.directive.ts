import {
  Directive,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  afterNextRender,
  inject,
} from '@angular/core';

/**
 * Counts a number up from 0 to [appCountUp] when the element enters the
 * viewport, keeping the optional prefix (e.g. "~") and suffix (e.g. "%+").
 *
 * The host's own content should already be the final value, so prerendered
 * HTML and no-JS readers see real numbers. The animation runs only in the
 * browser, and not at all under prefers-reduced-motion.
 */
@Directive({
  selector: '[appCountUp]',
  standalone: true,
})
export class CountUpDirective implements OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private observer?: IntersectionObserver;
  private frame = 0;

  @Input('appCountUp') target = 0;
  @Input() duration = 1600;
  @Input() prefix = '';
  @Input() suffix = '';

  constructor() {
    afterNextRender(() => this.init());
  }

  private init(): void {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      this.render(this.target);
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.observer?.disconnect();
            this.animate();
          }
        }
      },
      { threshold: 0.4 },
    );
    this.observer.observe(this.el.nativeElement);
  }

  private animate(): void {
    this.zone.runOutsideAngular(() => {
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - start) / this.duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        this.render(Math.round(eased * this.target));
        if (progress < 1) this.frame = requestAnimationFrame(step);
      };
      this.frame = requestAnimationFrame(step);
    });
  }

  private render(value: number): void {
    this.el.nativeElement.textContent = `${this.prefix}${value.toLocaleString('en')}${this.suffix}`;
  }

  ngOnDestroy(): void {
    if (this.frame) cancelAnimationFrame(this.frame);
    this.observer?.disconnect();
  }
}
