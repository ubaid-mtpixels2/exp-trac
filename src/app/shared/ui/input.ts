import { Component, ChangeDetectionStrategy, input, signal, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'ui-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
  template: `
    <div class="flex flex-col gap-1.5">
      @if (label()) {
        <label [for]="inputId()" class="text-sm font-medium text-heading">
          {{ label() }}
        </label>
      }
      <div class="relative">
        <input
          [id]="inputId()"
          [type]="type()"
          [placeholder]="placeholder()"
          [disabled]="isDisabled()"
          [value]="value()"
          [attr.aria-invalid]="hasError()"
          [attr.aria-describedby]="hasError() ? inputId() + '-error' : null"
          (input)="onInput($event)"
          (blur)="onTouched()"
          class="w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-heading placeholder:text-muted-foreground transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed"
          [class.border-border]="!hasError()"
          [class.border-destructive]="hasError()"
          [class.ring-destructive/20]="hasError()"
        />
      </div>
      @if (hasError() && errorMessage()) {
        <p [id]="inputId() + '-error'" class="text-xs text-destructive" role="alert">
          {{ errorMessage() }}
        </p>
      }
    </div>
  `,
})
export class InputComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly type = input('text');
  readonly placeholder = input('');
  readonly inputId = input('input-' + Math.random().toString(36).slice(2, 8));
  readonly hasError = input(false);
  readonly errorMessage = input('');

  protected readonly value = signal('');
  protected readonly isDisabled = signal(false);

  private onChange: (val: string | number) => void = () => {};
  protected onTouched: () => void = () => {};

  writeValue(value: string | number | null): void {
    this.value.set(value != null ? String(value) : '');
  }

  registerOnChange(fn: (val: string | number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }

  protected onInput(event: Event): void {
    const raw = (event.target as HTMLInputElement).value;
    this.value.set(raw);

    if (this.type() === 'number') {
      const num = parseFloat(raw);
      this.onChange(isNaN(num) ? 0 : num);
    } else {
      this.onChange(raw);
    }
  }
}
