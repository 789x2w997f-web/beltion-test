
import React from 'react';
import { LayoutDashboard, Milestone, Users, Calendar, Plus, Settings, LogOut } from 'lucide-react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  onOpenLog: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, onOpenLog }) => {
  const navItems = [
    { id: AppView.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: AppView.JOURNEY, label: 'Journey', icon: Milestone },
    { id: AppView.COMMUNITY, label: 'Community', icon: Users },
    { id: AppView.CALENDAR, label: 'Calendar', icon: Calendar },
  ];

  return (
    <aside className="w-72 bg-slate-950 border-r border-slate-800 flex flex-col h-screen fixed left-0 top-0 z-50 transition-all duration-300">
      {/* Brand */}
      <div className="p-8 flex items-center space-x-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
          <div className="w-5 h-5 bg-white rounded-sm rotate-45" />
        </div>
        <h1 className="text-2xl font-black tracking-tighter text-white italic">BELT<span className="text-indigo-500">ION</span></h1>
      </div>

      {/* Nav Section */}
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center space-x-4 px-4 py-4 rounded-2xl font-bold transition-all duration-200 group ${
              currentView === item.id
                ? 'bg-indigo-600/10 text-indigo-500'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            <item.icon size={22} className={currentView === item.id ? 'text-indigo-500' : 'text-slate-500 group-hover:text-slate-300'} />
            <span>{item.label}</span>
          </button>
        ))}

        <div className="pt-8 px-2">
          <button
            onClick={onOpenLog}
            className="w-full bg-white text-slate-950 px-4 py-4 rounded-2xl font-black flex items-center justify-center space-x-2 shadow-xl shadow-white/10 hover:scale-[1.02] active:scale-95 transition-all"
          >
            <Plus size={20} />
            <span>LOG ACTIVITY</span>
          </button>
        </div>
      </nav>

      {/* Profile Section */}
      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center justify-between p-3 bg-slate-900 rounded-2xl">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-emerald-400 p-0.5">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" className="w-full h-full rounded-full bg-slate-800" alt="Avatar" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Alex Chen</p>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Beltion Elite</p>
            </div>
          </div>
          <button className="text-slate-500 hover:text-white transition-colors">
            <Settings size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
};