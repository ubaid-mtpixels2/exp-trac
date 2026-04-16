export type ExpenseCategory =
  | 'food'
  | 'transport'
  | 'entertainment'
  | 'shopping'
  | 'health'
  | 'education'
  | 'utilities'
  | 'housing'
  | 'other';

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  notes?: string;
  createdAt: string;
}

export interface CreateExpenseDto {
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  notes?: string;
}

export interface UpdateExpenseDto extends Partial<CreateExpenseDto> {}

export interface ExpenseFilters {
  category: ExpenseCategory | '';
  search: string;
  sortBy: 'date' | 'amount' | 'title';
  sortOrder: 'asc' | 'desc';
}

export interface CategoryConfig {
  label: string;
  color: string;
  bgColor: string;
}

export const CATEGORY_CONFIG: Record<ExpenseCategory, CategoryConfig> = {
  food: { label: 'Food & Dining', color: 'text-orange-600', bgColor: 'bg-orange-50' },
  transport: { label: 'Transport', color: 'text-blue-600', bgColor: 'bg-blue-50' },
  entertainment: { label: 'Entertainment', color: 'text-purple-600', bgColor: 'bg-purple-50' },
  shopping: { label: 'Shopping', color: 'text-pink-600', bgColor: 'bg-pink-50' },
  health: { label: 'Health', color: 'text-green-600', bgColor: 'bg-green-50' },
  education: { label: 'Education', color: 'text-indigo-600', bgColor: 'bg-indigo-50' },
  utilities: { label: 'Utilities', color: 'text-amber-600', bgColor: 'bg-amber-50' },
  housing: { label: 'Housing', color: 'text-teal-600', bgColor: 'bg-teal-50' },
  other: { label: 'Other', color: 'text-slate-600', bgColor: 'bg-slate-100' },
};

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'food', 'transport', 'entertainment', 'shopping',
  'health', 'education', 'utilities', 'housing', 'other',
];

export const DEFAULT_FILTERS: ExpenseFilters = {
  category: '',
  search: '',
  sortBy: 'date',
  sortOrder: 'desc',
};
