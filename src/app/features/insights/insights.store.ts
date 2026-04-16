import { Injectable, inject, computed } from '@angular/core';
import { ExpenseStore } from '../expenses/expense.store';
import { CATEGORY_CONFIG } from '../expenses/expense.models';

export interface Insight {
  id: string;
  title: string;
  description: string;
  type: 'tip' | 'warning' | 'achievement';
}

@Injectable({ providedIn: 'root' })
export class InsightsStore {
  private readonly expenseStore = inject(ExpenseStore);

  readonly categoryBreakdown = this.expenseStore.categoryBreakdown;
  readonly totalSpend = this.expenseStore.totalSpend;
  readonly monthlySpend = this.expenseStore.monthlySpend;
  readonly monthlyDelta = this.expenseStore.monthlyDelta;

  readonly insights = computed<Insight[]>(() => {
    const breakdown = this.categoryBreakdown();
    const result: Insight[] = [];
    let insightId = 0;

    const top = breakdown[0];
    if (top && top.percentage > 30) {
      result.push({
        id: String(insightId++),
        title: `High spending on ${top.config.label}`,
        description: `You spend ${top.percentage.toFixed(0)}% of your total on ${top.config.label}. Consider setting a budget to keep it under control.`,
        type: 'warning',
      });
    }

    if (breakdown.length >= 5) {
      result.push({
        id: String(insightId++),
        title: 'Diverse spending',
        description: `Your expenses span ${breakdown.length} categories. Great diversity in tracking!`,
        type: 'achievement',
      });
    }

    const housing = breakdown.find((b) => b.category === 'housing');
    if (housing && housing.percentage > 40) {
      result.push({
        id: String(insightId++),
        title: 'Housing costs are high',
        description: `Housing takes up ${housing.percentage.toFixed(0)}% of your spending. The recommended guideline is 30% or less.`,
        type: 'warning',
      });
    }

    const food = breakdown.find((b) => b.category === 'food');
    const entertainment = breakdown.find((b) => b.category === 'entertainment');
    if (food && entertainment && food.amount > entertainment.amount * 2) {
      result.push({
        id: String(insightId++),
        title: 'Good balance',
        description: 'You spend more on food than entertainment, which is a healthy financial habit.',
        type: 'achievement',
      });
    }

    const education = breakdown.find((b) => b.category === 'education');
    if (education) {
      result.push({
        id: String(insightId++),
        title: 'Investing in yourself',
        description: `You have allocated $${education.amount.toFixed(2)} towards education. Keep investing in your growth!`,
        type: 'tip',
      });
    }

    if (result.length === 0) {
      result.push({
        id: String(insightId++),
        title: 'Keep tracking!',
        description: 'Add more expenses to get personalized AI-driven financial insights.',
        type: 'tip',
      });
    }

    return result;
  });

  readonly savingsPotential = computed(() => {
    const breakdown = this.categoryBreakdown();
    const discretionary = breakdown.filter((b) =>
      ['entertainment', 'shopping'].includes(b.category),
    );
    const total = discretionary.reduce((sum, b) => sum + b.amount, 0);
    return Math.round(total * 0.2);
  });
}
