import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject ,Injectable} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({ // ← AJOUTER CETTE LIGNE
  providedIn: 'root'
})

@Component({
  selector: 'app-auth',
  imports: [CommonModule,FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  private http = inject(HttpClient);
  private router = inject(Router);

  private url = 'http://127.0.0.1:3000/auth';

  isLoginMode = true;
  email = '';
  password = '';
  name = '';
  confirmPassword = '';
  errorMessage = '';
  isLoading = false;

  toggleMode(): void {
    this.isLoginMode = !this.isLoginMode;
    this.errorMessage = '';
    this.clearForm();
  }

  onSubmit(): void {
    this.isLoading = true;
    this.errorMessage = '';

    if (this.isLoginMode) {
      this.login();
    } else {
      this.registerUser();
    }
  }

  // Méthode de login
  private login(): void {
    const credentials = { email: this.email, password: this.password };
    this.http.post(`${this.url}/login`, credentials).subscribe({
      next: (response: any) => this.handleAuthSuccess(response),
      error: (error) => this.handleAuthError(error, 'Erreur de connexion'),
    });
  }

  // Méthode de register
  private registerUser(): void {
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Les mots de passe ne correspondent pas';
      this.isLoading = false;
      return;
    }

    const userData = { name: this.name, email: this.email, password: this.password };

    this.http.post(`${this.url}/register`, userData).subscribe({
      next: (response: any) => this.handleAuthSuccess(response),
      error: (error) => this.handleAuthError(error, 'Erreur lors de l\'inscription'),
    });
  }

  private handleAuthSuccess(response: any): void {
    if (response.token) localStorage.setItem('token', response.token);
    this.isLoading = false;
    this.router.navigate(['/']);
  }

  private handleAuthError(error: any, defaultMessage: string): void {
    this.isLoading = false;
    this.errorMessage = error.error?.message || defaultMessage;
  }

  private clearForm(): void {
    this.email = '';
    this.password = '';
    this.name = '';
    this.confirmPassword = '';
  }

  // Méthodes utilitaires pour Navbar
   isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
  }
   // Inscription
   register(data: any): Observable<any> {
    return this.http.post(`${this.url}/register`, data);
  }
  isLogged():boolean {
    return !!localStorage.getItem('token');
  }
  
}