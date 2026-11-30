
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MockUser {
  _id: string;
  name: string;
  role: 'member' | 'librarian';
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:4000/api/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<{ success: boolean; users: MockUser[] }> {
    return this.http.get<{ success: boolean; users: MockUser[] }>(
      this.apiUrl
    );
  }
}
