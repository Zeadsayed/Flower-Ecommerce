import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';

/**
 * Star rating display. Replaces the five hand-written <svg> stars that were
 * duplicated verbatim in popular-card and review-card.
 *
 * Presentational only — it renders a single accessible label rather than five
 * icons a screen reader would have to count.
 */
@Component({
  selector: 'ui-rating',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="inline-flex items-center gap-0.5"
      role="img"
      [attr.aria-label]="ariaLabel()"
    >
      @for (star of stars(); track $index) {
      <svg
        [class]="star ? starClass() + ' text-warning' : starClass() + ' text-line-strong'"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8L1.5 7.7l5.9-.9L10 1.5Z"
        />
      </svg>
      } @if (showValue()) {
      <span class="ml-1 text-sm text-muted">{{ value().toFixed(1) }}</span>
      }
    </span>
  `,
})
export class RatingComponent {
  readonly value = input<number>(0);
  readonly max = input<number>(5);
  readonly size = input<'sm' | 'md'>('sm');
  readonly showValue = input(false);

  protected readonly stars = computed(() =>
    Array.from({ length: this.max() }, (_, i) => i < Math.round(this.value()))
  );

  protected readonly starClass = computed(() =>
    this.size() === 'sm' ? 'h-4 w-4' : 'h-5 w-5'
  );

  protected readonly ariaLabel = computed(
    () => `Rated ${this.value().toFixed(1)} out of ${this.max()}`
  );
}
