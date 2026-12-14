import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * The section title used across home, catalog and static pages.
 *
 * Replaces the `head-title` / `bgk` / `line` markup that was copy-pasted into
 * popular-items, gallary and related-products, each with its own drifted SCSS
 * (30px vs 1.5rem type, 53px vs 150px vs 40px rules, one hardcoded purple).
 */
@Component({
  selector: 'ui-section-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="align() === 'center' ? 'text-center' : 'text-left'">
      @if (eyebrow()) {
      <p class="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
        {{ eyebrow() }}
      </p>
      }

      <h2 class="font-display text-3xl font-bold text-fg sm:text-4xl">
        {{ title() }}
      </h2>

      <span
        class="mt-3 block h-1 w-14 rounded-pill bg-primary"
        [class.mx-auto]="align() === 'center'"
        aria-hidden="true"
      ></span>

      @if (description()) {
      <p
        class="mt-4 max-w-2xl text-base text-muted"
        [class.mx-auto]="align() === 'center'"
      >
        {{ description() }}
      </p>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  readonly title = input.required<string>();
  readonly eyebrow = input<string>('');
  readonly description = input<string>('');
  readonly align = input<'left' | 'center'>('left');
}
