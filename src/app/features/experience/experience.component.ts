import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, startWith, catchError, of } from 'rxjs';

import { DataService } from '@core/services/data.service';
import { Experience } from '@core/models/portfolio.models';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';
import { RevealDirective } from '@shared/directives/reveal.directive';

interface ExperienceState {
  status: 'loading' | 'loaded' | 'error';
  items: readonly Experience[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeadingComponent, SkeletonComponent, RevealDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  private readonly data = inject(DataService);

  readonly state = toSignal(
    this.data.getExperience().pipe(
      map((items): ExperienceState => ({ status: 'loaded', items })),
      catchError(() => of<ExperienceState>({ status: 'error', items: [] })),
      startWith<ExperienceState>({ status: 'loading', items: [] }),
    ),
    { initialValue: { status: 'loading', items: [] } as ExperienceState },
  );

  readonly skeletons = [0, 1, 2];
}
