import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PortfolioService } from '@core/services/portfolio.service';
import { SectionNavService } from '@core/services/section-nav.service';
import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly portfolio = inject(PortfolioService);
  readonly profile = this.portfolio.profile;
  readonly navItems = this.portfolio.navItems;
  readonly year = new Date().getFullYear();

  private readonly sectionNav = inject(SectionNavService);

  scrollTo(event: Event, fragment: string): void {
    this.sectionNav.go(event, fragment);
  }
}
