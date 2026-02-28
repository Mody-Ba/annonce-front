import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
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
  ) {}

  authenticate(userLogin: UserLogin){
    return this.httpClient.post<User>("api/auth/login", userLogin).pipe(
      tap(user => this._user.set(user)),
      catchError(() => {
        this._user.set(null);
        return of(null);
      })
    )
  }
}
