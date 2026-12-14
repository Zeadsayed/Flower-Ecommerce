import { Component, computed, input } from '@angular/core';
import { ICart } from '../../../../core/interfaces/checkout/Cart';
import { DecimalPipe } from '@angular/common';

/** Sales tax rate applied to the cart subtotal. */
const TAX_RATE = 0.14;

@Component({
  selector: 'app-cart-summary',
  imports: [DecimalPipe],
  templateUrl: './cart-summary.component.html',
  styleUrl: './cart-summary.component.scss',
})
export class CartSummaryComponent {
  /**
   * Optional: the parent renders this component before its HTTP call resolves,
   * so the template must tolerate an absent cart rather than throwing.
   */
  readonly cartData = input<ICart | undefined>(undefined);

  protected readonly subTotal = computed(() => this.cartData()?.totalPrice ?? 0);
  protected readonly discount = computed(() => this.cartData()?.discount ?? 0);
  protected readonly taxes = computed(() => this.subTotal() * TAX_RATE);
  protected readonly total = computed(
    () => this.subTotal() + this.discount() + this.taxes()
  );
}
