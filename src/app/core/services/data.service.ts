import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, shareReplay, catchError, of } from 'rxjs';

import { Experience, Project } from '@core/models/portfolio.models';

export type LoadState = 'loading' | 'loaded' | 'error';

/**
 * Loads JSON-editable content (experience + projects) at runtime so the data
 * can be edited without a rebuild. Responses are cached via shareReplay.
 */
@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly http = inject(HttpClient);

  private experience$?: Observable<readonly Experience[]>;
  private projects$?: Observable<readonly Project[]>;

  getExperience(): Observable<readonly Experience[]> {
    this.experience$ ??= this.http
      .get<Experience[]>('data/experience.json')
      .pipe(
        catchError(() => of([] as Experience[])),
        shareReplay(1),
      );
    return this.experience$;
  }

  getProjects(): Observable<readonly Project[]> {
    this.projects$ ??= this.http
      .get<Project[]>('data/projects.json')
      .pipe(
        catchError(() => of([] as Project[])),
        shareReplay(1),
      );
    return this.projects$;
  }
}
