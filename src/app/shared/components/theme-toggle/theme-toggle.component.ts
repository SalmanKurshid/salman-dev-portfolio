import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ThemeService } from '@core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="theme-toggle"
      role="switch"
      [attr.aria-checked]="theme.isDark()"
      [attr.aria-label]="theme.isDark() ? 'Switch to light theme' : 'Switch to dark theme'"
      (click)="theme.toggle()"
    >
      <span class="theme-toggle__track">
        <span class="theme-toggle__thumb">
          @if (theme.isDark()) {
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path fill="currentColor" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
            </svg>
          } @else {
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-13a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V5a1 1 0 0 1 1-1Zm0 14a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1ZM4 11h1a1 1 0 1 1 0 2H4a1 1 0 1 1 0-2Zm15 0h1a1 1 0 1 1 0 2h-1a1 1 0 1 1 0-2ZM5.6 5.6a1 1 0 0 1 1.4 0l.7.7a1 1 0 0 1-1.4 1.4l-.7-.7a1 1 0 0 1 0-1.4Zm10.7 10.7a1 1 0 0 1 1.4 0l.7.7a1 1 0 0 1-1.4 1.4l-.7-.7a1 1 0 0 1 0-1.4Zm1.4-10.7a1 1 0 0 1 0 1.4l-.7.7a1 1 0 1 1-1.4-1.4l.7-.7a1 1 0 0 1 1.4 0ZM7 16.3a1 1 0 0 1 0 1.4l-.7.7a1 1 0 0 1-1.4-1.4l.7-.7a1 1 0 0 1 1.4 0Z"
              />
            </svg>
          }
        </span>
      </span>
    </button>
  `,
  styles: [
    `
      .theme-toggle {
        --w: 52px;
        --h: 28px;
        padding: 0;
        border: none;
        background: none;
        cursor: pointer;
      }
      .theme-toggle__track {
        display: block;
        width: var(--w);
        height: var(--h);
        border-radius: 999px;
        background: var(--surface-2);
        border: 1px solid var(--border);
        position: relative;
        transition: background 0.3s ease;
      }
      .theme-toggle__thumb {
        position: absolute;
        top: 2px;
        left: 2px;
        width: calc(var(--h) - 6px);
        height: calc(var(--h) - 6px);
        display: grid;
        place-items: center;
        border-radius: 50%;
        background: var(--gradient-accent);
        color: #fff;
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .theme-toggle[aria-checked='false'] .theme-toggle__thumb {
        transform: translateX(calc(var(--w) - var(--h)));
      }
    `,
  ],
})
export class ThemeToggleComponent {
  protected readonly theme = inject(ThemeService);
}
