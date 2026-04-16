import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, startWith } from 'rxjs';
import { AuthStore } from '../../core/auth/auth.store';
import { ButtonComponent } from '../../shared/ui/button';
import { InputComponent } from '../../shared/ui/input';
import { getPasswordStrength } from '../../shared/utils/validators';

@Component({
  selector: 'app-signup',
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
        <h1 class="text-2xl font-bold text-heading">Create your account</h1>
        <p class="text-muted mt-1.5">Start tracking your expenses in minutes</p>
      </div>

      @if (authStore.error()) {
        <div class="mb-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-destructive" role="alert">
          {{ authStore.error() }}
        </div>
      }

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-5">
        <ui-input
          label="Full name"
          placeholder="John Doe"
          formControlName="name"
          inputId="signup-name"
          [hasError]="isFieldInvalid('name')"
          errorMessage="Name is required"
        />

        <ui-input
          label="Email"
          type="email"
          placeholder="you@example.com"
          formControlName="email"
          inputId="signup-email"
          [hasError]="isFieldInvalid('email')"
          [errorMessage]="getEmailError()"
        />

        <div>
          <ui-input
            label="Password"
            type="password"
            placeholder="Create a strong password"
            formControlName="password"
            inputId="signup-password"
            [hasError]="isFieldInvalid('password')"
            [errorMessage]="getPasswordError()"
          />
          @if (passwordStrength().label) {
            <div class="mt-2">
              <div class="flex items-center justify-between mb-1.5">
                <span class="text-xs text-muted">Password strength</span>
                <span class="text-xs font-medium"
                  [class.text-destructive]="passwordStrength().label === 'Weak'"
                  [class.text-warning]="passwordStrength().label === 'Fair'"
                  [class.text-primary]="passwordStrength().label === 'Good'"
                  [class.text-success]="passwordStrength().label === 'Strong'"
                >
                  {{ passwordStrength().label }}
                </span>
              </div>
              <div class="flex gap-1.5">
                @for (i of strengthBars; track i) {
                  <div
                    class="h-1.5 flex-1 rounded-full transition-colors duration-300"
                    [class.bg-slate-200]="i >= passwordStrength().score"
                    [class.bg-destructive]="i < passwordStrength().score && passwordStrength().score <= 2"
                    [class.bg-warning]="i < passwordStrength().score && passwordStrength().score === 3"
                    [class.bg-primary]="i < passwordStrength().score && passwordStrength().score === 4"
                    [class.bg-success]="i < passwordStrength().score && passwordStrength().score >= 5"
                  ></div>
                }
              </div>
            </div>
          }
        </div>

        <ui-button
          type="submit"
          [fullWidth]="true"
          [loading]="authStore.loading()"
          [disabled]="form.invalid"
        >
          Create account
        </ui-button>
      </form>

      <p class="mt-6 text-center text-sm text-muted">
        Already have an account?
        <a routerLink="/auth/login" class="font-medium text-primary hover:text-primary-hover transition-colors">
          Sign in
        </a>
      </p>
    </div>
  `,
})
export class SignupComponent {
  protected readonly authStore = inject(AuthStore);
  private readonly fb = inject(FormBuilder);

  protected readonly strengthBars = [0, 1, 2, 3, 4];

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  private readonly passwordValue = toSignal(
    this.form.controls.password.valueChanges.pipe(startWith('')),
    { initialValue: '' },
  );

  protected readonly passwordStrength = computed(() =>
    getPasswordStrength(this.passwordValue()),
  );

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.authStore.signup(this.form.getRawValue());
  }

  protected isFieldInvalid(field: 'name' | 'email' | 'password'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  protected getEmailError(): string {
    const ctrl = this.form.controls.email;
    if (ctrl.hasError('required')) return 'Email is required';
    if (ctrl.hasError('email')) return 'Enter a valid email address';
    return '';
  }

  protected getPasswordError(): string {
    const ctrl = this.form.controls.password;
    if (ctrl.hasError('required')) return 'Password is required';
    if (ctrl.hasError('minlength')) return 'Password must be at least 8 characters';
    return '';
  }
}
