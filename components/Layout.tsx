
import React from 'react';
import { AppView, UserStats } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  stats: UserStats;
  currentView: AppView;
  setView: (view: AppView) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, stats, currentView, setView }) => {
  const xpPercentage = (stats.xp / stats.xpToNextLevel) * 100;

  const NavItem = ({ view, icon, label }: { view: AppView, icon: string, label: string }) => (
    <button
      onClick={() => setView(view)}
      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        currentView === view 
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <i className={`fas ${icon} w-6`}></i>
      <span className="font-semibold">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Sidebar - Used for legacy views or unified branding */}
      <aside className="w-64 glass-morphism border-r border-slate-800 flex flex-col p-6 hidden md:flex">
        <div className="flex items-center space-x-3 mb-10">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/40">
            <i className="fas fa-bolt text-xl"></i>
          </div>
          <h1 className="text-xl font-bold tracking-tight italic">BELT<span className="text-indigo-500">ION</span></h1>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem view={AppView.DASHBOARD} icon="fa-chart-pie" label="Dashboard" />
          <NavItem view={AppView.HABITS} icon="fa-list-check" label="Habits" />
          <NavItem view={AppView.SLEEP} icon="fa-moon" label="Sleep" />
          <NavItem view={AppView.WORKOUT} icon="fa-dumbbell" label="Workout Unlock" />
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800">
          <div className="bg-slate-900/50 p-4 rounded-xl">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Beltion Bank</span>
              <span className="text-lg font-bold text-indigo-400">{stats.screentimeBalanceMinutes}m</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500" style={{ width: '60%' }}></div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative bg-[#0f172a]">
        {/* Top Header */}
        <header className="sticky top-0 z-40 glass-morphism border-b border-slate-800 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
             <div className="relative">
               <div className="w-12 h-12 rounded-full border-2 border-indigo-500 overflow-hidden bg-slate-800">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" />
               </div>
               <div className="absolute -bottom-1 -right-1 bg-yellow-500 text-slate-950 text-[10px] font-black px-1 rounded-full border border-slate-950">
                 LVL {stats.level}
               </div>
             </div>
             <div>
               <p className="text-sm font-bold text-slate-400">Welcome to BELTION</p>
               <p className="text-xs text-slate-500">Day {stats.streakDays} Streak</p>
             </div>
          </div>

          <div className="flex-1 max-w-md mx-8">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-slate-500">XP PROGRESS</span>
              <span className="text-xs font-bold text-indigo-400">{stats.xp} / {stats.xpToNextLevel}</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all duration-1000" 
                style={{ width: `${xpPercentage}%` }}
              ></div>
            </div>
          </div>

          <div className="hidden sm:flex items-center space-x-4">
             <button className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors flex items-center justify-center">
               <i className="fas fa-bell text-slate-400"></i>
             </button>
             <button className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors flex items-center justify-center">
               <i className="fas fa-gear text-slate-400"></i>
             </button>
          </div>
        </header>

        {/* Content */}
        <div className="p-8 pb-24">
          {children}
        </div>
        
        {/* Mobile Navigation */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 glass-morphism border-t border-slate-800 px-4 py-2 flex justify-around items-center z-50">
          <button onClick={() => setView(AppView.DASHBOARD)} className={`p-3 rounded-xl ${currentView === AppView.DASHBOARD ? 'text-indigo-500' : 'text-slate-500'}`}>
            <i className="fas fa-chart-pie text-xl"></i>
          </button>
          <button onClick={() => setView(AppView.HABITS)} className={`p-3 rounded-xl ${currentView === AppView.HABITS ? 'text-indigo-500' : 'text-slate-500'}`}>
            <i className="fas fa-list-check text-xl"></i>
          </button>
          <button onClick={() => setView(AppView.SLEEP)} className={`p-3 rounded-xl ${currentView === AppView.SLEEP ? 'text-indigo-500' : 'text-slate-500'}`}>
            <i className="fas fa-moon text-xl"></i>
          </button>
          <button onClick={() => setView(AppView.WORKOUT)} className={`p-3 rounded-xl ${currentView === AppView.WORKOUT ? 'text-indigo-500' : 'text-slate-500'}`}>
            <i className="fas fa-dumbbell text-xl"></i>
          </button>
        </div>
      </main>
    </div>
  );
};