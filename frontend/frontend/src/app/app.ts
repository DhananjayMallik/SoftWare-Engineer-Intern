
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, MockUser } from './services/user.service';
import { BookService } from './services/book.service';
import { Book } from './models/book.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  users: MockUser[] = [];
  selectedUserId = '';
  selectedUser: MockUser | null = null;

  showDashboard = false;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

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

  onUserSelect(): void {
    this.selectedUser =
      this.users.find(user => user._id === this.selectedUserId) || null;

    this.showDashboard = false;
  }

  continueToDashboard(): void {
    if (!this.selectedUser) {
      alert('Please select a user first.');
      return;
    }

    this.showDashboard = true;
  }

  changeUser(): void {
    this.showDashboard = false;
    this.selectedUserId = '';
    this.selectedUser = null;
  }

}
