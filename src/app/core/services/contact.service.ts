import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of, delay, map, catchError } from 'rxjs';

import { ContactPayload } from '@core/models/portfolio.models';
import { environment } from '@env/environment';

export interface ContactResult {
  ok: boolean;
  message: string;
}

/**
 * Submits the contact form. When a backend URL is configured it POSTs there;
 * otherwise it simulates a successful submission so the UX is fully functional
 * in a static-only deployment.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);

  send(payload: ContactPayload): Observable<ContactResult> {
    if (!environment.contactApiUrl) {
      // Simulated success path for static hosting (no backend).
      return of<ContactResult>({
        ok: true,
        message: "Thanks for reaching out! I'll get back to you shortly.",
      }).pipe(delay(900));
    }

    return this.http
      .post<{ success: boolean; message?: string }>(
        `${environment.contactApiUrl}/api/contact`,
        payload,
      )
      .pipe(
        map((res) => ({
          ok: res.success,
          message:
            res.message ?? "Thanks for reaching out! I'll get back to you shortly.",
        })),
        catchError(() =>
          of<ContactResult>({
            ok: false,
            message: 'Something went wrong. Please email me directly.',
          }),
        ),
      );
  }
}
