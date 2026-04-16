import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'ui-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span [class]="computedClass()">
      <ng-content />
    </span>
  `,
})
export class BadgeComponent {
  readonly variant = input<'default' | 'success' | 'warning' | 'destructive' | 'outline'>('default');

  protected computedClass(): string {
    const base = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors';

    const variants: Record<string, string> = {
      default: 'bg-primary-light text-primary',
      success: 'bg-success-light text-green-700',
      warning: 'bg-warning-light text-amber-700',
      destructive: 'bg-red-50 text-destructive',
      outline: 'border border-border text-muted',
    };

    return `${base} ${variants[this.variant()]}`;
  }
}
