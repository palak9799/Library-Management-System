import React, { useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { ArrowRightLeft, CheckCircle, AlertTriangle } from 'lucide-react';

const Circulation: React.FC = () => {
  const { books, students, transactions, issueBook, returnBook } = useLibrary();
  
  const [selectedBook, setSelectedBook] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'issued' | 'returned' | 'overdue'>('all');

  const handleIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedBook && selectedStudent) {
      issueBook(selectedBook, selectedStudent);
      setSelectedBook('');
      setSelectedStudent('');
    }
  };

  const getStatusColor = (status: string, returnDate: string | null, dueDate: string) => {
    if (status === 'returned') return 'bg-emerald-100 text-emerald-700';
    
    // Check overdue dynamically if not returned
    if (new Date(dueDate) < new Date() && !returnDate) return 'bg-rose-100 text-rose-700';
    
    return 'bg-blue-100 text-blue-700';
  };

  const getStatusText = (status: string, returnDate: string | null, dueDate: string) => {
    if (status === 'returned') return 'Returned';
    if (new Date(dueDate) < new Date() && !returnDate) return 'Overdue';
    return 'Issued';
  };

  const filteredTransactions = transactions.filter(t => {
      const isOverdue = new Date(t.dueDate) < new Date() && !t.returnDate;
      if (filterType === 'all') return true;
      if (filterType === 'issued') return t.status === 'issued' && !isOverdue;
      if (filterType === 'returned') return t.status === 'returned';
      if (filterType === 'overdue') return isOverdue;
      return true;
  }).sort((a, b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime()); // Newest first

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Issue Book Form */}
        <div className="lg:w-1/3 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <ArrowRightLeft className="text-indigo-600" size={20} />
              Issue New Book
            </h3>
            <form onSubmit={handleIssue} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Select Student</label>
                <select 
                  required
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  value={selectedStudent}
                  onChange={e => setSelectedStudent(e.target.value)}
                >
                  <option value="">-- Choose Student --</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Select Book</label>
                <select 
                  required
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  value={selectedBook}
                  onChange={e => setSelectedBook(e.target.value)}
                >
                  <option value="">-- Choose Book --</option>
                  {books.filter(b => b.availableCopies > 0).map(b => (
                    <option key={b.id} value={b.id}>
                      {b.title} (Qty: {b.availableCopies})
                    </option>
                  ))}
                </select>
              </div>

              <button 
                type="submit" 
                disabled={!selectedBook || !selectedStudent}
                className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Issue Book
              </button>
            </form>
          </div>
        </div>

        {/* Transactions List */}
        <div className="lg:w-2/3">
           <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-full">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center">
               <h3 className="font-bold text-slate-800">Transaction History</h3>
               <div className="flex gap-2 text-sm">
                  {['all', 'issued', 'overdue', 'returned'].map(type => (
                    <button 
                      key={type}
                      onClick={() => setFilterType(type as any)}
                      className={`px-3 py-1 rounded-full capitalize ${filterType === type ? 'bg-indigo-100 text-indigo-700 font-medium' : 'text-slate-500 hover:bg-slate-50'}`}
                    >
                      {type}
                    </button>
                  ))}
               </div>
            </div>
            
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <th className="p-3 font-semibold">Book</th>
                    <th className="p-3 font-semibold">Student</th>
                    <th className="p-3 font-semibold">Issue Date</th>
                    <th className="p-3 font-semibold">Due Date</th>
                    <th className="p-3 font-semibold">Status</th>
                    <th className="p-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredTransactions.map(t => {
                    const book = books.find(b => b.id === t.bookId);
                    const student = students.find(s => s.id === t.studentId);
                    if (!book || !student) return null;

                    return (
                      <tr key={t.id} className="hover:bg-slate-50">
                        <td className="p-3 font-medium text-slate-900">{book.title}</td>
                        <td className="p-3 text-slate-600">{student.name}</td>
                        <td className="p-3 text-slate-500">{t.issueDate}</td>
                        <td className="p-3 text-slate-500">{t.dueDate}</td>
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(t.status, t.returnDate, t.dueDate)}`}>
                            {getStatusText(t.status, t.returnDate, t.dueDate)}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          {!t.returnDate && (
                            <button 
                              onClick={() => returnBook(t.id)}
                              className="text-xs bg-emerald-50 text-emerald-600 hover:bg-emerald-100 px-3 py-1.5 rounded-md font-medium transition-colors"
                            >
                              Mark Returned
                            </button>
                          )}
                          {t.returnDate && <span className="text-xs text-slate-400">Completed</span>}
                        </td>
                      </tr>
                    );
                  })}
                  {filteredTransactions.length === 0 && (
                     <tr>
                       <td colSpan={6} className="p-6 text-center text-slate-400">No records found.</td>
                     </tr>
                  )}
                </tbody>
              </table>
            </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Circulation;
