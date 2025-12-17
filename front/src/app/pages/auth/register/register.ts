import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { AuthResponse, AuthService, RegisterPayload } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  registerForm!: FormGroup;
  submitted = false;
  isSubmitting = false;
  showPassword = false;
  errorMessage = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group(
      {
        firstName: ['', [Validators.required, Validators.minLength(2)]],
        lastName: ['', [Validators.required, Validators.minLength(2)]],
        phone: ['', [Validators.required, Validators.pattern(/^(\+?\d{8,15})$/)]],
        email: ['', [Validators.required, Validators.email]],
        password: [
          '',
          [
            Validators.required,
            Validators.minLength(8),
            Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/),
          ],
        ],
        confirmPassword: ['', Validators.required],
      },
      { validators: this.passwordsMatchValidator }
    );
  }

  get f(): { [key: string]: AbstractControl } {
    return this.registerForm.controls;
  }

  get passwordStrength(): number {
    const pw = this.f['password'].value || '';
    let score = 0;
    if (pw.length >= 8) score += 25;
    if (/[A-Z]/.test(pw)) score += 20;
    if (/[a-z]/.test(pw)) score += 20;
    if (/\d/.test(pw)) score += 20;
    if (/[\W_]/.test(pw)) score += 15;
    return Math.min(100, score);
  }

  get passwordStrengthText(): string {
    const value = this.passwordStrength;
    if (value < 40) return 'Faible';
    if (value < 70) return 'Moyen';
    return 'Fort';
  }

  get passwordStrengthClass(): string {
    const value = this.passwordStrength;
    if (value < 40) return 'bg-danger';
    if (value < 70) return 'bg-warning';
    return 'bg-success';
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const payload: RegisterPayload = {
      firstName: this.f['firstName'].value,
      lastName: this.f['lastName'].value,
      phone: this.f['phone'].value,
      email: this.f['email'].value,
      password: this.f['password'].value,
    };

    this.authService
      .register(payload)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => (this.isSubmitting = false))
      )
      .subscribe({
        next: (response: AuthResponse) => {
          const destination = response.user.role === 'admin' ? '/admin' : '/';
          this.router.navigate([destination]);
        },
        error: (error) => {
          console.error('Erreur lors de l\'inscription', error);
          this.errorMessage = error.error?.message || 'Erreur lors de l\'inscription.';
        },
      });
  }

  private passwordsMatchValidator(group: AbstractControl) {
    const passwordControl = group.get('password');
    const confirmControl = group.get('confirmPassword');

    if (!passwordControl || !confirmControl) {
      return null;
    }

    const password = passwordControl.value;
    const confirm = confirmControl.value;

    if (password !== confirm) {
      const errors = confirmControl.errors ?? {};
      confirmControl.setErrors({ ...errors, passwordMismatch: true });
      return { passwordMismatch: true };
    }

    if (confirmControl.hasError('passwordMismatch')) {
      const { passwordMismatch, ...rest } = confirmControl.errors ?? {};
      confirmControl.setErrors(Object.keys(rest).length > 0 ? rest : null);
    }

    return null;
  }
}
