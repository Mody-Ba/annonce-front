import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  
  constructor(
    private httpClient: HttpClient
  ) {}

  getUsers() {
    return this.httpClient.get<User[]>("api/users");
  }

  getUser(id: number){
    return this.httpClient.get<User>(`api/users/${id}`);
  }
}
