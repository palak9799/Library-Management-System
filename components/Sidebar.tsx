import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, Book, Users, ArrowRightLeft, Sparkles, BookOpenCheck } from 'lucide-react';

interface SidebarProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'books', label: 'Books', icon: Book },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'circulation', label: 'Circulation', icon: ArrowRightLeft },
    { id: 'ai-librarian', label: 'AI Librarian', icon: Sparkles },
  ];

  return (
    <div className="w-64 bg-slate-900 text-slate-300 h-screen flex flex-col fixed left-0 top-0 overflow-hidden shadow-xl z-20">
      <div className="p-6 flex items-center gap-3 text-white border-b border-slate-800">
        <div className="bg-indigo-500 p-2 rounded-lg">
          <BookOpenCheck size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">LibraFlow</h1>
          <p className="text-xs text-slate-400 uppercase tracking-wider">Management</p>
        </div>
      </div>
      
      <nav className="flex-1 py-6 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as ViewState)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' 
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-white' : 'text-slate-400'} />
              <span className="font-medium text-sm">{item.label}</span>
              {item.id === 'ai-librarian' && (
                  <span className="ml-auto text-[10px] font-bold bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 px-1.5 py-0.5 rounded">NEW</span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-3">
          <p className="text-xs text-slate-400 mb-2">Need help?</p>
          <button 
             onClick={() => onViewChange('ai-librarian')}
             className="w-full bg-slate-700 hover:bg-slate-600 text-xs py-2 rounded text-white transition-colors"
          >
            Ask AI Assistant
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
