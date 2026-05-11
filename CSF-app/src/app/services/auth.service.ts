import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { RegisterRequest, LoginRequest, AuthResponse, User, UserRole } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authApiUrl = '/api/auth';
  private tokenKey = 'auth_token';
  private userKey = 'current_user';

  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(!!localStorage.getItem(this.tokenKey));
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private http: HttpClient) {}

  register(data: RegisterRequest): Observable<AuthResponse> {
    const transformedData = {
      FullName: data.fullName,
      Email: data.email,
      PhoneNumber: data.phoneNumber,
      Password: data.password
    };
    return this.http.post<AuthResponse>(`${this.authApiUrl}/register`, transformedData).pipe(
      tap(response => this.storeAuthData(response))
    );
  }

  login(data: LoginRequest): Observable<AuthResponse> {
    const transformedData = {
      Email: data.email,
      Password: data.password
    };
    return this.http.post<AuthResponse>(`${this.authApiUrl}/login`, transformedData).pipe(
      tap(response => this.storeAuthData(response))
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getCurrentUserRole(): UserRole | null {
    const user = this.getCurrentUser();
    return user ? (user.role as UserRole) : null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  /**
   * Decode a JWT token and return its payload as a plain object.
   */
  private decodeToken(token: string): Record<string, any> | null {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      // Base64url → Base64 → JSON
      let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      while (base64.length % 4) {
        base64 += '=';
      }
      const json = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
          .join('')
      );
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  /**
   * Extract User from JWT payload.
   * ASP.NET Core uses long claim-type URIs by default.
   */
  private getUserFromToken(token: string): User | null {
    const payload = this.decodeToken(token);
    if (!payload) return null;

    // Support both short and long ASP.NET claim type names
    const id =
      payload['nameid'] ||
      payload['sub'] ||
      payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'] || '';

    const email =
      payload['email'] ||
      payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] || '';

    const fullName =
      payload['unique_name'] ||
      payload['name'] ||
      payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] ||
      email;

    const rawRole =
      payload['role'] ||
      payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || '';

    const role = this.normalizeRole(rawRole);

    return { id, email, fullName, role, phoneNumber: '', createdAt: '' };
  }

  private normalizeRole(raw: string): UserRole {
    const lower = raw.toLowerCase();
    if (lower === 'admin') return UserRole.Admin;
    if (lower === 'agent') return UserRole.Agent;
    return UserRole.User;
  }

  private storeAuthData(response: any): void {
    console.log('📦 Full response:', JSON.stringify(response));

    // The backend is returning { token: { token: '...', id: '...', email: '...', role: '...' } }
    // So response.token is actually an OBJECT, not a string!
    const payload = typeof response.token === 'object' ? response.token : response;
    const tokenString = typeof response.token === 'object' ? payload.token : response.token;

    // Store the actual string JWT, not the object
    localStorage.setItem(this.tokenKey, tokenString);

    let user: User | null = null;

    // Extract user info from the payload object
    if (payload.id && payload.role) {
      user = {
        id: payload.id,
        email: payload.email || '',
        fullName: payload.fullName || payload.email || '',
        role: this.normalizeRole(payload.role),
        phoneNumber: payload.phoneNumber || '',
        createdAt: payload.createdAt || ''
      };
    } 
    // If backend returned a nested user object
    else if (response.user) {
      user = response.user;
    } 
    // Fallback: decode JWT
    else {
      user = this.getUserFromToken(tokenString);
    }

    if (user) {
      localStorage.setItem(this.userKey, JSON.stringify(user));
      this.currentUserSubject.next(user);
    }
    this.isAuthenticatedSubject.next(true);
  }

  private getUserFromStorage(): User | null {
    const token = localStorage.getItem(this.tokenKey);
    const stored = localStorage.getItem(this.userKey);

    if (stored) {
      try {
        return JSON.parse(stored) as User;
      } catch { /* fall through */ }
    }

    // If no stored user object, decode from token (handles page refresh)
    if (token) {
      return this.getUserFromToken(token);
    }

    return null;
  }
}
