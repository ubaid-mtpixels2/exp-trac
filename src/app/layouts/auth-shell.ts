import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet],
  template: `
    <div class="min-h-dvh flex">
      <div class="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center p-12">
        <div class="relative z-10 max-w-md">
          <div class="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center mb-8">
            <svg class="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M10.75 10.818a4.5 4.5 0 01-1.5 0V6a.75.75 0 011.5 0v4.818zM11 2a1 1 0 10-2 0v.531a4.5 4.5 0 103.262 7.223l.376.376a.75.75 0 101.06-1.06l-.376-.376A4.5 4.5 0 0011 2.531V2z" />
            </svg>
          </div>
          <h1 class="text-3xl font-bold text-white mb-4">
            Smart expense tracking, powered by AI.
          </h1>
          <p class="text-white/70 text-lg leading-relaxed">
            Automatically categorize your spending, uncover financial insights, and take control of your money.
          </p>
          <div class="mt-10 flex gap-4">
            <div class="flex -space-x-2">
              @for (color of avatarColors; track color) {
                <div class="h-8 w-8 rounded-full border-2 border-primary" [style.background]="color"></div>
              }
            </div>
            <div>
              <p class="text-sm font-medium text-white">2,400+ users</p>
              <p class="text-xs text-white/60">tracking their finances</p>
            </div>
          </div>
        </div>
        <div class="absolute inset-0 bg-linear-to-br from-primary via-purple-600 to-indigo-800 opacity-90"></div>
        <div class="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-white/5"></div>
        <div class="absolute -top-10 -left-10 h-60 w-60 rounded-full bg-white/5"></div>
      </div>

      <div class="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12 bg-white">
        <div class="w-full max-w-md">
          <router-outlet />
        </div>
      </div>
    </div>
  `,
})
export class AuthShellComponent {
  protected readonly avatarColors = ['#818cf8', '#a78bfa', '#c084fc', '#e879f9'];
}
