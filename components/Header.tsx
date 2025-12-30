
import React from 'react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: AppView.DASHBOARD, label: 'Dashboard', icon: 'fa-chart-line' },
    { id: AppView.DISEASE_DETECTION, label: 'Disease Check', icon: 'fa-leaf' },
    { id: AppView.IRRIGATION, label: 'Irrigation', icon: 'fa-droplet' },
    { id: AppView.CHATBOT, label: 'Kissan Buddy', icon: 'fa-robot' },
  ];

  return (
    <header className="bg-emerald-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView(AppView.DASHBOARD)}>
          <div className="bg-white p-1.5 rounded-lg">
            <i className="fa-solid fa-seedling text-emerald-700 text-xl"></i>
          </div>
          <h1 className="text-xl font-bold tracking-tight">KissanDost AI</h1>
        </div>
        
        <nav className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                currentView === item.id ? 'bg-emerald-800 text-white' : 'hover:bg-emerald-600'
              }`}
            >
              <i className={`fa-solid ${item.icon}`}></i>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <button className="md:hidden p-2">
          <i className="fa-solid fa-bars text-xl"></i>
        </button>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around items-center h-16 text-slate-500 z-50">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex flex-col items-center justify-center space-y-1 w-full h-full transition-colors ${
              currentView === item.id ? 'text-emerald-700 border-t-2 border-emerald-700' : ''
            }`}
          >
            <i className={`fa-solid ${item.icon} text-lg`}></i>
            <span className="text-[10px] font-bold uppercase">{item.label}</span>
          </button>
        ))}
      </nav>
    </header>
  );
};

export default Header;
