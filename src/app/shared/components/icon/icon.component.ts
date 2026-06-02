import {
  ChangeDetectionStrategy,
  Component,
  Input,
  computed,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { inject } from '@angular/core';

/**
 * Lightweight inline-SVG icon registry. Keeps the bundle free of an icon-font
 * dependency and lets icons inherit `currentColor` for theming.
 */
const ICONS: Record<string, string> = {
  github:
    '<path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.4 9.4 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.04 10.04 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z"/>',
  linkedin:
    '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.71h.05c.53-.95 1.83-1.96 3.77-1.96 4.03 0 4.78 2.56 4.78 5.88V21h-4v-5.4c0-1.29-.03-2.95-1.86-2.95-1.86 0-2.15 1.4-2.15 2.85V21H10V9Z"/>',
  mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.5L20 7H4l8 5.5ZM4 9.2V18h16V9.2l-8 5.5-8-5.5Z"/>',
  twitter:
    '<path d="M18.9 2H22l-7.5 8.6L23 22h-6.8l-5.3-6.9L4.8 22H2l8-9.2L1.5 2H8.4l4.8 6.3L18.9 2Zm-2.4 18h1.9L7.6 4H5.6l10.9 16Z"/>',
  external:
    '<path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3ZM5 5h5v2H6v11h11v-4h2v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/>',
  star: '<path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.5 1.3 6.5L12 17.8 6.1 20.9l1.3-6.5L2.5 9.4l6.6-.8L12 2.5Z"/>',
  fork: '<path d="M6 3a3 3 0 0 0-1 5.83V11a3 3 0 0 0 3 3h2v2.17a3 3 0 1 0 2 0V14h2a3 3 0 0 0 3-3V8.83A3 3 0 1 0 16 3a3 3 0 0 0-1 5.83V11a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V8.83A3 3 0 0 0 6 3Z"/>',
  arrow: '<path d="M5 12h12.17l-5.59-5.59L13 5l8 7-8 7-1.42-1.41L17.17 12H5Z"/>',
};

@Component({
  selector: 'app-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="app-icon" [innerHTML]="svg()" [style.width.px]="size" [style.height.px]="size"></span>`,
  styles: [
    `
      .app-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
      }
      .app-icon ::ng-deep svg {
        width: 100%;
        height: 100%;
        fill: currentColor;
      }
    `,
  ],
})
export class IconComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly _name = signal<string>('external');

  @Input() set name(value: string) {
    this._name.set(value);
  }
  @Input() size = 20;

  readonly svg = computed<SafeHtml>(() => {
    const path = ICONS[this._name()] ?? ICONS['external'];
    return this.sanitizer.bypassSecurityTrustHtml(
      `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${path}</svg>`,
    );
  });
}
