import { Component, ChangeDetectionStrategy, input, output, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    route: '/dashboard',
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1',
  },
  {
    label: 'Expenses',
    route: '/expenses',
    icon: 'M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z',
  },
  {
    label: 'Insights',
    route: '/insights',
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  },
];

@Component({
  selector: 'app-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside
      class="fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-border flex flex-col transition-transform duration-300 lg:translate-x-0"
      [class.-translate-x-full]="!mobileOpen()"
      [class.translate-x-0]="mobileOpen()"
    >
      <div class="flex items-center gap-2.5 px-6 h-16 border-b border-border shrink-0">
        <div class="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
          <svg class="h-4.5 w-4.5 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M10.75 10.818a4.5 4.5 0 01-1.5 0V6a.75.75 0 011.5 0v4.818zM11 2a1 1 0 10-2 0v.531a4.5 4.5 0 103.262 7.223l.376.376a.75.75 0 101.06-1.06l-.376-.376A4.5 4.5 0 0011 2.531V2z" />
          </svg>
        </div>
        <span class="text-lg font-semibold text-heading tracking-tight">ExpenseTracker</span>
      </div>

      <nav class="flex-1 px-3 py-4 space-y-1" aria-label="Main navigation">
        @for (item of navItems; track item.route) {
          <a
            [routerLink]="item.route"
            routerLinkActive="bg-primary-light text-primary"
            [routerLinkActiveOptions]="{ exact: item.route === '/dashboard' }"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted transition-all duration-200 hover:bg-surface-hover hover:text-heading group"
            (click)="closeMobile.emit()"
          >
            <svg class="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" [attr.d]="item.icon" />
            </svg>
            {{ item.label }}
          </a>
        }
      </nav>

      <div class="px-3 py-4 border-t border-border">
        <div class="flex items-center gap-3 px-3 py-2 rounded-lg bg-surface">
          <div class="h-8 w-8 rounded-full bg-primary-light flex items-center justify-center">
            <span class="text-xs font-semibold text-primary">AI</span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-xs font-medium text-heading truncate">AI Assistant</p>
            <p class="text-xs text-muted">Categorizing expenses</p>
          </div>
          <div class="h-2 w-2 rounded-full bg-success"></div>
        </div>
      </div>
    </aside>

    @if (mobileOpen()) {
      <button
        type="button"
        class="fixed inset-0 z-30 bg-black/30 lg:hidden cursor-default border-none"
        (click)="closeMobile.emit()"
        aria-label="Close navigation menu"
      ></button>
    }
  `,
})
export class SidebarComponent {
  readonly mobileOpen = input(false);
  readonly closeMobile = output();

  protected readonly navItems = NAV_ITEMS;
}
