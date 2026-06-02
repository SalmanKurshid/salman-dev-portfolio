import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RevealDirective } from '@shared/directives/reveal.directive';

/** Reusable, animated section header with an eyebrow label and title. */
@Component({
  selector: 'app-section-heading',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  template: `
    <header class="section-heading" appReveal>
      <p class="section-heading__eyebrow">
        <span class="section-heading__index">{{ index }}</span>
        {{ eyebrow }}
      </p>
      <h2 class="section-heading__title">{{ title }}</h2>
      @if (subtitle) {
        <p class="section-heading__subtitle">{{ subtitle }}</p>
      }
    </header>
  `,
  styles: [
    `
      .section-heading {
        max-width: 640px;
        margin-bottom: clamp(2.5rem, 5vw, 4rem);
      }
      .section-heading__eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        font-family: var(--font-mono);
        font-size: 0.85rem;
        letter-spacing: 0.04em;
        color: var(--accent);
        text-transform: uppercase;
        margin: 0 0 1rem;
      }
      .section-heading__index {
        color: var(--text-muted);
      }
      .section-heading__title {
        font-family: var(--font-display);
        font-size: clamp(1.9rem, 4.5vw, 3rem);
        font-weight: 700;
        line-height: 1.1;
        margin: 0;
        letter-spacing: -0.02em;
      }
      .section-heading__subtitle {
        margin: 1rem 0 0;
        color: var(--text-secondary);
        font-size: 1.05rem;
        line-height: 1.7;
      }
    `,
  ],
})
export class SectionHeadingComponent {
  @Input({ required: true }) eyebrow = '';
  @Input({ required: true }) title = '';
  @Input() subtitle = '';
  @Input() index = '01';
}
