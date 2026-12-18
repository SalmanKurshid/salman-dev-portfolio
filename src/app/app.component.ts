import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SwUpdate } from '@angular/service-worker';

import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { ScrollProgressComponent } from './shared/components/scroll-progress/scroll-progress.component';
import { BackToTopComponent } from './shared/components/back-to-top/back-to-top.component';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    ScrollProgressComponent,
    BackToTopComponent,
  ],
  template: `
    <app-scroll-progress />
    <a class="skip-link" href="#main">Skip to content</a>
    <app-navbar />
    <main id="main">
      <router-outlet />
    </main>
    <app-footer />
    <app-back-to-top />
  `,
})
export class AppComponent {
  // Eagerly construct the theme service so the initial theme is applied.
  private readonly theme = inject(ThemeService);

  constructor() {
    // A new deploy is picked up on the next reload by default. If the cached
    // version can no longer be served (e.g. files were evicted), reload now.
    const sw = inject(SwUpdate);
    if (sw.isEnabled) {
      sw.unrecoverable.subscribe(() => document.location.reload());
    }
  }
}
