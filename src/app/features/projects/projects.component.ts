import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, startWith } from 'rxjs';

import { DataService } from '@core/services/data.service';
import { Project, ProjectCategory } from '@core/models/portfolio.models';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';
import { ProjectCardComponent } from './project-card/project-card.component';

type Filter = 'all' | ProjectCategory;

interface ProjectsState {
  status: 'loading' | 'loaded';
  items: readonly Project[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SectionHeadingComponent,
    SkeletonComponent,
    ProjectCardComponent,
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  private readonly data = inject(DataService);

  readonly state = toSignal(
    this.data.getProjects().pipe(
      map((items): ProjectsState => ({ status: 'loaded', items })),
      startWith<ProjectsState>({ status: 'loading', items: [] }),
    ),
    { initialValue: { status: 'loading', items: [] } as ProjectsState },
  );

  readonly activeFilter = signal<Filter>('all');
  readonly query = signal('');

  private readonly filterLabels: Record<ProjectCategory, string> = {
    fullstack: 'Full-Stack',
    frontend: 'Frontend',
    backend: 'Backend',
    realtime: 'Real-Time',
  };

  /** Filters are derived from the categories actually present in the data. */
  readonly filters = computed<readonly { key: Filter; label: string }[]>(() => {
    const present = new Set(this.state().items.map((p) => p.category));
    const order: ProjectCategory[] = ['fullstack', 'frontend', 'backend', 'realtime'];
    return [
      { key: 'all' as Filter, label: 'All' },
      ...order
        .filter((c) => present.has(c))
        .map((c) => ({ key: c as Filter, label: this.filterLabels[c] })),
    ];
  });

  readonly skeletons = [0, 1, 2, 3];

  readonly filtered = computed(() => {
    const term = this.query().trim().toLowerCase();
    const filter = this.activeFilter();
    return this.state().items.filter((p) => {
      const matchesFilter = filter === 'all' || p.category === filter;
      const matchesQuery =
        !term ||
        p.title.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.tech.some((t) => t.toLowerCase().includes(term));
      return matchesFilter && matchesQuery;
    });
  });

  setFilter(filter: Filter): void {
    this.activeFilter.set(filter);
  }

  onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  clearSearch(): void {
    this.query.set('');
  }
}
