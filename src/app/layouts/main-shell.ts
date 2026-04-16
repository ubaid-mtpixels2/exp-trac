import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar';
import { NavbarComponent } from './navbar';

@Component({
  selector: 'app-main-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, SidebarComponent, NavbarComponent],
  template: `
    <div class="min-h-dvh bg-surface">
      <app-sidebar
        [mobileOpen]="sidebarOpen()"
        (closeMobile)="sidebarOpen.set(false)"
      />

      <div class="lg:pl-64 flex flex-col min-h-dvh">
        <app-navbar (menuToggle)="sidebarOpen.update(v => !v)" />

        <main class="flex-1 p-4 sm:p-6 lg:p-8">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class MainShellComponent {
  protected readonly sidebarOpen = signal(false);
}
