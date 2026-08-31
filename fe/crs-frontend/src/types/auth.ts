// path: crs-frontend/src/types/auth.ts 
// purpose: interface khop voi LoginRequestDTO/LoginResponseDTO ben auth-service (Buoi 4) 

export interface LoginRequest { 
  username: string; 
  password: string; 
} 

export interface LoginResponse { 
  userId: number;
  token: string; 
  username: string; 
  role: 'ADMIN' | 'STUDENT'; 
} 

export type AuthResponse = LoginResponse;

export interface RegisterRequest {
  username: string;
  password: string;
  hoTen?: string;
  email?: string;
}

export interface User {
  id?: number;
  userId?: number;
  username: string;
  role: 'ADMIN' | 'STUDENT';
  hoTen?: string;
}
