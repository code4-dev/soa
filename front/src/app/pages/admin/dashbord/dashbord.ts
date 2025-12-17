import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Product, ProductService } from '../../../core/services/product.service';
import { UserService, UserSummary } from '../../../core/services/user.service';

@Component({
  selector: 'app-dashbord',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashbord.html',
  styleUrl: './dashbord.css',
})
export class Dashbord implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly authService = inject(AuthService);
  private readonly productService = inject(ProductService);
  private readonly userService = inject(UserService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  products: Product[] = [];
  users: UserSummary[] = [];

  productForm!: FormGroup;
  userForm!: FormGroup;

  loadingProducts = false;
  loadingUsers = false;
  savingProduct = false;
  savingUser = false;

  editingProductId: string | null = null;
  editingUserId: string | null = null;

  productError = '';
  userError = '';

  ngOnInit(): void {
    const user = this.authService.getStoredUser();
    if (!user || user.role !== 'admin') {
      this.router.navigate(['/']);
      return;
    }

    this.authService.authState$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((state) => {
        const current = this.authService.getStoredUser();
        if (!state || !current || current.role !== 'admin') {
          this.router.navigate(['/']);
        }
      });

    this.buildForms();
    this.loadProducts();
    this.loadUsers();
  }

  private buildForms(): void {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      price: [0, [Validators.required, Validators.min(0)]],
      category: [''],
      stock: [0, [Validators.required, Validators.min(0)]],
      imageUrl: [''],
      isActive: [true],
    });

    this.userForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^(\+?\d{8,15})$/)]],
      role: ['user', Validators.required],
    });
  }

  private loadProducts(): void {
    this.loadingProducts = true;
    this.productService
      .getProducts()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => (this.loadingProducts = false))
      )
      .subscribe({
        next: (products) => {
          this.products = products;
        },
        error: (error) => {
          console.error('Erreur chargement produits', error);
          this.productError = 'Impossible de charger les produits.';
        },
      });
  }

  private loadUsers(): void {
    this.loadingUsers = true;
    this.userService
      .getUsers()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => (this.loadingUsers = false))
      )
      .subscribe({
        next: (users) => {
          this.users = users;
        },
        error: (error) => {
          console.error('Erreur chargement utilisateurs', error);
          this.userError = 'Impossible de charger les utilisateurs.';
        },
      });
  }

  submitProduct(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.savingProduct = true;
    this.productError = '';
    const payload = this.productForm.value as Product;

    const request$ = this.editingProductId
      ? this.productService.updateProduct(this.editingProductId, payload)
      : this.productService.createProduct(payload);

    request$
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => (this.savingProduct = false))
      )
      .subscribe({
        next: () => {
          this.resetProductForm();
          this.loadProducts();
        },
        error: (error) => {
          console.error('Erreur enregistrement produit', error);
          this.productError = "Impossible d'enregistrer le produit.";
        },
      });
  }

  editProduct(product: Product): void {
    if (!product._id) {
      return;
    }

    this.editingProductId = product._id;
    this.productForm.patchValue({
      name: product.name,
      description: product.description ?? '',
      price: product.price,
      category: product.category ?? '',
      stock: product.stock,
      imageUrl: product.imageUrl ?? '',
      isActive: product.isActive ?? true,
    });
  }

  deleteProduct(id: string): void {
    this.productService
      .deleteProduct(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.loadProducts(),
        error: (error) => {
          console.error('Erreur suppression produit', error);
          this.productError = 'Suppression impossible.';
        },
      });
  }

  resetProductForm(): void {
    this.editingProductId = null;
    this.productForm.reset({
      name: '',
      description: '',
      price: 0,
      category: '',
      stock: 0,
      imageUrl: '',
      isActive: true,
    });
  }

  selectUser(user: UserSummary): void {
    this.editingUserId = user._id;
    this.userForm.patchValue({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      role: user.role,
    });
  }

  submitUser(): void {
    if (!this.editingUserId) {
      return;
    }

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.savingUser = true;
    this.userError = '';

    this.userService
      .updateUser(this.editingUserId, this.userForm.value)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => (this.savingUser = false))
      )
      .subscribe({
        next: () => {
          this.clearUserForm();
          this.loadUsers();
        },
        error: (error) => {
          console.error('Erreur mise à jour utilisateur', error);
          this.userError = "Mise à jour de l'utilisateur impossible.";
        },
      });
  }

  deleteUser(id: string): void {
    this.userService
      .deleteUser(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.loadUsers(),
        error: (error) => {
          console.error('Erreur suppression utilisateur', error);
          this.userError = "Suppression de l'utilisateur impossible.";
        },
      });
  }

  clearUserForm(): void {
    this.editingUserId = null;
    this.userForm.reset({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: 'user',
    });
  }
}
