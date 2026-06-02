import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { RevealDirective } from '@shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeadingComponent, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  private readonly portfolio = inject(PortfolioService);
  readonly profile = this.portfolio.profile;
  readonly timeline = this.portfolio.timeline;

  readonly highlights = [
    {
      icon: '🏗️',
      title: 'Reusable Architecture',
      text: 'I build component libraries and shared modules that scale across teams and shorten delivery time.',
    },
    {
      icon: '🔌',
      title: 'REST API Development',
      text: 'Secure, well-documented Node.js/Express APIs with JWT auth and role-based access control.',
    },
    {
      icon: '🧠',
      title: 'Problem Solving',
      text: 'I break ambiguous requirements into clean, testable solutions with an eye on performance.',
    },
    {
      icon: '🏢',
      title: 'Enterprise Apps',
      text: 'Experience shipping data-heavy enterprise applications used by real teams in production.',
    },
  ];
}
