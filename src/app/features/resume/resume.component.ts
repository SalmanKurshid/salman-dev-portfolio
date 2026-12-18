import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { RevealDirective } from '@shared/directives/reveal.directive';

@Component({
  selector: 'app-resume',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeadingComponent, RevealDirective],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.scss',
})
export class ResumeComponent {
  private readonly portfolio = inject(PortfolioService);
  readonly profile = this.portfolio.profile;
  readonly categories = this.portfolio.skillCategories;

  readonly summary = [
    { label: 'Experience', value: '5+ years building production advertising-technology platforms' },
    { label: 'Most recent', value: 'Generative AI features for Zimmer, an AI agent platform' },
    { label: 'Stack', value: 'TypeScript, Angular, Node.js, Python, PostgreSQL' },
    {
      label: 'Availability',
      value: `${this.profile().availabilityLabel}. ${this.profile().workPreference}.`,
    },
  ];
}
