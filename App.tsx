import React, { useState } from 'react';
import { LibraryProvider } from './context/LibraryContext';
import { ViewState } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import BookList from './components/BookList';
import StudentList from './components/StudentList';
import Circulation from './components/Circulation';
import AILibrarian from './components/AILibrarian';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'books': return <BookList />;
      case 'students': return <StudentList />;
      case 'circulation': return <Circulation />;
      case 'ai-librarian': return <AILibrarian />;
      default: return <Dashboard />;
    }
  };

  return (
    <LibraryProvider>
      <div className="min-h-screen bg-slate-50 flex">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-64 shrink-0">
          <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div className="w-64 h-full relative z-50">
               <Sidebar currentView={currentView} onViewChange={(view) => { setCurrentView(view); setMobileMenuOpen(false); }} />
            </div>
            <div className="flex-1 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Mobile Header */}
          <div className="md:hidden bg-white p-4 flex items-center shadow-sm sticky top-0 z-10">
            <button onClick={() => setMobileMenuOpen(true)} className="text-slate-600 mr-4">
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-bold text-slate-800">LibraFlow</h1>
          </div>

          <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen">
             <div className="max-w-7xl mx-auto">
               <div className="mb-6 md:hidden">
                  <h2 className="text-2xl font-bold text-slate-900 capitalize">{currentView.replace('-', ' ')}</h2>
               </div>
               {renderView()}
             </div>
          </main>
        </div>
      </div>
    </LibraryProvider>
  );
};

export default App;
