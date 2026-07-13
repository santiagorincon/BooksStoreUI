import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

const TOKEN_KEY = 'bookapi_token';
const USERNAME_KEY = 'bookapi_username';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http = inject(HttpClient);

  private readonly storedToken = this.readStoredToken();
  private readonly storedUsername = this.readStoredUsername();

  private readonly loggedInSignal = signal(!!this.storedToken);
  private readonly usernameSignal = signal<string | null>(this.storedUsername);

  readonly isLoggedIn = this.loggedInSignal.asReadonly();
  readonly username = this.usernameSignal.asReadonly();

  login(request: LoginRequest): Observable<LoginResponse> {

    return this.http
      .post<LoginResponse>('https://localhost:7108/api/auth/login', request)
      .pipe(
        tap(response => {

          this.writeToken(response.token);
          this.writeUsername(response.username);

          this.loggedInSignal.set(true);
          this.usernameSignal.set(response.username);

        })
      );
  }

  logout(): void {

    this.clearToken();
    this.clearUsername();

    this.loggedInSignal.set(false);
    this.usernameSignal.set(null);
  }

  isLoggedInValue(): boolean {
    return this.loggedInSignal();
  }

  usernameValue(): string | null {
    return this.usernameSignal();
  }

  getToken(): string | null {
    return this.readStoredToken();
  }

  private readStoredToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private writeToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }

  private clearToken(): void {
    localStorage.removeItem(TOKEN_KEY);
  }

  private readStoredUsername(): string | null {
    return localStorage.getItem(USERNAME_KEY);
  }

  private writeUsername(username: string): void {
    localStorage.setItem(USERNAME_KEY, username);
  }

  private clearUsername(): void {
    localStorage.removeItem(USERNAME_KEY);
  }
}