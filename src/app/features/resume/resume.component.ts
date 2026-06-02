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
    { label: 'Experience', value: '4+ years building MEAN-stack applications' },
    { label: 'Focus', value: 'Angular architecture & Node.js REST APIs' },
    { label: 'Strengths', value: 'Reusable components, performance, accessibility' },
    { label: 'Availability', value: 'Open to full-time & contract roles' },
  ];
}
