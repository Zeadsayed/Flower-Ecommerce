import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

/**
 * Empty / no-results state. Replaces the ad-hoc versions the pages used —
 * a red bold <span> in popular-items, and a full h-[100vh] block in
 * all-category that pushed the page an entire viewport taller.
 */
@Component({
  selector: 'ui-empty-state',
  imports: [ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col items-center justify-center px-6 py-16 text-center">
      <span
        class="mb-4 flex h-14 w-14 items-center justify-center rounded-pill bg-primary-subtle text-primary"
        aria-hidden="true"
      >
        <svg
          class="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </span>

      <p class="font-display text-xl font-semibold text-fg">{{ title() }}</p>

      @if (description()) {
      <p class="mt-2 max-w-sm text-sm text-muted">{{ description() }}</p>
      }

      @if (actionLabel() && actionLink()) {
      <ui-button class="mt-6" [link]="actionLink()" [label]="actionLabel()" />
      }
    </div>
  `,
})
export class EmptyStateComponent {
  readonly title = input.required<string>();
  readonly description = input<string>('');
  readonly actionLabel = input<string>('');
  readonly actionLink = input<string | null>(null);
}
