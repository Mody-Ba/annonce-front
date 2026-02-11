import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  
  constructor(
    private httpClient: HttpClient
  ) {}

  getUsers() {
    console.log("aa");
    const res = this.httpClient.get<User[]>("api/users")
    return res;
  }
}
