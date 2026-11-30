
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserService, MockUser } from './services/user.service';
import { BookService } from './services/book.service';
import { Book } from './models/book.model';
import { LoanService } from './services/loan.service';
import { Loan } from './models/loan.model';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {  

  // Users
  users: MockUser[] = [];
  selectedUserId = '';
  selectedUser: MockUser | null = null;

  // Dashboard
  showDashboard = false;
  activeFeature = '';

  // Books
  books: Book[] = [];
  loadingBooks = false;
  booksError = '';

constructor(
  private userService: UserService,
  private bookService: BookService,
  private loanService: LoanService
) {}
  ngOnInit(): void {
    this.loadUsers();
  }

  // Load users
  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (response: any) => {
        this.users = response.users || [];
      },
      error: (error: unknown) => {
        console.error('Failed to load users:', error);
      }
    });
  }

  // Select user
  onUserSelect(): void {
    this.selectedUser =
      this.users.find(
        user => user._id === this.selectedUserId
      ) || null;

    this.showDashboard = false;
  }

  // Continue to dashboard
  continueToDashboard(): void {
    if (!this.selectedUser) {
      alert('Please select a user first.');
      return;
    }

    this.showDashboard = true;
  }

  // Change user
  changeUser(): void {
    this.showDashboard = false;
    this.selectedUserId = '';
    this.selectedUser = null;
    this.activeFeature = '';
  }

  // Open dashboard feature
  openFeature(feature: string): void {
    this.activeFeature = feature;

    if (feature === 'browse') {
      this.loadBooks();
    }
  }

  // Load books from backend
  
loadBooks(): void {
  this.loadingBooks = true;
  this.booksError = '';

  this.bookService.getBooks().subscribe({
    next: (response: any) => {
      console.log('Books API response:', response);

      // Supports both array and { books: [] } responses
      this.books = Array.isArray(response)
        ? response
        : response.books || [];

      this.loadingBooks = false;
    },

    error: (error: any) => {
      console.error('Books loading error:', error);

      this.booksError =
        error.status === 0
          ? 'Cannot connect to the backend. Please check your server.'
          : 'Unable to load books. Please try again.';

      this.loadingBooks = false;
    }
  });
  
}

}
