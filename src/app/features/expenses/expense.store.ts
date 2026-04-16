import { Injectable, signal, computed } from '@angular/core';
import type {
  Expense,
  CreateExpenseDto,
  UpdateExpenseDto,
  ExpenseFilters,
  ExpenseCategory,
} from './expense.models';
import { DEFAULT_FILTERS, CATEGORY_CONFIG } from './expense.models';

function generateId(): string {
  return 'exp_' + Math.random().toString(36).slice(2, 11);
}

function isoDate(): string {
  return new Date().toISOString();
}

const SEED_EXPENSES: Expense[] = [
  { id: generateId(), title: 'Grocery shopping', amount: 85.50, category: 'food', date: '2026-04-15', createdAt: isoDate() },
  { id: generateId(), title: 'Uber ride to office', amount: 24.00, category: 'transport', date: '2026-04-14', createdAt: isoDate() },
  { id: generateId(), title: 'Netflix subscription', amount: 15.99, category: 'entertainment', date: '2026-04-13', createdAt: isoDate() },
  { id: generateId(), title: 'New running shoes', amount: 129.99, category: 'shopping', date: '2026-04-12', createdAt: isoDate() },
  { id: generateId(), title: 'Electricity bill', amount: 142.30, category: 'utilities', date: '2026-04-10', createdAt: isoDate() },
  { id: generateId(), title: 'Dentist checkup', amount: 200.00, category: 'health', date: '2026-04-09', createdAt: isoDate() },
  { id: generateId(), title: 'Online course', amount: 49.99, category: 'education', date: '2026-04-08', createdAt: isoDate() },
  { id: generateId(), title: 'Monthly rent', amount: 1500.00, category: 'housing', date: '2026-04-01', createdAt: isoDate() },
  { id: generateId(), title: 'Coffee & pastry', amount: 12.40, category: 'food', date: '2026-04-07', createdAt: isoDate() },
  { id: generateId(), title: 'Gas station', amount: 55.00, category: 'transport', date: '2026-04-06', createdAt: isoDate() },
  { id: generateId(), title: 'Concert tickets', amount: 75.00, category: 'entertainment', date: '2026-04-05', createdAt: isoDate() },
  { id: generateId(), title: 'Pharmacy', amount: 32.50, category: 'health', date: '2026-04-04', createdAt: isoDate() },
];

@Injectable({ providedIn: 'root' })
export class ExpenseStore {
  private readonly _expenses = signal<Expense[]>(SEED_EXPENSES);
  private readonly _loading = signal(false);
  private readonly _filters = signal<ExpenseFilters>({ ...DEFAULT_FILTERS });

  readonly expenses = this._expenses.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly filters = this._filters.asReadonly();

  readonly filteredExpenses = computed(() => {
    let result = [...this._expenses()];
    const f = this._filters();

    if (f.search) {
      const q = f.search.toLowerCase();
      result = result.filter(
        (e) => e.title.toLowerCase().includes(q) || e.category.toLowerCase().includes(q),
      );
    }

    if (f.category) {
      result = result.filter((e) => e.category === f.category);
    }

    result.sort((a, b) => {
      const dir = f.sortOrder === 'asc' ? 1 : -1;
      if (f.sortBy === 'amount') return (a.amount - b.amount) * dir;
      if (f.sortBy === 'title') return a.title.localeCompare(b.title) * dir;
      return (new Date(a.date).getTime() - new Date(b.date).getTime()) * dir;
    });

    return result;
  });

  readonly totalSpend = computed(() =>
    this._expenses().reduce((sum, e) => sum + e.amount, 0),
  );

  readonly monthlySpend = computed(() => {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();
    return this._expenses()
      .filter((e) => {
        const d = new Date(e.date);
        return d.getMonth() === month && d.getFullYear() === year;
      })
      .reduce((sum, e) => sum + e.amount, 0);
  });

  readonly previousMonthSpend = computed(() => {
    const now = new Date();
    const month = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
    const year = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
    return this._expenses()
      .filter((e) => {
        const d = new Date(e.date);
        return d.getMonth() === month && d.getFullYear() === year;
      })
      .reduce((sum, e) => sum + e.amount, 0);
  });

  readonly monthlyDelta = computed(() => {
    const prev = this.previousMonthSpend();
    if (prev === 0) return 0;
    return ((this.monthlySpend() - prev) / prev) * 100;
  });

  readonly topCategory = computed<{ category: ExpenseCategory; amount: number; label: string } | null>(() => {
    const map = new Map<ExpenseCategory, number>();
    for (const e of this._expenses()) {
      map.set(e.category, (map.get(e.category) ?? 0) + e.amount);
    }
    let top: { category: ExpenseCategory; amount: number } | null = null;
    for (const [category, amount] of map) {
      if (!top || amount > top.amount) {
        top = { category, amount };
      }
    }
    return top ? { ...top, label: CATEGORY_CONFIG[top.category].label } : null;
  });

  readonly categoryBreakdown = computed(() => {
    const map = new Map<ExpenseCategory, number>();
    for (const e of this._expenses()) {
      map.set(e.category, (map.get(e.category) ?? 0) + e.amount);
    }
    const total = this.totalSpend();
    return Array.from(map.entries())
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: total > 0 ? (amount / total) * 100 : 0,
        config: CATEGORY_CONFIG[category],
      }))
      .sort((a, b) => b.amount - a.amount);
  });

  readonly recentExpenses = computed(() =>
    [...this._expenses()]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5),
  );

  readonly expenseCount = computed(() => this._expenses().length);

  addExpense(dto: CreateExpenseDto): void {
    const expense: Expense = {
      id: generateId(),
      ...dto,
      createdAt: isoDate(),
    };
    this._expenses.update((list) => [expense, ...list]);
  }

  updateExpense(id: string, dto: UpdateExpenseDto): void {
    this._expenses.update((list) =>
      list.map((e) => (e.id === id ? { ...e, ...dto } : e)),
    );
  }

  deleteExpense(id: string): void {
    this._expenses.update((list) => list.filter((e) => e.id !== id));
  }

  setFilters(filters: Partial<ExpenseFilters>): void {
    this._filters.update((current) => ({ ...current, ...filters }));
  }

  resetFilters(): void {
    this._filters.set({ ...DEFAULT_FILTERS });
  }
}
