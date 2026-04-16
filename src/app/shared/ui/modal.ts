import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

@Component({
  selector: 'ui-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    @if (open()) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title()"
      >
        <button
          type="button"
          class="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity border-none cursor-default"
          (click)="closed.emit()"
          aria-label="Close dialog"
        ></button>
        <div class="relative w-full bg-white rounded-xl shadow-modal z-10 animate-in fade-in"
             [class.max-w-md]="size() === 'sm'"
             [class.max-w-lg]="size() === 'md'"
             [class.max-w-2xl]="size() === 'lg'"
        >
          <div class="flex items-center justify-between p-6 pb-0">
            <h2 class="text-lg font-semibold text-heading">{{ title() }}</h2>
            <button
              type="button"
              (click)="closed.emit()"
              class="rounded-lg p-1.5 text-muted hover:bg-surface-hover hover:text-heading transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
            </button>
          </div>
          <div class="p-6">
            <ng-content />
          </div>
        </div>
      </div>
    }
  `,
})
export class ModalComponent {
  readonly open = input(false);
  readonly title = input('');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly closed = output();

  protected onEscape(): void {
    if (this.open()) {
      this.closed.emit();
    }
  }
}
