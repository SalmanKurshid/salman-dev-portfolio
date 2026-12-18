import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { LowerCasePipe } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { ContactService } from '@core/services/contact.service';
import { PortfolioService } from '@core/services/portfolio.service';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { IconComponent } from '@shared/components/icon/icon.component';
import { RevealDirective } from '@shared/directives/reveal.directive';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    LowerCasePipe,
    SectionHeadingComponent,
    IconComponent,
    RevealDirective,
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly contact = inject(ContactService);
  private readonly portfolio = inject(PortfolioService);

  readonly profile = this.portfolio.profile;
  readonly state = signal<SubmitState>('idle');
  readonly feedback = signal('');

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    botcheck: [false],
  });

  controlInvalid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || control.dirty);
  }

  errorFor(name: keyof typeof this.form.controls): string {
    const control = this.form.controls[name];
    if (!control.errors) return '';
    if (control.errors['required']) return 'This field is required.';
    if (control.errors['email']) return 'Please enter a valid email address.';
    if (control.errors['minlength']) {
      return `Must be at least ${control.errors['minlength'].requiredLength} characters.`;
    }
    return 'Invalid value.';
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.state.set('sending');
    this.feedback.set('');

    const { botcheck, ...fields } = this.form.getRawValue();
    this.contact.send({ ...fields, botcheck: botcheck ? 'on' : '' }).subscribe((result) => {
      if (result.ok) {
        this.state.set('success');
        this.feedback.set(result.message);
        this.form.reset();
      } else {
        this.state.set('error');
        this.feedback.set(result.message);
      }
    });
  }
}
