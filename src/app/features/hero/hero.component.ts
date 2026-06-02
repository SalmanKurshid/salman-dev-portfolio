import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { IconComponent } from '@shared/components/icon/icon.component';
import { CountUpDirective } from '@shared/directives/count-up.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, CountUpDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  private readonly portfolio = inject(PortfolioService);
  readonly profile = this.portfolio.profile;

  scrollTo(event: Event, fragment: string): void {
    event.preventDefault();
    const el = document.getElementById(fragment);
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
}
