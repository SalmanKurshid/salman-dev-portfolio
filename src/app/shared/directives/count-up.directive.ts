import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  inject,
} from '@angular/core';

/**
 * Animates a number from 0 to [countUp] when the element enters the viewport.
 * Honors prefers-reduced-motion by setting the final value instantly.
 */
@Directive({
  selector: '[appCountUp]',
  standalone: true,
})
export class CountUpDirective implements AfterViewInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private observer?: IntersectionObserver;
  private frame = 0;

  @Input('appCountUp') target = 0;
  @Input() duration = 1600;
  @Input() prefix = '';
  @Input() suffix = '';

  ngAfterViewInit(): void {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      this.render(this.target);
      return;
    }

    this.render(0);
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.observer?.unobserve(this.el.nativeElement);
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
        // easeOutCubic
        const eased = 1 - Math.pow(1 - progress, 3);
        this.render(Math.round(eased * this.target));
        if (progress < 1) {
          this.frame = requestAnimationFrame(step);
        }
      };
      this.frame = requestAnimationFrame(step);
    });
  }

  private render(value: number): void {
    this.el.nativeElement.textContent = `${this.prefix}${value.toLocaleString()}${this.suffix}`;
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frame);
    this.observer?.disconnect();
  }
}
