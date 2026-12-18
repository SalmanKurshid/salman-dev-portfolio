import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SeoService } from '@core/services/seo.service';

@Component({
  selector: 'app-not-found',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="not-found">
      <div class="container">
        <p class="not-found__code text-gradient">404</p>
        <h1>Page not found</h1>
        <p class="not-found__text">
          The page you're looking for doesn't exist or has moved.
        </p>
        <a routerLink="/" class="btn btn--primary">Back home</a>
      </div>
    </section>
  `,
  styles: [
    `
      .not-found {
        min-height: 80vh;
        display: grid;
        place-content: center;
        text-align: center;
        padding-top: 6rem;
      }
      .not-found__code {
        font-family: var(--font-display);
        font-size: clamp(5rem, 18vw, 11rem);
        font-weight: 800;
        line-height: 1;
        margin: 0;
      }
      .not-found h1 {
        font-size: clamp(1.6rem, 5vw, 2.4rem);
        margin: 0.5rem 0 1rem;
      }
      .not-found__text {
        color: var(--text-secondary);
        margin: 0 0 2rem;
      }
    `,
  ],
})
export class NotFoundComponent {
  constructor() {
    inject(SeoService).update({
      title: 'Page not found — Salman Barbhuiya',
      description: "The page you're looking for doesn't exist or has moved.",
      index: false,
    });
  }
}
