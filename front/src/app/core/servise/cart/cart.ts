import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService, CartItem as CartEntry } from '../../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class CartComponent {
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);

  protected readonly items = this.cartService.items;
  protected readonly total = this.cartService.total;
  protected readonly itemCount = this.cartService.itemCount;

  protected trackByUid(_index: number, item: CartEntry): string {
    return item.uid;
  }

  protected increment(item: CartEntry): void {
    this.cartService.updateQuantity(item.uid, item.quantity + 1);
  }

  protected decrement(item: CartEntry): void {
    if (item.quantity <= 1) {
      this.cartService.removeItem(item.uid);
      return;
    }
    this.cartService.updateQuantity(item.uid, item.quantity - 1);
  }

  protected onQuantityChange(uid: string, value: string | number): void {
    const next = Number(value);
    if (!Number.isFinite(next)) {
      return;
    }
    this.cartService.updateQuantity(uid, next);
  }

  protected remove(uid: string): void {
    this.cartService.removeItem(uid);
  }

  protected clear(): void {
    this.cartService.clearCart();
  }

  protected goToCheckout(): void {
    if (this.itemCount() === 0) {
      return;
    }
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/auth/login'], {
        queryParams: { returnUrl: '/paiement' },
      });
      return;
    }

    this.router.navigate(['/paiement']);
  }
}