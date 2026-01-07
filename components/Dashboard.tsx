
import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, Clock, Zap, Flame, Star, Info, 
  ChevronRight, Brain, Dumbbell, Moon, Plus, 
  X, Target, Trophy, Bell 
} from 'lucide-react';
import { UserStats, Habit, ActivityType, Difficulty } from '../types';

interface DashboardProps {
  stats: UserStats;
  habits: Habit[];
  onToggleHabit: (id: string) => void;
}

type TileType = 'habits' | 'work' | 'workout' | 'sleep' | 'mood' | null;

export const Dashboard: React.FC<DashboardProps> = ({ stats, habits, onToggleHabit }) => {
  const [expandedTile, setExpandedTile] = useState<TileType>(null);
  const [mood, setMood] = useState(50);
  const [deadline, setDeadline] = useState({
    title: "V1 Launch",
    date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5 + 1000 * 60 * 60 * 3), // 5 days, 3 hours from now
    percentage: 72
  });

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = deadline.date.getTime() - Date.now();
      if (diff <= 0) {
        clearInterval(timer);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [deadline.date]);

  const getMoodConfig = (val: number) => {
    if (val < 20) return { color: 'bg-rose-500', label: 'Very Unpleasant', text: 'text-rose-400' };
    if (val < 40) return { color: 'bg-orange-500', label: 'Unpleasant', text: 'text-orange-400' };
    if (val < 60) return { color: 'bg-amber-400', label: 'Neutral', text: 'text-amber-400' };
    if (val < 80) return { color: 'bg-emerald-500', label: 'Pleasant', text: 'text-emerald-400' };
    return { color: 'bg-indigo-500', label: 'Very Pleasant', text: 'text-indigo-400' };
  };

  const moodConfig = getMoodConfig(mood);

  const Tile = ({ title, icon: Icon, value, subtitle, type, colorClass }: any) => (
    <button 
      onClick={() => setExpandedTile(type)}
      className="group relative bg-slate-900/40 border border-slate-800/50 rounded-[2rem] p-6 text-left hover:bg-slate-800/60 transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
    >
      <div className={`absolute -right-4 -top-4 w-24 h-24 blur-3xl opacity-10 rounded-full ${colorClass}`} />
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl ${colorClass} bg-opacity-10 ${colorClass.replace('bg-', 'text-')}`}>
          <Icon size={22} />
        </div>
        <ChevronRight size={18} className="text-slate-600 group-hover:text-slate-400 transition-colors" />
      </div>
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1">{title}</p>
        <p className="text-2xl font-black text-white">{value}</p>
        <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
      </div>
    </button>
  );

  return (
    <div className="space-y-8 pb-20 max-w-6xl mx-auto animate-in fade-in duration-1000">
      
      {/* 1. Countdown Header */}
      <header className="bg-slate-900/40 border border-slate-800/50 rounded-[2.5rem] p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-600/5 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Active Objective</span>
            </div>
            <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase">{deadline.title}</h2>
            <div className="flex items-center space-x-6 pt-2">
              <div className="text-center">
                <p className="text-2xl font-black text-white tabular-nums">{timeLeft.days}</p>
                <p className="text-[8px] font-black uppercase tracking-widest text-slate-500">Days</p>
              </div>
              <div className="text-slate-700 font-bold text-xl">:</div>
              <div className="text-center">
                <p className="text-2xl font-black text-white tabular-nums">{String(timeLeft.hours).padStart(2, '0')}</p>
                <p className="text-[8px] font-black uppercase tracking-widest text-slate-500">Hrs</p>
              </div>
              <div className="text-slate-700 font-bold text-xl">:</div>
              <div className="text-center">
                <p className="text-2xl font-black text-white tabular-nums">{String(timeLeft.minutes).padStart(2, '0')}</p>
                <p className="text-[8px] font-black uppercase tracking-widest text-slate-500">Min</p>
              </div>
            </div>
          </div>
          
          <div className="md:w-64 space-y-3">
            <div className="flex justify-between items-end">
              <span className="text-sm font-bold text-indigo-400">{deadline.percentage}%</span>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Progress</span>
            </div>
            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden p-0.5">
              <div 
                className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                style={{ width: `${deadline.percentage}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* 2. Main Hero: Leisure Bank & XP */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-[3rem] p-10 relative overflow-hidden shadow-2xl shadow-indigo-500/20 group">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-[80px] group-hover:scale-110 transition-transform duration-1000" />
          <div className="relative z-10 flex flex-col justify-between h-full">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-2xl">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">Leisure Wallet</span>
                </div>
                <Star size={20} className="text-indigo-200 fill-indigo-200" />
              </div>
              <h3 className="text-8xl font-black tracking-tighter text-white">{stats.leisureBalance}<span className="text-2xl ml-2 opacity-50">min</span></h3>
              <p className="text-indigo-100/70 mt-4 font-medium max-w-[200px]">Spendable discipline tokens for today.</p>
            </div>
            <div className="mt-10 flex space-x-4">
              <button className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">Spend Credit</button>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800/50 rounded-[3rem] p-10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-emerald-500/5 blur-[100px] pointer-events-none" />
          <div className="flex flex-col justify-between h-full relative z-10">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-2xl">
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Experience Points</span>
                </div>
                <Zap size={20} className="text-emerald-500 fill-emerald-500" />
              </div>
              <div className="flex items-baseline space-x-3">
                <h3 className="text-7xl font-black tracking-tighter text-white">{stats.xp}</h3>
                <span className="text-slate-500 text-xl font-bold uppercase tracking-widest italic">/ {stats.xpToNextLevel}</span>
              </div>
              <p className="text-slate-400 mt-4 font-medium">Level {stats.level} Elite Status.</p>
            </div>
            
            <div className="mt-8">
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-1000 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                  style={{ width: `${(stats.xp / stats.xpToNextLevel) * 100}%` }}
                />
              </div>
              <div className="flex justify-between mt-3">
                <span className="text-[10px] font-black text-slate-600 uppercase">LVL {stats.level}</span>
                <span className="text-[10px] font-black text-slate-600 uppercase">LVL {stats.level + 1}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Achievement & State Bar */}
      <div className="bg-slate-900/30 border border-slate-800/40 rounded-3xl p-4 flex items-center justify-between overflow-x-auto gap-8 no-scrollbar">
        <div className="flex items-center space-x-4 shrink-0">
          <div className="flex -space-x-2">
            {[1,2,3].map(i => (
              <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-950 flex items-center justify-center">
                <Trophy size={14} className="text-yellow-500" />
              </div>
            ))}
          </div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">3 New Badges</span>
        </div>
        
        <div className="h-4 w-px bg-slate-800" />
        
        <div className="flex items-center space-x-3 shrink-0">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-black text-white uppercase tracking-widest italic">FOCUS STATE: PEAK</span>
        </div>

        <div className="h-4 w-px bg-slate-800" />

        <div className="flex items-center space-x-4 shrink-0">
          <div className="bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">12 Daily Quests Active</div>
        </div>
      </div>

      {/* 4. Interactive Tiles Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        <Tile 
          title="Habits" 
          icon={Zap} 
          value={`${habits.filter(h => h.completed).length}/${habits.length}`} 
          subtitle="Quests today"
          type="habits"
          colorClass="bg-emerald-500"
        />
        <Tile 
          title="Deep Work" 
          icon={Brain} 
          value={`${stats.totalWorkHours}h`} 
          subtitle="Yield logged"
          type="work"
          colorClass="bg-indigo-500"
        />
        <Tile 
          title="Workouts" 
          icon={Dumbbell} 
          value="1" 
          subtitle="Verified proof"
          type="workout"
          colorClass="bg-rose-500"
        />
        <Tile 
          title="Recovery" 
          icon={Moon} 
          value="7.2h" 
          subtitle="Sleep duration"
          type="sleep"
          colorClass="bg-blue-400"
        />
        <Tile 
          title="Mood" 
          icon={Info} 
          value={moodConfig.label} 
          subtitle="State check-in"
          type="mood"
          colorClass="bg-amber-400"
        />
      </div>

      {/* 5. AI Overview */}
      <footer className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center gap-10 group overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full blur-[100px] group-hover:scale-125 transition-transform duration-1000" />
        <div className="w-24 h-24 bg-slate-800 rounded-[2rem] flex items-center justify-center flex-shrink-0 shadow-inner group-hover:rotate-6 transition-transform">
          <TrendingUp className="text-indigo-400" size={48} />
        </div>
        <div className="space-y-4 relative z-10 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-2">
            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">Beltion AI Intelligence</span>
          </div>
          <p className="text-xl md:text-2xl font-bold text-slate-200 leading-relaxed italic">
            "Your discipline is trending up. Productivity velocity is at 1.4x versus last week. To maximize BELTION yield, prioritize the <span className="text-white">Morning Workout</span> quest tomorrow."
          </p>
          <div className="flex items-center justify-center md:justify-start space-x-4 pt-2">
            <span className="text-xs font-bold text-slate-500">Confidence: 98%</span>
            <span className="text-xs font-bold text-slate-500">Yield Opt: +12m</span>
          </div>
        </div>
      </footer>

      {/* --- EXPANDED OVERLAYS --- */}
      {expandedTile && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-3xl" onClick={() => setExpandedTile(null)} />
          
          <div className="bg-slate-900 border border-slate-800 w-full max-w-4xl max-h-[90vh] rounded-[3rem] shadow-2xl relative z-10 overflow-hidden flex flex-col animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
            
            {/* Header */}
            <div className="p-10 pb-6 flex justify-between items-start border-b border-slate-800/50">
              <div>
                <h2 className="text-4xl font-black text-white capitalize">{expandedTile} Dashboard</h2>
                <p className="text-slate-500 mt-2 font-medium italic">Manage your {expandedTile} quest and rewards.</p>
              </div>
              <button 
                onClick={() => setExpandedTile(null)}
                className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
              {expandedTile === 'habits' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {habits.map(habit => (
                      <div key={habit.id} className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-[2rem] flex items-center justify-between group">
                        <div className="flex items-center space-x-6">
                          <button 
                            onClick={() => onToggleHabit(habit.id)}
                            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${
                              habit.completed 
                              ? 'bg-emerald-500 text-slate-950 scale-95 shadow-lg shadow-emerald-500/20' 
                              : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
                            }`}
                          >
                            <Zap size={24} className={habit.completed ? 'fill-current' : ''} />
                          </button>
                          <div>
                            <h4 className="text-xl font-bold text-white">{habit.name}</h4>
                            <div className="flex items-center space-x-3 mt-1">
                               <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{habit.difficulty || 'medium'}</span>
                               <span className="w-1 h-1 rounded-full bg-slate-600" />
                               <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">+15 XP</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <button className="bg-slate-800/20 border-2 border-dashed border-slate-700/50 p-6 rounded-[2rem] flex flex-col items-center justify-center space-y-3 hover:border-slate-600 transition-all text-slate-500 hover:text-slate-300">
                      <Plus size={32} />
                      <span className="font-black uppercase tracking-widest text-xs">Create New Quest</span>
                    </button>
                  </div>
                </div>
              )}

              {expandedTile === 'mood' && (
                <div className="flex flex-col items-center justify-center space-y-12 py-10">
                  <div className={`w-48 h-48 rounded-full blur-[80px] opacity-20 absolute pointer-events-none transition-all duration-700 ${moodConfig.color}`} />
                  <div className={`text-center transition-colors duration-500 ${moodConfig.text}`}>
                    <span className="text-5xl font-black tracking-tighter uppercase italic">{moodConfig.label}</span>
                    <p className="text-slate-500 mt-2 font-medium">How do you feel at this moment?</p>
                  </div>
                  <div className="w-full max-w-xl px-10">
                    <input 
                      type="range" 
                      min="0" max="100" 
                      value={mood} 
                      onChange={(e) => setMood(Number(e.target.value))}
                      className={`w-full h-12 bg-slate-800/50 rounded-full appearance-none cursor-pointer p-1 
                        [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-10 [&::-webkit-slider-thumb]:h-10 
                        [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-2xl`}
                    />
                    <div className="flex justify-between mt-6 px-4">
                       {[0,25,50,75,100].map(i => (
                         <div key={i} className="w-1 h-1 rounded-full bg-slate-700" />
                       ))}
                    </div>
                  </div>
                </div>
              )}

              {(expandedTile === 'work' || expandedTile === 'workout' || expandedTile === 'sleep') && (
                <div className="h-64 flex flex-col items-center justify-center bg-slate-800/30 rounded-[2rem] border border-slate-700/50">
                   <Info size={40} className="text-slate-600 mb-4" />
                   <p className="text-slate-400 font-bold uppercase tracking-widest text-sm italic">Detailed {expandedTile} Stats Loading...</p>
                </div>
              )}
            </div>

            {/* Footer Action */}
            <div className="p-10 pt-6 bg-slate-800/20 flex justify-end">
              <button 
                onClick={() => setExpandedTile(null)}
                className="bg-white text-slate-950 px-10 py-4 rounded-[1.5rem] font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl shadow-white/5"
              >
                Confirm State
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
