
export interface Book {
  _id: string;
  title: string;
  author: string;
  totalCopies: number;
  availableCopies: number;
  description?: string;
  category?: string;
}
