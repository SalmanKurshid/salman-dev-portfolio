import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { RevealDirective } from '@shared/directives/reveal.directive';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeadingComponent, RevealDirective],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss',
})
export class TestimonialsComponent {
  private readonly portfolio = inject(PortfolioService);
  readonly testimonials = this.portfolio.testimonials;

  relationshipLabel(rel: string): string {
    return rel === 'manager'
      ? 'Manager feedback'
      : rel === 'client'
        ? 'Client review'
        : 'Team recommendation';
  }
}
