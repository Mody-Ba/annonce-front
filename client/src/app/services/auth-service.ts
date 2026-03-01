import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { UserLogin } from '../models/user-login';
import { User } from '../models/user';
import { catchError, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _user = signal<User | null>(null)
  user = this._user.asReadonly();

  constructor(
    private httpClient: HttpClient
  ) {
    const savedUser = localStorage.getItem('auth_user');
    if (savedUser) {
      this._user.set(JSON.parse(savedUser));
    }
  }

  readonly isAuthenticated = computed(() => !!this._user());

  logout() {
    this._user.set(null);
    localStorage.removeItem('auth_user');
  }

  authenticate(userLogin: UserLogin){
    return this.httpClient.post<User>("api/auth/login", userLogin).pipe(
      tap(user => {
        this._user.set(user)
        localStorage.setItem('auth_user', JSON.stringify(user));
      }),
      catchError(() => {
        this._user.set(null);
        return of(null);
      })
    )
  }
}
