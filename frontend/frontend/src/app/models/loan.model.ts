export interface Loan {
  _id: string;
  userId: string;
  bookId: string;
  bookTitle: string;
  author?: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'Borrowed' | 'Returned' | 'Overdue';
}