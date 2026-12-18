import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { SectionNavService } from '@core/services/section-nav.service';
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

  private readonly sectionNav = inject(SectionNavService);

  scrollTo(event: Event, fragment: string): void {
    this.sectionNav.go(event, fragment);
  }
}
