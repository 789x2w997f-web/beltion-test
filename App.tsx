
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Journey } from './components/Journey';
import { LogActivityModal } from './components/LogActivityModal';
import { AppView, UserStats, Habit, ActivityType } from './types';
import { Zap, Bell, Search, Settings } from 'lucide-react';

const INITIAL_STATS: UserStats = {
  leisureBalance: 124,
  dailyGoalProgress: 68,
  streak: 14,
  totalWorkHours: 142,
  xp: 450,
  xpToNextLevel: 1000,
  level: 5,
  streakDays: 14,
  screentimeBalanceMinutes: 124
};

const INITIAL_HABITS: Habit[] = [
  { id: '1', name: 'Cold Shower', completed: true, color: 'bg-blue-400', difficulty: 'easy', streak: 12, xpReward: 10 },
  { id: '2', name: 'No Sugar', completed: false, color: 'bg-rose-400', difficulty: 'medium', streak: 4, xpReward: 25 },
  { id: '3', name: 'Read 20 Pages', completed: false, color: 'bg-indigo-400', difficulty: 'hard', streak: 1, xpReward: 50 },
  { id: '4', name: 'Meditation', completed: true, color: 'bg-emerald-400', difficulty: 'easy', streak: 22, xpReward: 10 },
];

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [stats, setStats] = useState<UserStats>(INITIAL_STATS);
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info'} | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleLogActivity = (type: ActivityType, minutes: number) => {
    let multiplier = 0.25; 
    if (type === 'WORKOUT') multiplier = 0.5;
    if (type === 'SLEEP') multiplier = 0.15;
    if (type === 'HABIT') multiplier = 0.1;

    const earned = Math.floor(minutes * multiplier);
    
    setStats(prev => ({
      ...prev,
      leisureBalance: prev.leisureBalance + earned,
      dailyGoalProgress: Math.min(100, prev.dailyGoalProgress + Math.floor(earned / 2)),
      totalWorkHours: type === 'WORK' ? prev.totalWorkHours + (minutes / 60) : prev.totalWorkHours,
      screentimeBalanceMinutes: prev.screentimeBalanceMinutes + earned,
      xp: prev.xp + 20 // Default small XP reward for logging
    }));

    setToast({ message: `Deposited ${earned}m Leisure Credit`, type: 'success' });
  };

  const toggleHabit = (id: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        if (!h.completed) {
          handleLogActivity('HABIT', 100); 
          setStats(s => ({ ...s, xp: s.xp + (h.xpReward || 15) }));
        }
        return { ...h, completed: !h.completed };
      }
      return h;
    }));
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans selection:bg-indigo-500/30">
      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        onOpenLog={() => setIsLogModalOpen(true)} 
      />

      <main className="md:ml-72 min-h-screen bg-slate-950">
        {/* Global Nav Header */}
        <div className="sticky top-0 z-50 px-8 py-6 bg-slate-950/80 backdrop-blur-md flex items-center justify-between border-b border-slate-800/50">
          <div className="flex items-center space-x-4">
             <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-400">
               <Search size={18} />
             </div>
             <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Global Search</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
              <Bell size={18} />
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500" />
            </button>
            <button className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
              <Settings size={18} />
            </button>
          </div>
        </div>

        <div className="p-8 pt-10">
          {currentView === AppView.DASHBOARD && (
            <Dashboard stats={stats} habits={habits} onToggleHabit={toggleHabit} />
          )}
          {currentView === AppView.JOURNEY && (
            <Journey />
          )}
          {(currentView === AppView.COMMUNITY || currentView === AppView.CALENDAR || currentView === AppView.HABITS || currentView === AppView.SLEEP || currentView === AppView.WORKOUT) && (
            <div className="h-[70vh] flex flex-col items-center justify-center bg-slate-900/30 rounded-[3rem] border border-slate-800">
               <div className="w-20 h-20 bg-slate-800 rounded-[2rem] flex items-center justify-center mb-6 text-slate-500 animate-pulse">
                 <Zap size={40} />
               </div>
               <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase">ACCESS DENIED</h3>
               <p className="text-slate-500 font-medium mt-2">Interact via the Dashboard Tiles or reach Level 10.</p>
            </div>
          )}
        </div>
      </main>

      {isLogModalOpen && (
        <LogActivityModal 
          onClose={() => setIsLogModalOpen(false)} 
          onLog={handleLogActivity} 
        />
      )}

      {toast && (
        <div className="fixed bottom-10 right-10 z-[200] animate-in slide-in-from-right-10 duration-500">
          <div className="bg-white text-slate-950 px-8 py-5 rounded-[2rem] shadow-2xl font-black border-4 border-slate-950 flex items-center space-x-4">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
              <Zap size={16} fill="currentColor" />
            </div>
            <span className="uppercase tracking-widest text-xs">{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}
