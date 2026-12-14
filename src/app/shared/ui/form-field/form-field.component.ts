import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NgControl, ValidationErrors } from '@angular/forms';

let nextId = 0;

const DEFAULT_MESSAGES: Record<string, string> = {
  required: 'This field is required.',
  email: 'Enter a valid email address.',
  minlength: 'This value is too short.',
  maxlength: 'This value is too long.',
  pattern: 'Enter a valid value.',
};

/**
 * Labelled form control. Replaces the 12-class input string that was repeated
 * eleven times across the five auth templates, none of which had a <label> at
 * all — every field was placeholder-only.
 *
 * Binds itself as the ControlValueAccessor for whatever control it is used
 * with, so `<ui-form-field formControlName="email" label="Email" />` is enough.
 */
@Component({
  selector: 'ui-form-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-1.5">
      <label [attr.for]="id" class="text-sm font-medium text-fg">
        {{ label() }}
      </label>

      <input
        [id]="id"
        [type]="type()"
        [value]="value()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [attr.autocomplete]="autocomplete() || null"
        [attr.aria-invalid]="showError() ? 'true' : null"
        [attr.aria-describedby]="describedBy()"
        class="h-11 w-full rounded-btn border bg-surface px-3.5 text-sm text-fg
               placeholder:text-subtle transition-colors
               disabled:cursor-not-allowed disabled:opacity-60"
        [class]="showError() ? 'border-danger' : 'border-line hover:border-line-strong'"
        (input)="onInput($event)"
        (blur)="onBlur()"
      />

      @if (showError()) {
      <p [id]="errorId" class="text-sm text-danger" role="alert">
        {{ errorText() }}
      </p>
      } @else if (hint()) {
      <p [id]="hintId" class="text-sm text-muted">{{ hint() }}</p>
      }
    </div>
  `,
})
export class FormFieldComponent implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly type = input<string>('text');
  readonly placeholder = input<string>('');
  readonly autocomplete = input<string>('');
  readonly hint = input<string>('');
  /** Per-error-key overrides, e.g. { pattern: 'Use 11 digits.' }. */
  readonly errorMessages = input<Record<string, string>>({});

  protected readonly id = `ui-field-${nextId++}`;
  protected readonly errorId = `${this.id}-error`;
  protected readonly hintId = `${this.id}-hint`;

  protected readonly value = signal<string>('');
  protected readonly disabled = signal(false);
  protected readonly touched = signal(false);
  /** Bumped on every value/blur change so the error computed re-reads the control. */
  private readonly revision = signal(0);

  private readonly ngControl = inject(NgControl, { self: true, optional: true });

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  constructor() {
    // Self-registering avoids the circular DI that NG_VALUE_ACCESSOR causes.
    if (this.ngControl) this.ngControl.valueAccessor = this;
  }

  protected readonly showError = computed(() => {
    this.revision();
    return this.touched() && !!this.ngControl?.control?.errors;
  });

  protected readonly errorText = computed(() => {
    this.revision();
    const errors: ValidationErrors | null | undefined =
      this.ngControl?.control?.errors;
    if (!errors) return '';

    const key = Object.keys(errors)[0];
    return (
      this.errorMessages()[key] ??
      DEFAULT_MESSAGES[key] ??
      'This value is not valid.'
    );
  });

  protected readonly describedBy = computed(() => {
    if (this.showError()) return this.errorId;
    return this.hint() ? this.hintId : null;
  });

  protected onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.value.set(value);
    this.onChange(value);
    this.revision.update((n) => n + 1);
  }

  protected onBlur(): void {
    this.touched.set(true);
    this.onTouched();
    this.revision.update((n) => n + 1);
  }

  // --- ControlValueAccessor ---
  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }
}
