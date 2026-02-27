import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserLogin } from '../models/user-login';
import { AuthToken } from '../models/auth-token';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  constructor(
    private httpClient: HttpClient
  ) {}

  authenticate(userLogin: UserLogin){
    return this.httpClient.post<AuthToken>("api/auth/login", userLogin)
  }
}
