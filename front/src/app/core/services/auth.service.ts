import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface AuthUser {
  _id?: string;
  id?: string;
  firstName: string;
  lastName: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'user';
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: AuthUser;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
  role?: 'admin' | 'user';
}

export interface LoginPayload {
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/auth';
  private readonly tokenKey = 'token';
  private readonly userKey = 'user';

  private readonly authStateSubject = new BehaviorSubject<boolean>(this.hasToken());
  readonly authState$ = this.authStateSubject.asObservable();

  register(payload: RegisterPayload): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.baseUrl}/register`, payload)
      .pipe(tap((response) => this.persistAuth(response)));
  }

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.baseUrl}/login`, payload)
      .pipe(tap((response) => this.persistAuth(response)));
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.authStateSubject.next(false);
  }

  isLoggedIn(): boolean {
    return this.hasToken();
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getStoredUser(): AuthUser | null {
    const stored = localStorage.getItem(this.userKey);
    if (!stored) {
      return null;
    }

    try {
      const parsed = JSON.parse(stored) as AuthUser;
      return { ...parsed, role: parsed.role ?? 'user' };
    } catch (error) {
      console.error('Failed to parse stored user:', error);
      return null;
    }
  }

  isAdmin(): boolean {
    return this.getStoredUser()?.role === 'admin';
  }

  private persistAuth(response: AuthResponse): void {
    const userWithRole: AuthUser = {
      ...response.user,
      role: response.user.role ?? 'user',
    };

    localStorage.setItem(this.tokenKey, response.token);
    localStorage.setItem(this.userKey, JSON.stringify(userWithRole));
    this.authStateSubject.next(true);
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }
}
