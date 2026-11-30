
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private readonly apiUrl = 'http://localhost:4000/api/books';

  constructor(private http: HttpClient) {}

  getBooks(): Observable<Book[] | { books: Book[] }> {
    return this.http.get<Book[] | { books: Book[] }>(
      this.apiUrl
    );
  }
}
