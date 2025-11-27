export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalCopies: number;
  availableCopies: number;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  rollNumber: string;
}

export interface Transaction {
  id: string;
  bookId: string;
  studentId: string;
  issueDate: string; // ISO date string
  dueDate: string; // ISO date string
  returnDate: string | null; // ISO date string or null if not returned
  status: 'issued' | 'returned' | 'overdue';
}

export type ViewState = 'dashboard' | 'books' | 'students' | 'circulation' | 'ai-librarian';
