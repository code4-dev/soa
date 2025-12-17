import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { AuthService, AuthUser } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cartService = inject(CartService);

  isLogged = false;
  currentUser: AuthUser | null = null;
  protected readonly cartItemCount = this.cartService.itemCount;

  ngOnInit(): void {
    this.setUser(this.authService.getStoredUser());

    this.authService.authState$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((state) => {
        if (state) {
          this.setUser(this.authService.getStoredUser());
        } else {
          this.setUser(null);
        }
      });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  get isAdmin(): boolean {
    return this.currentUser?.role === 'admin';
  }

  private setUser(user: AuthUser | null): void {
    this.currentUser = user;
    this.isLogged = !!user;
  }
}