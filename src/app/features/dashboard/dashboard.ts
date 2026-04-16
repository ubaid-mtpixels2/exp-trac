import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ExpenseStore, ExpenseFormComponent, CATEGORY_CONFIG } from '../expenses';
import { AuthStore } from '../../core/auth/auth.store';
import { CardComponent } from '../../shared/ui/card';
import { ButtonComponent } from '../../shared/ui/button';
import { ModalComponent } from '../../shared/ui/modal';

@Component({
  selector: 'app-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CurrencyPipe, DatePipe, DecimalPipe, RouterLink,
    CardComponent, ButtonComponent, ModalComponent,
    ExpenseFormComponent,
  ],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-heading">
            Welcome back, {{ userName() }}
          </h1>
          <p class="text-muted mt-1">Here's your financial overview</p>
        </div>
        <ui-button (click)="showForm.set(true)">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Expense
        </ui-button>
      </div>

      <!-- Metric Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ui-card>
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm font-medium text-muted">Total Spend</p>
              <p class="text-2xl font-bold text-heading mt-1">{{ expenseStore.totalSpend() | currency:'USD':'symbol':'1.0-0' }}</p>
            </div>
            <div class="h-10 w-10 rounded-lg bg-primary-light flex items-center justify-center">
              <svg class="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p class="text-xs text-muted mt-3">{{ expenseStore.expenseCount() }} transactions tracked</p>
        </ui-card>

        <ui-card>
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm font-medium text-muted">This Month</p>
              <p class="text-2xl font-bold text-heading mt-1">{{ expenseStore.monthlySpend() | currency:'USD':'symbol':'1.0-0' }}</p>
            </div>
            <div class="h-10 w-10 rounded-lg flex items-center justify-center"
              [class.bg-success-light]="expenseStore.monthlyDelta() <= 0"
              [class.bg-red-50]="expenseStore.monthlyDelta() > 0"
            >
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"
                [class.text-success]="expenseStore.monthlyDelta() <= 0"
                [class.text-destructive]="expenseStore.monthlyDelta() > 0"
              >
                @if (expenseStore.monthlyDelta() <= 0) {
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6L9 12.75l4.286-4.286a11.948 11.948 0 014.306 6.43l.776 2.898M18 6h4.5v4.5" />
                } @else {
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22M18 18h4.5v-4.5" />
                }
              </svg>
            </div>
          </div>
          <p class="text-xs mt-3"
            [class.text-success]="expenseStore.monthlyDelta() <= 0"
            [class.text-destructive]="expenseStore.monthlyDelta() > 0"
          >
            @if (expenseStore.monthlyDelta() !== 0) {
              {{ expenseStore.monthlyDelta() > 0 ? '+' : '' }}{{ expenseStore.monthlyDelta() | number:'1.0-1' }}% vs last month
            } @else {
              No change from last month
            }
          </p>
        </ui-card>

        <ui-card>
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm font-medium text-muted">Top Category</p>
              @if (expenseStore.topCategory(); as top) {
                <p class="text-2xl font-bold text-heading mt-1">{{ top.label }}</p>
              } @else {
                <p class="text-2xl font-bold text-heading mt-1">--</p>
              }
            </div>
            <div class="h-10 w-10 rounded-lg bg-purple-50 flex items-center justify-center">
              <svg class="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 6h.008v.008H6V6z" />
              </svg>
            </div>
          </div>
          @if (expenseStore.topCategory(); as top) {
            <p class="text-xs text-muted mt-3">{{ top.amount | currency:'USD':'symbol':'1.0-0' }} spent</p>
          }
        </ui-card>
      </div>

      <!-- Recent Activity + Category Breakdown -->
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <!-- Recent Activity -->
        <div class="lg:col-span-3">
          <ui-card>
            <div class="flex items-center justify-between mb-5">
              <h2 class="text-base font-semibold text-heading">Recent Activity</h2>
              <a routerLink="/expenses" class="text-sm font-medium text-primary hover:text-primary-hover transition-colors">
                View all
              </a>
            </div>

            @if (expenseStore.recentExpenses().length > 0) {
              <div class="space-y-1">
                @for (expense of expenseStore.recentExpenses(); track expense.id) {
                  <div class="flex items-center gap-3 py-3 border-b border-border-light last:border-0">
                    <div class="h-9 w-9 rounded-lg flex items-center justify-center shrink-0"
                      [class]="getCategoryBg(expense.category)"
                    >
                      <span class="text-xs font-semibold" [class]="getCategoryColor(expense.category)">
                        {{ expense.category[0].toUpperCase() }}
                      </span>
                    </div>
                    <div class="flex-1 min-w-0">
                      <p class="text-sm font-medium text-heading truncate">{{ expense.title }}</p>
                      <p class="text-xs text-muted">{{ expense.date | date:'MMM d, y' }}</p>
                    </div>
                    <span class="text-sm font-semibold text-heading">
                      -{{ expense.amount | currency:'USD':'symbol':'1.2-2' }}
                    </span>
                  </div>
                }
              </div>
            } @else {
              <div class="text-center py-8">
                <p class="text-muted text-sm">No expenses yet. Add your first one!</p>
              </div>
            }
          </ui-card>
        </div>

        <!-- Category Breakdown -->
        <div class="lg:col-span-2">
          @defer (on viewport) {
            <ui-card>
              <h2 class="text-base font-semibold text-heading mb-5">Spending by Category</h2>
              <div class="space-y-4">
                @for (item of expenseStore.categoryBreakdown(); track item.category) {
                  <div>
                    <div class="flex items-center justify-between mb-1.5">
                      <span class="text-sm text-heading">{{ item.config.label }}</span>
                      <span class="text-sm font-medium text-heading">{{ item.percentage | number:'1.0-0' }}%</span>
                    </div>
                    <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        class="h-full rounded-full transition-all duration-500 ease-out"
                        [class]="getBarColor(item.category)"
                        [style.width.%]="item.percentage"
                      ></div>
                    </div>
                  </div>
                }
              </div>
            </ui-card>
          } @placeholder {
            <ui-card>
              <div class="animate-pulse space-y-4">
                <div class="h-5 w-40 bg-slate-200 rounded"></div>
                @for (i of [1,2,3,4]; track i) {
                  <div>
                    <div class="h-3 w-24 bg-slate-200 rounded mb-2"></div>
                    <div class="h-2 w-full bg-slate-100 rounded-full"></div>
                  </div>
                }
              </div>
            </ui-card>
          }
        </div>
      </div>
    </div>

    <ui-modal [open]="showForm()" title="Add Expense" (closed)="showForm.set(false)">
      <app-expense-form (saved)="showForm.set(false)" (cancelled)="showForm.set(false)" />
    </ui-modal>
  `,
})
export class DashboardComponent {
  protected readonly authStore = inject(AuthStore);
  protected readonly expenseStore = inject(ExpenseStore);
  protected readonly showForm = signal(false);

  protected readonly userName = computed(() => {
    const name = this.authStore.user()?.name;
    return name ? name.split(' ')[0] : 'there';
  });

  protected getCategoryBg(category: string): string {
    return CATEGORY_CONFIG[category as keyof typeof CATEGORY_CONFIG]?.bgColor ?? 'bg-slate-100';
  }

  protected getCategoryColor(category: string): string {
    return CATEGORY_CONFIG[category as keyof typeof CATEGORY_CONFIG]?.color ?? 'text-slate-600';
  }

  protected getBarColor(category: string): string {
    const map: Record<string, string> = {
      food: 'bg-orange-500', transport: 'bg-blue-500', entertainment: 'bg-purple-500',
      shopping: 'bg-pink-500', health: 'bg-green-500', education: 'bg-indigo-500',
      utilities: 'bg-amber-500', housing: 'bg-teal-500', other: 'bg-slate-400',
    };
    return map[category] ?? 'bg-slate-400';
  }
}
