import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { RouterLink } from '@angular/router';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-fg hover:bg-primary-hover',
  secondary:
    'bg-surface text-fg border border-line hover:bg-surface-raised hover:border-line-strong',
  ghost: 'bg-transparent text-fg hover:bg-surface-raised',
  link: 'bg-transparent text-primary underline-offset-4 hover:underline',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-7 text-base gap-2',
};

/**
 * The single button primitive. Replaces the .btn-primary/.btn-rounded global
 * classes and the auth-only <app-auth-button>.
 *
 * Renders an <a> when `link` is set, otherwise a <button>, so navigation CTAs
 * stay real links (keyboard- and screen-reader-navigable) without a second
 * component.
 */
@Component({
  selector: 'ui-button',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (link(); as href) {
    <a [routerLink]="href" [class]="classes()">
      <ng-content select="[slot=start]" />
      @if (label()) {<span>{{ label() }}</span>}
      <ng-content />
    </a>
    } @else {
    <button
      [type]="type()"
      [class]="classes()"
      [disabled]="disabled() || loading()"
      [attr.aria-busy]="loading() ? 'true' : null"
      (click)="clicked.emit()"
    >
      @if (loading()) {
      <svg
        class="h-4 w-4 animate-spin"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle
          class="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="4"
        />
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4Z"
        />
      </svg>
      }
      <ng-content select="[slot=start]" />
      @if (label()) {<span>{{ label() }}</span>}
      <ng-content />
    </button>
    }
  `,
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false);
  readonly loading = input(false);
  readonly block = input(false);
  /** When set, renders an anchor with this routerLink instead of a button. */
  readonly link = input<string | null>(null);
  /** Optional text, for call sites that prefer an input over content projection. */
  readonly label = input<string>('');

  readonly clicked = output<void>();

  protected readonly classes = computed(() =>
    [
      'inline-flex items-center justify-center rounded-pill font-medium',
      'transition-colors disabled:cursor-not-allowed disabled:opacity-60',
      VARIANTS[this.variant()],
      SIZES[this.size()],
      this.block() ? 'w-full' : '',
    ]
      .filter(Boolean)
      .join(' ')
  );
}
