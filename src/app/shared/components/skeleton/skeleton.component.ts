import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/** Shimmering loading block shown while async content loads. */
@Component({
  selector: 'app-skeleton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span
    class="skeleton"
    [style.width]="width"
    [style.height]="height"
    [style.border-radius]="radius"
    aria-hidden="true"
  ></span>`,
  styles: [
    `
      .skeleton {
        display: block;
        position: relative;
        overflow: hidden;
        background: var(--surface-2);
      }
      .skeleton::after {
        content: '';
        position: absolute;
        inset: 0;
        transform: translateX(-100%);
        background: linear-gradient(
          90deg,
          transparent,
          color-mix(in srgb, var(--text-primary) 8%, transparent),
          transparent
        );
        animation: skeleton-shimmer 1.4s infinite;
      }
      @keyframes skeleton-shimmer {
        100% {
          transform: translateX(100%);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .skeleton::after {
          animation: none;
        }
      }
    `,
  ],
})
export class SkeletonComponent {
  @Input() width = '100%';
  @Input() height = '1rem';
  @Input() radius = '8px';
}
