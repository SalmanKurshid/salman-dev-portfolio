import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, startWith } from 'rxjs';

import { GithubService } from '@core/services/github.service';
import { GithubStats } from '@core/models/portfolio.models';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';
import { IconComponent } from '@shared/components/icon/icon.component';
import { CountUpDirective } from '@shared/directives/count-up.directive';
import { RevealDirective } from '@shared/directives/reveal.directive';

interface GithubState {
  status: 'loading' | 'loaded';
  stats: GithubStats | null;
}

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

  readonly state = toSignal(
    this.github.getStats().pipe(
      map((stats): GithubState => ({ status: 'loaded', stats })),
      startWith<GithubState>({ status: 'loading', stats: null }),
    ),
    { initialValue: { status: 'loading', stats: null } as GithubState },
  );

  readonly stats = computed(() => this.state().stats);
}
