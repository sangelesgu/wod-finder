import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private authenticated = signal(false);

  isAuthenticated = this.authenticated.asReadonly();

  login(username: string, password: string): boolean {
    if (username === 'admin' && password === '1234') {
      this.authenticated.set(true);
      return true;
    }

    return false;
  }

  logout(): void {
    this.authenticated.set(false);
  }
}
