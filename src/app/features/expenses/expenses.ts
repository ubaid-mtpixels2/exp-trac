import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseStore } from './expense.store';
import {
  CATEGORY_CONFIG,
  EXPENSE_CATEGORIES,
  type Expense,
  type ExpenseCategory,
} from './expense.models';
import { CardComponent } from '../../shared/ui/card';
import { ButtonComponent } from '../../shared/ui/button';
import { BadgeComponent } from '../../shared/ui/badge';
import { ModalComponent } from '../../shared/ui/modal';
import { ExpenseFormComponent } from './expense-form';
import { ToastService } from '../../shared/ui/toast.service';

@Component({
  selector: 'app-expenses',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CurrencyPipe, DatePipe, FormsModule,
    CardComponent, ButtonComponent, BadgeComponent, ModalComponent,
    ExpenseFormComponent,
  ],
  template: `
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-heading">Expenses</h1>
          <p class="text-muted mt-1">{{ expenseStore.filteredExpenses().length }} transactions</p>
        </div>
        <ui-button (click)="openForm(null)">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Expense
        </ui-button>
      </div>

      <!-- Filters -->
      <ui-card>
        <div class="flex flex-col sm:flex-row gap-3">
          <div class="flex-1">
            <div class="relative">
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <input
                type="text"
                placeholder="Search expenses..."
                [ngModel]="expenseStore.filters().search"
                (ngModelChange)="expenseStore.setFilters({ search: $event })"
                class="w-full rounded-lg border border-border bg-white pl-10 pr-3.5 py-2.5 text-sm text-heading placeholder:text-muted-foreground transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                aria-label="Search expenses"
              />
            </div>
          </div>
          <select
            [ngModel]="expenseStore.filters().category"
            (ngModelChange)="expenseStore.setFilters({ category: $event })"
            class="rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-heading transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer"
            aria-label="Filter by category"
          >
            <option value="">All Categories</option>
            @for (cat of categories; track cat) {
              <option [value]="cat">{{ getCategoryLabel(cat) }}</option>
            }
          </select>
          <select
            [ngModel]="expenseStore.filters().sortBy"
            (ngModelChange)="expenseStore.setFilters({ sortBy: $event })"
            class="rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-heading transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer"
            aria-label="Sort by"
          >
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
            <option value="title">Sort by Title</option>
          </select>
        </div>
      </ui-card>

      <!-- Desktop Table -->
      <div class="hidden md:block">
        <ui-card>
          @if (expenseStore.filteredExpenses().length > 0) {
            <div class="overflow-x-auto -mx-6 -mt-6 -mb-6">
              <table class="w-full" role="table">
                <thead>
                  <tr class="border-b border-border">
                    <th class="text-left text-xs font-medium text-muted uppercase tracking-wider px-6 py-3">Title</th>
                    <th class="text-left text-xs font-medium text-muted uppercase tracking-wider px-6 py-3">Category</th>
                    <th class="text-left text-xs font-medium text-muted uppercase tracking-wider px-6 py-3">Date</th>
                    <th class="text-right text-xs font-medium text-muted uppercase tracking-wider px-6 py-3">Amount</th>
                    <th class="text-right text-xs font-medium text-muted uppercase tracking-wider px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  @for (expense of expenseStore.filteredExpenses(); track expense.id) {
                    <tr class="border-b border-border-light last:border-0 hover:bg-surface-hover/50 transition-colors">
                      <td class="px-6 py-4">
                        <span class="text-sm font-medium text-heading">{{ expense.title }}</span>
                      </td>
                      <td class="px-6 py-4">
                        <ui-badge>{{ getCategoryLabel(expense.category) }}</ui-badge>
                      </td>
                      <td class="px-6 py-4 text-sm text-muted">
                        {{ expense.date | date:'MMM d, y' }}
                      </td>
                      <td class="px-6 py-4 text-right">
                        <span class="text-sm font-semibold text-heading">{{ expense.amount | currency:'USD' }}</span>
                      </td>
                      <td class="px-6 py-4 text-right">
                        <div class="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            class="rounded-lg p-1.5 text-muted hover:text-primary hover:bg-primary-light transition-colors cursor-pointer"
                            (click)="openForm(expense)"
                            aria-label="Edit expense"
                          >
                            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                              <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            class="rounded-lg p-1.5 text-muted hover:text-destructive hover:bg-red-50 transition-colors cursor-pointer"
                            (click)="deleteExpense(expense.id)"
                            aria-label="Delete expense"
                          >
                            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                              <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          } @else {
            <div class="text-center py-12">
              <svg class="mx-auto h-12 w-12 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke-width="1" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m6.75 12H9.75m3 0h3m-3 0v3m0-3v-3m-9-1.5h.008v.008H2.25v-.008ZM12 2.25c-2.59 0-4.966.942-6.792 2.508" />
              </svg>
              <p class="mt-3 text-sm font-medium text-heading">No expenses found</p>
              <p class="text-sm text-muted mt-1">Try adjusting your search or filters</p>
            </div>
          }
        </ui-card>
      </div>

      <!-- Mobile Cards -->
      <div class="md:hidden space-y-3">
        @for (expense of expenseStore.filteredExpenses(); track expense.id) {
          <ui-card>
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-3">
                <div class="h-10 w-10 rounded-lg flex items-center justify-center shrink-0"
                  [class]="getCategoryBg(expense.category)"
                >
                  <span class="text-sm font-bold" [class]="getCategoryColor(expense.category)">
                    {{ expense.category[0].toUpperCase() }}
                  </span>
                </div>
                <div>
                  <p class="text-sm font-medium text-heading">{{ expense.title }}</p>
                  <p class="text-xs text-muted">{{ expense.date | date:'MMM d, y' }}</p>
                </div>
              </div>
              <span class="text-sm font-bold text-heading">{{ expense.amount | currency:'USD' }}</span>
            </div>
            <div class="flex items-center justify-between mt-3 pt-3 border-t border-border-light">
              <ui-badge>{{ getCategoryLabel(expense.category) }}</ui-badge>
              <div class="flex gap-1">
                <button
                  type="button"
                  class="rounded-lg p-1.5 text-muted hover:text-primary transition-colors cursor-pointer"
                  (click)="openForm(expense)"
                  aria-label="Edit expense"
                >
                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
                  </svg>
                </button>
                <button
                  type="button"
                  class="rounded-lg p-1.5 text-muted hover:text-destructive transition-colors cursor-pointer"
                  (click)="deleteExpense(expense.id)"
                  aria-label="Delete expense"
                >
                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                  </svg>
                </button>
              </div>
            </div>
          </ui-card>
        } @empty {
          <ui-card>
            <div class="text-center py-8">
              <p class="text-sm font-medium text-heading">No expenses found</p>
              <p class="text-sm text-muted mt-1">Try adjusting your search or filters</p>
            </div>
          </ui-card>
        }
      </div>
    </div>

    <!-- Form Modal -->
    <ui-modal
      [open]="showForm()"
      [title]="editingExpense() ? 'Edit Expense' : 'Add Expense'"
      (closed)="closeForm()"
    >
      <app-expense-form
        [expense]="editingExpense()"
        (saved)="closeForm()"
        (cancelled)="closeForm()"
      />
    </ui-modal>
  `,
})
export class ExpensesComponent {
  protected readonly expenseStore = inject(ExpenseStore);
  private readonly toastService = inject(ToastService);

  protected readonly showForm = signal(false);
  protected readonly editingExpense = signal<Expense | null>(null);
  protected readonly categories = EXPENSE_CATEGORIES;

  protected openForm(expense: Expense | null): void {
    this.editingExpense.set(expense);
    this.showForm.set(true);
  }

  protected closeForm(): void {
    this.showForm.set(false);
    this.editingExpense.set(null);
  }

  protected deleteExpense(id: string): void {
    this.expenseStore.deleteExpense(id);
    this.toastService.success('Expense deleted');
  }

  protected getCategoryLabel(cat: ExpenseCategory | string): string {
    return CATEGORY_CONFIG[cat as ExpenseCategory]?.label ?? cat;
  }

  protected getCategoryBg(cat: string): string {
    return CATEGORY_CONFIG[cat as ExpenseCategory]?.bgColor ?? 'bg-slate-100';
  }

  protected getCategoryColor(cat: string): string {
    return CATEGORY_CONFIG[cat as ExpenseCategory]?.color ?? 'text-slate-600';
  }
}
