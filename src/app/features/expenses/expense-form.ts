import { Component, ChangeDetectionStrategy, inject, input, output, effect } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ExpenseStore } from './expense.store';
import {
  EXPENSE_CATEGORIES,
  CATEGORY_CONFIG,
  type Expense,
  type ExpenseCategory,
} from './expense.models';
import { ButtonComponent } from '../../shared/ui/button';
import { InputComponent } from '../../shared/ui/input';
import { ToastService } from '../../shared/ui/toast.service';

@Component({
  selector: 'app-expense-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, ButtonComponent, InputComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-5">
      <ui-input
        label="Title"
        placeholder="e.g. Grocery shopping"
        formControlName="title"
        inputId="expense-title"
        [hasError]="isFieldInvalid('title')"
        errorMessage="Title is required"
      />

      <ui-input
        label="Amount"
        type="number"
        placeholder="0.00"
        formControlName="amount"
        inputId="expense-amount"
        [hasError]="isFieldInvalid('amount')"
        errorMessage="Enter a valid amount greater than 0"
      />

      <div class="flex flex-col gap-1.5">
        <label for="expense-category" class="text-sm font-medium text-heading">Category</label>
        <select
          id="expense-category"
          formControlName="category"
          class="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-heading transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer"
        >
          @for (cat of categories; track cat) {
            <option [value]="cat">{{ getCategoryLabel(cat) }}</option>
          }
        </select>
      </div>

      <ui-input
        label="Date"
        type="date"
        formControlName="date"
        inputId="expense-date"
        [hasError]="isFieldInvalid('date')"
        errorMessage="Date is required"
      />

      <div class="flex flex-col gap-1.5">
        <label for="expense-notes" class="text-sm font-medium text-heading">Notes (optional)</label>
        <textarea
          id="expense-notes"
          formControlName="notes"
          rows="2"
          placeholder="Add any notes..."
          class="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-heading placeholder:text-muted-foreground transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
        ></textarea>
      </div>

      <div class="flex items-center gap-3 pt-2">
        <ui-button type="submit" [disabled]="form.invalid" class="flex-1">
          @if (expense()) {
            Update Expense
          } @else {
            Add Expense
          }
        </ui-button>
        <ui-button variant="secondary" (click)="cancelled.emit()" class="flex-1">
          Cancel
        </ui-button>
      </div>
    </form>
  `,
})
export class ExpenseFormComponent {
  readonly expense = input<Expense | null>(null);
  readonly saved = output();
  readonly cancelled = output();

  private readonly expenseStore = inject(ExpenseStore);
  private readonly toastService = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  protected readonly categories = EXPENSE_CATEGORIES;

  protected readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required]],
    amount: [0, [Validators.required, Validators.min(0.01)]],
    category: ['food' as ExpenseCategory, [Validators.required]],
    date: [new Date().toISOString().split('T')[0], [Validators.required]],
    notes: [''],
  });

  constructor() {
    effect(() => {
      const existing = this.expense();
      if (existing) {
        this.form.patchValue({
          title: existing.title,
          amount: existing.amount,
          category: existing.category,
          date: existing.date,
          notes: existing.notes ?? '',
        });
      } else {
        this.form.reset({
          title: '',
          amount: 0,
          category: 'food',
          date: new Date().toISOString().split('T')[0],
          notes: '',
        });
      }
    });
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const existing = this.expense();

    if (existing) {
      this.expenseStore.updateExpense(existing.id, value);
      this.toastService.success('Expense updated successfully');
    } else {
      this.expenseStore.addExpense(value);
      this.toastService.success('Expense added successfully');
    }

    this.form.reset({
      title: '',
      amount: 0,
      category: 'food',
      date: new Date().toISOString().split('T')[0],
      notes: '',
    });
    this.saved.emit();
  }

  protected isFieldInvalid(field: 'title' | 'amount' | 'category' | 'date'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  protected getCategoryLabel(cat: ExpenseCategory): string {
    return CATEGORY_CONFIG[cat].label;
  }
}
