import React from 'react';
import { Search, Globe, FileText, Settings } from 'lucide-react';

interface HeaderProps {
  currentView?: 'calendar' | 'admin';
  onViewChange?: (view: 'calendar' | 'admin') => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onViewChange }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Left: Logo & Nav */}
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-1 cursor-pointer" onClick={() => onViewChange?.('calendar')}>
            <span className="text-xl font-bold text-slate-800">iHub</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
            <button 
              onClick={() => onViewChange?.('calendar')}
              className={`${currentView === 'calendar' ? 'text-slate-900 border-b-2 border-slate-900' : 'hover:text-blue-600 border-b-2 border-transparent'} h-14 flex items-center px-1 transition-colors`}
            >
              培训日历
            </button>
            <button 
              onClick={() => onViewChange?.('admin')}
              className={`${currentView === 'admin' ? 'text-slate-900 border-b-2 border-slate-900' : 'hover:text-blue-600 border-b-2 border-transparent'} h-14 flex items-center px-1 transition-colors`}
            >
              管理后台
            </button>
          </nav>
        </div>

        {/* Right: Search & User */}
        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-3 py-1.5 w-64">
            <span className="text-xs text-slate-500 mr-2 border-r border-slate-300 pr-2 cursor-pointer">全部</span>
            <input 
              type="text" 
              placeholder="全局搜索..." 
              className="bg-transparent border-none outline-none text-xs w-full text-slate-700 placeholder-slate-400"
            />
            <Search className="w-4 h-4 text-slate-400" />
          </div>
          
          <div className="flex items-center space-x-4 text-slate-500">
            <button className="p-1 hover:bg-gray-100 rounded">
               <Globe className="w-5 h-5" />
            </button>
            <button className="p-1 hover:bg-gray-100 rounded">
               <FileText className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-2 cursor-pointer">
              <span className="text-xs text-slate-700 hidden sm:inline">我的任务</span>
              <img 
                src="https://picsum.photos/32/32" 
                alt="User" 
                className="w-8 h-8 rounded-full border border-gray-200"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;