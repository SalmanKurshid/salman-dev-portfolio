import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of, delay, map, catchError } from 'rxjs';

import { ContactPayload } from '@core/models/portfolio.models';
import { environment } from '@env/environment';

export interface ContactResult {
  ok: boolean;
  message: string;
}

const SUCCESS_MESSAGE = "Thanks for reaching out! I'll get back to you shortly.";
const ERROR_MESSAGE = 'Something went wrong. Please email me directly.';

/**
 * Submits the contact form. Delivery path, in priority order:
 *   1. Web3Forms (environment.web3formsKey) — emails submissions to you, no server.
 *   2. Custom backend (environment.contactApiUrl) — POSTs to your Express/Mongo API.
 *   3. Simulated success — keeps the UX functional on a static deploy with neither.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);

  send(payload: ContactPayload): Observable<ContactResult> {
    if (environment.web3formsKey) {
      return this.sendViaWeb3Forms(payload);
    }
    if (environment.contactApiUrl) {
      return this.sendViaBackend(payload);
    }
    // No delivery configured — simulate success so the form still feels complete.
    return of<ContactResult>({ ok: true, message: SUCCESS_MESSAGE }).pipe(delay(900));
  }

  private sendViaWeb3Forms(payload: ContactPayload): Observable<ContactResult> {
    return this.http
      .post<{ success: boolean; message?: string }>('https://api.web3forms.com/submit', {
        access_key: environment.web3formsKey,
        // Shown as the email subject in your inbox.
        subject: `Portfolio contact: ${payload.subject}`,
        from_name: payload.name,
        name: payload.name,
        email: payload.email,
        message: payload.message,
        // Honeypot: Web3Forms rejects the submission when this is non-empty.
        // It comes from a hidden checkbox in the form that only bots tick.
        botcheck: payload.botcheck,
      })
      .pipe(
        map((res) => ({ ok: res.success, message: res.success ? SUCCESS_MESSAGE : ERROR_MESSAGE })),
        catchError(() => of<ContactResult>({ ok: false, message: ERROR_MESSAGE })),
      );
  }

  private sendViaBackend(payload: ContactPayload): Observable<ContactResult> {
    return this.http
      .post<{ success: boolean; message?: string }>(
        `${environment.contactApiUrl}/api/contact`,
        payload,
      )
      .pipe(
        map((res) => ({ ok: res.success, message: res.message ?? SUCCESS_MESSAGE })),
        catchError(() => of<ContactResult>({ ok: false, message: ERROR_MESSAGE })),
      );
  }
}
