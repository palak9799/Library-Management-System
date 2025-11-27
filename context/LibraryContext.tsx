import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Book, Student, Transaction } from '../types';

interface LibraryContextType {
  books: Book[];
  students: Student[];
  transactions: Transaction[];
  addBook: (book: Omit<Book, 'id' | 'availableCopies'>) => void;
  updateBook: (book: Book) => void;
  deleteBook: (id: string) => void;
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (id: string) => void;
  issueBook: (bookId: string, studentId: string) => void;
  returnBook: (transactionId: string) => void;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

const MOCK_BOOKS: Book[] = [
  { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '9780743273565', category: 'Fiction', totalCopies: 5, availableCopies: 4 },
  { id: '2', title: 'Clean Code', author: 'Robert C. Martin', isbn: '9780132350884', category: 'Technology', totalCopies: 3, availableCopies: 2 },
  { id: '3', title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '9780061120084', category: 'Fiction', totalCopies: 4, availableCopies: 4 },
  { id: '4', title: 'Introduction to Algorithms', author: 'Cormen et al.', isbn: '9780262033848', category: 'Education', totalCopies: 2, availableCopies: 0 },
];

const MOCK_STUDENTS: Student[] = [
  { id: 's1', name: 'Alice Johnson', email: 'alice@example.com', rollNumber: 'CS101' },
  { id: 's2', name: 'Bob Smith', email: 'bob@example.com', rollNumber: 'CS102' },
];

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', bookId: '1', studentId: 's1', issueDate: '2023-10-01', dueDate: '2023-10-15', returnDate: null, status: 'issued' },
  { id: 't2', bookId: '2', studentId: 's2', issueDate: '2023-09-20', dueDate: '2023-10-05', returnDate: null, status: 'overdue' },
  { id: 't3', bookId: '4', studentId: 's1', issueDate: '2023-10-05', dueDate: '2023-10-20', returnDate: null, status: 'issued' },
  { id: 't4', bookId: '4', studentId: 's2', issueDate: '2023-10-05', dueDate: '2023-10-20', returnDate: null, status: 'issued' },
];

export const LibraryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load from local storage or use mock data
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('lib_books');
    return saved ? JSON.parse(saved) : MOCK_BOOKS;
  });
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('lib_students');
    return saved ? JSON.parse(saved) : MOCK_STUDENTS;
  });
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('lib_transactions');
    return saved ? JSON.parse(saved) : MOCK_TRANSACTIONS;
  });

  useEffect(() => { localStorage.setItem('lib_books', JSON.stringify(books)); }, [books]);
  useEffect(() => { localStorage.setItem('lib_students', JSON.stringify(students)); }, [students]);
  useEffect(() => { localStorage.setItem('lib_transactions', JSON.stringify(transactions)); }, [transactions]);

  const addBook = (data: Omit<Book, 'id' | 'availableCopies'>) => {
    const newBook: Book = { ...data, id: Date.now().toString(), availableCopies: data.totalCopies };
    setBooks(prev => [...prev, newBook]);
  };

  const updateBook = (updated: Book) => {
    setBooks(prev => prev.map(b => b.id === updated.id ? updated : b));
  };

  const deleteBook = (id: string) => {
    setBooks(prev => prev.filter(b => b.id !== id));
  };

  const addStudent = (data: Omit<Student, 'id'>) => {
    const newStudent: Student = { ...data, id: Date.now().toString() };
    setStudents(prev => [...prev, newStudent]);
  };

  const updateStudent = (updated: Student) => {
    setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  const issueBook = (bookId: string, studentId: string) => {
    const book = books.find(b => b.id === bookId);
    if (!book || book.availableCopies < 1) return;

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      bookId,
      studentId,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 14 days default
      returnDate: null,
      status: 'issued'
    };

    setTransactions(prev => [...prev, newTransaction]);
    setBooks(prev => prev.map(b => b.id === bookId ? { ...b, availableCopies: b.availableCopies - 1 } : b));
  };

  const returnBook = (transactionId: string) => {
    const tx = transactions.find(t => t.id === transactionId);
    if (!tx || tx.returnDate) return;

    setTransactions(prev => prev.map(t => t.id === transactionId ? { ...t, returnDate: new Date().toISOString().split('T')[0], status: 'returned' } : t));
    setBooks(prev => prev.map(b => b.id === tx.bookId ? { ...b, availableCopies: b.availableCopies + 1 } : b));
  };

  return (
    <LibraryContext.Provider value={{
      books, students, transactions,
      addBook, updateBook, deleteBook,
      addStudent, updateStudent, deleteStudent,
      issueBook, returnBook
    }}>
      {children}
    </LibraryContext.Provider>
  );
};

export const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (!context) throw new Error("useLibrary must be used within a LibraryProvider");
  return context;
};
