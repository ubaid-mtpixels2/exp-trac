import { Injectable, inject, signal, computed, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import type { User, LoginRequest, SignupRequest } from './auth.models';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly _user = signal<User | null>(null);
  private readonly _token = signal<string | null>(null);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly user = this._user.asReadonly();
  readonly token = this._token.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly isAuthenticated = computed(() => !!this._token());

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const token = localStorage.getItem('et_token');
        const raw = localStorage.getItem('et_user');
        if (token && raw) {
          this._token.set(token);
          this._user.set(JSON.parse(raw) as User);
        }
      } catch {
        this.clearStorage();
      }
    }
  }

  login(credentials: LoginRequest): void {
    this._loading.set(true);
    this._error.set(null);

    this.authService.login(credentials).subscribe({
      next: (res) => {
        this.setSession(res.user, res.token);
        this._loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this._error.set(err?.error?.message ?? 'Login failed. Please try again.');
        this._loading.set(false);
      },
    });
  }

  signup(data: SignupRequest): void {
    this._loading.set(true);
    this._error.set(null);

    this.authService.signup(data).subscribe({
      next: (res) => {
        this.setSession(res.user, res.token);
        this._loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this._error.set(err?.error?.message ?? 'Signup failed. Please try again.');
        this._loading.set(false);
      },
    });
  }

  logout(): void {
    this._user.set(null);
    this._token.set(null);
    this._error.set(null);
    this.clearStorage();
    this.router.navigate(['/auth/login']);
  }

  clearError(): void {
    this._error.set(null);
  }

  private setSession(user: User, token: string): void {
    this._user.set(user);
    this._token.set(token);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('et_token', token);
      localStorage.setItem('et_user', JSON.stringify(user));
    }
  }

  private clearStorage(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('et_token');
      localStorage.removeItem('et_user');
    }
  }
}
