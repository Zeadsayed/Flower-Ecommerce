import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Loading placeholder. The app previously rendered nothing at all while data
 * was in flight, so pages appeared blank and then jumped.
 */
@Component({
  selector: 'ui-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="block animate-pulse bg-surface-raised"
      [class]="rounded() === 'card' ? 'rounded-card' : 'rounded-pill'"
      [style.width]="width()"
      [style.height]="height()"
      aria-hidden="true"
    ></span>
  `,
})
export class SkeletonComponent {
  readonly width = input<string>('100%');
  readonly height = input<string>('1rem');
  readonly rounded = input<'card' | 'pill'>('pill');
}
