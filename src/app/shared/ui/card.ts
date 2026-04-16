import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'ui-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="bg-white rounded-xl border border-border shadow-card p-6">
      <ng-content />
    </div>
  `,
})
export class CardComponent {}
