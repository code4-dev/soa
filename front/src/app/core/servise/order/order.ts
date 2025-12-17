import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService, CartItem } from '../../../core/services/cart.service';
import { OrderPayload, OrderService } from '../../../core/services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class CheckoutComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly cartService = inject(CartService);
  private readonly orderService = inject(OrderService);

  protected readonly items = this.cartService.items;
  protected readonly total = this.cartService.total;
  protected readonly itemCount = this.cartService.itemCount;

  protected readonly checkoutForm = this.fb.group({
    contact: this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
    }),
    shipping: this.fb.group({
      line1: ['', Validators.required],
      line2: [''],
      city: ['', Validators.required],
      postalCode: ['', Validators.required],
      country: ['France', Validators.required],
    }),
    paymentMethod: ['card', Validators.required],
  });

  protected isSubmitting = false;
  protected errorMessage = '';
  protected successMessage = '';

  protected trackItem(_index: number, item: CartItem): string {
    return item.uid;
  }

  protected controlInvalid(path: string): boolean {
    const control = this.checkoutForm.get(path);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  protected controlHasError(path: string, errorCode: string): boolean {
    const control = this.checkoutForm.get(path);
    return !!control && control.hasError(errorCode) && (control.dirty || control.touched);
  }

  protected submit(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    if (this.itemCount() === 0) {
      this.errorMessage = 'Votre panier est vide.';
      return;
    }

    const value = this.checkoutForm.value;

    const payload: OrderPayload = {
      items: this.items().map((item) => ({
        productId: item.productId ?? null,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        imageUrl: item.imageUrl ?? null,
      })),
      paymentMethod: (value.paymentMethod as 'card' | 'cash_on_delivery') ?? 'card',
      contact: {
        name: value.contact?.name ?? '',
        email: value.contact?.email ?? '',
        phone: value.contact?.phone ?? '',
      },
      shippingAddress: {
        line1: value.shipping?.line1 ?? '',
        line2: value.shipping?.line2 ?? '',
        city: value.shipping?.city ?? '',
        postalCode: value.shipping?.postalCode ?? '',
        country: value.shipping?.country ?? '',
      },
    };

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.orderService.createOrder(payload).subscribe({
      next: () => {
        this.successMessage = 'Merci pour votre commande !';
        this.cartService.clearCart();
        this.isSubmitting = false;
        setTimeout(() => this.router.navigate(['/']), 1500);
      },
      error: (error) => {
        console.error('Checkout error:', error);
        this.errorMessage = error?.error?.message ?? 'Impossible de finaliser la commande.';
        this.isSubmitting = false;
      },
    });
  }

  protected backToCart(): void {
    this.router.navigate(['/panier']);
  }
}
