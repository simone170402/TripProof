import { Injectable, signal } from '@angular/core';
import { Observable, of, throwError, delay } from 'rxjs';
import { User } from '../models/user.model';
import { Role } from '../models/role.enum';
import { LoginRequest, LoginResponse } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
  private readonly currentUser = signal<User | null>(null);
  readonly user = this.currentUser.asReadonly();

  private accessToken: string | null = null;

  login(credentials: LoginRequest): Observable<LoginResponse> {
    // Simulate an API call with a delay
    const users: User[] = [
      { id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com', role: Role.CLIENT },
      { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@example.com', role: Role.CONSEILLER }
    ];

    const user = users.find(u => u.email === credentials.email);

    if (!user || credentials.password !== 'Test1234') {
      return throwError(() => new Error('identifiants invalides'));
    }

    return of({ accessToken: 'mock-token', user }).pipe(delay(800));
  }

  setSession (response: LoginResponse): void {
    this.currentUser.set(response.user);
    this.accessToken = response.accessToken;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  isAuthenticated(): boolean {
    return this.accessToken !== null;
  }

  logout(): void {
    this.currentUser.set(null);
    this.accessToken = null;
  }
} 
