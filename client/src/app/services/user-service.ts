import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private httpClient: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.httpClient.get<User[]>("api/users");
  }

  getUser(id: number): Observable<User> {
    return this.httpClient.get<User>(`api/users/${id}`);
  }

  createUser(user: User): Observable<User> {
    return this.httpClient.post<User>("api/users", user);
  }

  updateUser(user: User): Observable<User> {
    return this.httpClient.put<User>(`api/users/${user.id}`, user);
  }
}
