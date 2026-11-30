import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Loan } from '../models/loan.model';

@Injectable({
  providedIn: 'root'
})
export class LoanService {

  private readonly apiUrl = 'http://localhost:4000/api/loans';

  constructor(private http: HttpClient) {}

  getMyLoans(userId: string): Observable<Loan[]> {
    return this.http.get<Loan[]>(
      `${this.apiUrl}/user/${userId}`
    );
  }
}