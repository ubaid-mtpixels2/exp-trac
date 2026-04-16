import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthStore } from '../../core/auth/auth.store';
import { ButtonComponent } from '../../shared/ui/button';
import { InputComponent } from '../../shared/ui/input';

@Component({
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink, ButtonComponent, InputComponent],
  template: `
    <div>
      <div class="mb-8">
        <div class="lg:hidden flex items-center gap-2 mb-6">
          <div class="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <svg class="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M10.75 10.818a4.5 4.5 0 01-1.5 0V6a.75.75 0 011.5 0v4.818zM11 2a1 1 0 10-2 0v.531a4.5 4.5 0 103.262 7.223l.376.376a.75.75 0 101.06-1.06l-.376-.376A4.5 4.5 0 0011 2.531V2z" />
            </svg>
          </div>
          <span class="text-lg font-semibold text-heading">ExpenseTracker</span>
        </div>
        <h1 class="text-2xl font-bold text-heading">Welcome back</h1>
        <p class="text-muted mt-1.5">Sign in to your account to continue</p>
      </div>

      @if (authStore.error()) {
        <div class="mb-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-destructive" role="alert">
          {{ authStore.error() }}
        </div>
      }

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-5">
        <ui-input
          label="Email"
          type="email"
          placeholder="you@example.com"
          formControlName="email"
          inputId="login-email"
          [hasError]="isFieldInvalid('email')"
          [errorMessage]="getEmailError()"
        />

        <ui-input
          label="Password"
          type="password"
          placeholder="Enter your password"
          formControlName="password"
          inputId="login-password"
          [hasError]="isFieldInvalid('password')"
          errorMessage="Password is required"
        />

        <ui-button
          type="submit"
          [fullWidth]="true"
          [loading]="authStore.loading()"
          [disabled]="form.invalid"
        >
          Sign in
        </ui-button>
      </form>

      <p class="mt-6 text-center text-sm text-muted">
        Don't have an account?
        <a routerLink="/auth/signup" class="font-medium text-primary hover:text-primary-hover transition-colors">
          Create one
        </a>
      </p>
    </div>
  `,
})
export class LoginComponent {
  protected readonly authStore = inject(AuthStore);
  private readonly fb = inject(FormBuilder);

  protected readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.authStore.login(this.form.getRawValue());
  }

  protected isFieldInvalid(field: 'email' | 'password'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  protected getEmailError(): string {
    const ctrl = this.form.controls.email;
    if (ctrl.hasError('required')) return 'Email is required';
    if (ctrl.hasError('email')) return 'Enter a valid email address';
    return '';
  }
}
