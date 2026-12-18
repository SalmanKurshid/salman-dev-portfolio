import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, startWith } from 'rxjs';

import { GithubService } from '@core/services/github.service';
import { GithubStats } from '@core/models/portfolio.models';
import { GITHUB_PROFILE_URL } from '@data/github.data';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';
import { IconComponent } from '@shared/components/icon/icon.component';
import { CountUpDirective } from '@shared/directives/count-up.directive';
import { RevealDirective } from '@shared/directives/reveal.directive';

type GithubState =
  | { status: 'loading' }
  | { status: 'loaded'; stats: GithubStats }
  | { status: 'error' };

@Component({
  selector: 'app-github',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SectionHeadingComponent,
    SkeletonComponent,
    IconComponent,
    CountUpDirective,
    RevealDirective,
  ],
  templateUrl: './github.component.html',
  styleUrl: './github.component.scss',
})
export class GithubComponent {
  private readonly github = inject(GithubService);

  readonly profileUrl = GITHUB_PROFILE_URL;

  readonly state = toSignal(
    this.github.getStats().pipe(
      map((stats): GithubState => (stats ? { status: 'loaded', stats } : { status: 'error' })),
      startWith<GithubState>({ status: 'loading' }),
    ),
    { initialValue: { status: 'loading' } as GithubState },
  );

  readonly stats = computed(() => {
    const s = this.state();
    return s.status === 'loaded' ? s.stats : null;
  });
}
