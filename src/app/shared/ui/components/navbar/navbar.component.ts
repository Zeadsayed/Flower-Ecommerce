import {
  Component,
  DestroyRef,
  HostListener,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { AuthApiService } from 'auth-api';
import { ModalService } from '../../../services/modal.service';
import { localStorageKeys } from '../../../../core/interfaces/localStorageKeys';
import { User } from '../../../../core/interfaces/auth/user';
import { CheckoutService } from '../../../../feature/services/checkout/checkout.service';
import { ThemeToggleComponent } from '../../theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, ThemeToggleComponent],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent implements OnInit {
  protected readonly navLinks = [
    { path: '/home', label: 'Home' },
    { path: '/all-categories', label: 'All Category' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  protected readonly menuOpen = signal(false);
  protected readonly accountOpen = signal(false);
  protected readonly isLogin = signal(false);
  protected readonly loading = signal(false);
  protected readonly userData = signal<User | null>(null);
  protected readonly cartCount = signal(0);
  protected readonly wishlistCount = signal(0);

  private readonly modalService = inject(ModalService);
  private readonly authApi = inject(AuthApiService);
  private readonly checkout = inject(CheckoutService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    if (localStorage.getItem(localStorageKeys.JWT)) {
      this.isLogin.set(true);
      this.loadUser();
      this.loadCartCount();
    }

    // Close both menus on navigation, otherwise the panel stays open over the
    // page the user just moved to.
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.menuOpen.set(false);
        this.accountOpen.set(false);
      });
  }

  /** Dismiss the account dropdown when focus or a click leaves the navbar. */
  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    const host = (event.target as HTMLElement)?.closest('app-navbar');
    if (!host) this.accountOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.menuOpen.set(false);
    this.accountOpen.set(false);
  }

  protected openLoginModal(): void {
    this.modalService.open('login');
  }

  protected logout(): void {
    this.loading.set(true);
    this.authApi
      .logout()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (res.message === 'success') {
            localStorage.removeItem(localStorageKeys.JWT);
            window.location.reload();
          }
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  private loadUser(): void {
    this.authApi
      .userInfo()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => this.userData.set(res.user),
        error: () => this.userData.set(null),
      });
  }

  private loadCartCount(): void {
    this.checkout
      .getUserCart()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => this.cartCount.set(res.cart?.cartItems?.length ?? 0),
        error: () => this.cartCount.set(0),
      });
  }
}
