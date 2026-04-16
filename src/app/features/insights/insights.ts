import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { InsightsStore } from './insights.store';
import { CATEGORY_CONFIG } from '../expenses/expense.models';
import { CardComponent } from '../../shared/ui/card';

@Component({
  selector: 'app-insights',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, DecimalPipe, CardComponent],
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-2xl font-bold text-heading">AI Insights</h1>
        <p class="text-muted mt-1">Smart analysis of your spending patterns</p>
      </div>

      <!-- Summary Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ui-card>
          <p class="text-sm font-medium text-muted">Monthly Spending</p>
          <p class="text-2xl font-bold text-heading mt-1">{{ insightsStore.monthlySpend() | currency:'USD':'symbol':'1.0-0' }}</p>
        </ui-card>
        <ui-card>
          <p class="text-sm font-medium text-muted">Month-over-Month</p>
          <p class="text-2xl font-bold mt-1"
            [class.text-success]="insightsStore.monthlyDelta() <= 0"
            [class.text-destructive]="insightsStore.monthlyDelta() > 0"
          >
            @if (insightsStore.monthlyDelta() !== 0) {
              {{ insightsStore.monthlyDelta() > 0 ? '+' : '' }}{{ insightsStore.monthlyDelta() | number:'1.0-1' }}%
            } @else {
              0%
            }
          </p>
        </ui-card>
        <ui-card>
          <p class="text-sm font-medium text-muted">Savings Potential</p>
          <p class="text-2xl font-bold text-success mt-1">{{ insightsStore.savingsPotential() | currency:'USD':'symbol':'1.0-0' }}</p>
          <p class="text-xs text-muted mt-1">by reducing discretionary 20%</p>
        </ui-card>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Category Breakdown Chart -->
        @defer (on viewport) {
          <ui-card>
            <h2 class="text-base font-semibold text-heading mb-5">Spending Distribution</h2>
            <div class="space-y-4">
              @for (item of insightsStore.categoryBreakdown(); track item.category) {
                <div class="flex items-center gap-4">
                  <div class="w-24 sm:w-32 shrink-0">
                    <span class="text-sm text-heading">{{ item.config.label }}</span>
                  </div>
                  <div class="flex-1">
                    <div class="h-8 rounded-lg bg-slate-100 overflow-hidden relative">
                      <div
                        class="h-full rounded-lg transition-all duration-700 ease-out flex items-center"
                        [class]="getBarColor(item.category)"
                        [style.width.%]="item.percentage"
                      >
                        @if (item.percentage > 15) {
                          <span class="text-xs font-medium text-white pl-3">{{ item.percentage | number:'1.0-0' }}%</span>
                        }
                      </div>
                    </div>
                  </div>
                  <div class="w-20 text-right shrink-0">
                    <span class="text-sm font-medium text-heading">{{ item.amount | currency:'USD':'symbol':'1.0-0' }}</span>
                  </div>
                </div>
              }
            </div>
          </ui-card>
        } @placeholder {
          <ui-card>
            <div class="animate-pulse space-y-4">
              <div class="h-5 w-48 bg-slate-200 rounded"></div>
              @for (i of [1,2,3,4,5]; track i) {
                <div class="flex gap-4 items-center">
                  <div class="w-24 h-4 bg-slate-200 rounded"></div>
                  <div class="flex-1 h-8 bg-slate-100 rounded-lg"></div>
                  <div class="w-16 h-4 bg-slate-200 rounded"></div>
                </div>
              }
            </div>
          </ui-card>
        }

        <!-- AI Insights -->
        <div class="space-y-4">
          <h2 class="text-base font-semibold text-heading px-1">Financial Insights</h2>
          @for (insight of insightsStore.insights(); track insight.id) {
            <ui-card>
              <div class="flex gap-3">
                <div class="shrink-0 mt-0.5">
                  @switch (insight.type) {
                    @case ('warning') {
                      <div class="h-8 w-8 rounded-lg bg-warning-light flex items-center justify-center">
                        <svg class="h-4 w-4 text-warning" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fill-rule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.168-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.457-1.515-2.625L8.485 2.495zM10 6a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 6zm0 9a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd" />
                        </svg>
                      </div>
                    }
                    @case ('achievement') {
                      <div class="h-8 w-8 rounded-lg bg-success-light flex items-center justify-center">
                        <svg class="h-4 w-4 text-success" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd" />
                        </svg>
                      </div>
                    }
                    @default {
                      <div class="h-8 w-8 rounded-lg bg-primary-light flex items-center justify-center">
                        <svg class="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clip-rule="evenodd" />
                        </svg>
                      </div>
                    }
                  }
                </div>
                <div>
                  <h3 class="text-sm font-semibold text-heading">{{ insight.title }}</h3>
                  <p class="text-sm text-muted mt-1 leading-relaxed">{{ insight.description }}</p>
                </div>
              </div>
            </ui-card>
          }
        </div>
      </div>
    </div>
  `,
})
export class InsightsComponent {
  protected readonly insightsStore = inject(InsightsStore);

  protected getBarColor(category: string): string {
    const map: Record<string, string> = {
      food: 'bg-orange-500', transport: 'bg-blue-500', entertainment: 'bg-purple-500',
      shopping: 'bg-pink-500', health: 'bg-green-500', education: 'bg-indigo-500',
      utilities: 'bg-amber-500', housing: 'bg-teal-500', other: 'bg-slate-400',
    };
    return map[category] ?? 'bg-slate-400';
  }
}
