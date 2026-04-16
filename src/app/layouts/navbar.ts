import { Component, ChangeDetectionStrategy, inject, output } from '@angular/core';
import { AuthStore } from '../core/auth/auth.store';

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-0 z-20 h-16 bg-white/80 backdrop-blur-md border-b border-border flex items-center px-4 lg:px-6">
      <button
        type="button"
        class="lg:hidden mr-3 rounded-lg p-2 text-muted hover:bg-surface-hover hover:text-heading transition-colors cursor-pointer"
        (click)="menuToggle.emit()"
        aria-label="Toggle navigation menu"
      >
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </button>

      <div class="flex-1"></div>

      <div class="flex items-center gap-3">
        <button
          type="button"
          class="relative rounded-lg p-2 text-muted hover:bg-surface-hover hover:text-heading transition-colors cursor-pointer"
          aria-label="Notifications"
        >
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
          </svg>
          <span class="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive"></span>
        </button>

        <div class="h-6 w-px bg-border"></div>

        <div class="flex items-center gap-2">
          <div class="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
            <span class="text-xs font-semibold text-white">
              {{ userInitials() }}
            </span>
          </div>
          <div class="hidden sm:block">
            <p class="text-sm font-medium text-heading leading-tight">{{ authStore.user()?.name ?? 'User' }}</p>
            <p class="text-xs text-muted leading-tight">{{ authStore.user()?.email ?? '' }}</p>
          </div>
        </div>

        <button
          type="button"
          class="rounded-lg p-2 text-muted hover:bg-surface-hover hover:text-heading transition-colors cursor-pointer"
          (click)="authStore.logout()"
          aria-label="Log out"
        >
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
          </svg>
        </button>
      </div>
    </header>
  `,
})
export class NavbarComponent {
  protected readonly authStore = inject(AuthStore);
  readonly menuToggle = output();

  protected userInitials(): string {
    const name = this.authStore.user()?.name ?? '';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'U';
  }
}
