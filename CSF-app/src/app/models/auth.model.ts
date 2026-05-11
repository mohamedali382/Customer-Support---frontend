export interface RegisterRequest {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

// Backend returns only { token: "..." } — user info is decoded from JWT
export interface AuthResponse {
  token: string;
  user?: User;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: UserRole;
  createdAt: string;
}

export enum UserRole {
  User = 'User',
  Agent = 'Agent',
  Admin = 'Admin'
}

export interface AuthErrorResponse {
  message: string;
}
