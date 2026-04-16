import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'ui-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="animate-pulse rounded-lg bg-slate-200/70"
      [class]="className()"
      [style.width]="width()"
      [style.height]="height()"
      role="status"
      aria-label="Loading..."
    >
      <span class="sr-only">Loading...</span>
    </div>
  `,
})
export class SkeletonComponent {
  readonly width = input('100%');
  readonly height = input('1rem');
  readonly className = input('');
}
