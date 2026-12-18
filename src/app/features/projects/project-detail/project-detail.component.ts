import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { DataService } from '@core/services/data.service';
import { ProjectCategory } from '@core/models/portfolio.models';
import { SeoService } from '@core/services/seo.service';
import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly data = inject(DataService);
  private readonly seo = inject(SeoService);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')),
    { initialValue: '' },
  );
  private readonly projects = toSignal(this.data.getProjects(), {
    initialValue: [],
  });

  readonly project = computed(() =>
    this.projects().find((p) => p.slug === this.slug()),
  );
  readonly notFound = computed(
    () => this.projects().length > 0 && !this.project(),
  );

  private static readonly CATEGORY_LABELS: Record<ProjectCategory, string> = {
    ai: 'Generative AI',
    fullstack: 'Full-stack',
    frontend: 'Frontend',
    backend: 'Backend',
  };

  categoryLabel(category: ProjectCategory): string {
    return ProjectDetailComponent.CATEGORY_LABELS[category];
  }

  constructor() {
    effect(() => {
      const p = this.project();
      if (p) {
        this.seo.update({
          title: `${p.title} — Salman Barbhuiya`,
          description: p.description,
          url: `https://salman-barbhuiya-portfolio.vercel.app/projects/${p.slug}`,
          image: p.image,
        });
      }
    });
  }
}
