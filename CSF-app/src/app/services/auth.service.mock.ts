import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { tap } from 'rxjs/operators';
import { RegisterRequest, LoginRequest, AuthResponse, User, UserRole } from '../models/auth.model';

/**
 * Mock Auth Service for Development/Testing
 * Use when backend is not available
 * To enable: Update app.config.ts to provide this instead of AuthService
 */
@Injectable({
  providedIn: 'root'
})
export class AuthServiceMock {
  private tokenKey = 'auth_token';
  private userKey = 'current_user';
  
  private mockUsers = [
    {
      id: 'user-1',
      fullName: 'John User',
      email: 'user@example.com',
      phoneNumber: '1234567890',
      role: UserRole.User,
      createdAt: new Date().toISOString()
    },
    {
      id: 'admin-1',
      fullName: 'Admin User',
      email: 'admin@example.com',
      phoneNumber: '0987654321',
      role: UserRole.Admin,
      createdAt: new Date().toISOString()
    },
    {
      id: 'agent-1',
      fullName: 'Support Agent',
      email: 'agent@example.com',
      phoneNumber: '5555555555',
      role: UserRole.Agent,
      createdAt: new Date().toISOString()
    }
  ];

  constructor() {}

  register(data: RegisterRequest): Observable<AuthResponse> {
    // Simulate user registration
    const newUser: User = {
      id: `user-${Date.now()}`,
      fullName: data.fullName,
      email: data.email,
      phoneNumber: data.phoneNumber,
      role: UserRole.User,
      createdAt: new Date().toISOString()
    };

    const response: AuthResponse = {
      token: `mock-token-${Date.now()}`,
      user: newUser
    };

    return of(response).pipe(
      delay(1000), // Simulate network delay
      tap(response => this.storeAuthData(response))
    );
  }

  login(data: LoginRequest): Observable<AuthResponse> {
    // Mock login - check email against mock users
    const user = this.mockUsers.find(u => u.email === data.email);
    
    if (!user) {
      // In real scenario, return error. Here we return a generic user for demo
      const genericUser: User = {
        id: `user-${Date.now()}`,
        fullName: 'Demo User',
        email: data.email,
        phoneNumber: '0000000000',
        role: UserRole.User,
        createdAt: new Date().toISOString()
      };

      const response: AuthResponse = {
        token: `mock-token-${Date.now()}`,
        user: genericUser
      };

      return of(response).pipe(
        delay(1000),
        tap(response => this.storeAuthData(response))
      );
    }

    const response: AuthResponse = {
      token: `mock-token-${Date.now()}`,
      user
    };

    return of(response).pipe(
      delay(1000),
      tap(response => this.storeAuthData(response))
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getCurrentUser(): User | null {
    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }

  getCurrentUserRole(): UserRole | null {
    const user = this.getCurrentUser();
    return user ? (user.role as UserRole) : null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  private storeAuthData(response: AuthResponse): void {
    localStorage.setItem(this.tokenKey, response.token);
    localStorage.setItem(this.userKey, JSON.stringify(response.user));
  }
}
