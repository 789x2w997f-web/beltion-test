
import React, { useState } from 'react';
import { Habit, Difficulty, XP_TABLE } from '../types';

interface HabitTrackerProps {
  habits: Habit[];
  onToggleHabit: (id: string) => void;
  onAddHabit: (name: string, difficulty: Difficulty) => void;
}

export const HabitTracker: React.FC<HabitTrackerProps> = ({ habits, onToggleHabit, onAddHabit }) => {
  const [newName, setNewName] = useState('');
  const [newDiff, setNewDiff] = useState<Difficulty>('medium');
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim()) {
      onAddHabit(newName, newDiff);
      setNewName('');
      setIsAdding(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black">Daily Quests</h2>
          <p className="text-slate-400">Complete tasks to gain XP and Screentime</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all flex items-center space-x-2"
        >
          <i className={`fas ${isAdding ? 'fa-times' : 'fa-plus'}`}></i>
          <span>{isAdding ? 'Cancel' : 'Add Habit'}</span>
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="glass-morphism p-6 rounded-3xl border-2 border-blue-500/30 animate-in zoom-in-95 duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Habit Name</label>
              <input 
                type="text" 
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Morning meditation"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Difficulty</label>
              <div className="flex space-x-2">
                {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setNewDiff(d)}
                    className={`flex-1 py-3 rounded-xl font-bold uppercase text-xs transition-all ${
                      newDiff === d 
                        ? 'bg-blue-600 text-white shadow-lg' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button type="submit" className="w-full mt-6 bg-blue-600 py-3 rounded-xl font-bold hover:bg-blue-500 transition-colors">
            Create Quest
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4">
        {habits.map((habit) => (
          <div 
            key={habit.id}
            className={`glass-morphism p-6 rounded-2xl flex items-center justify-between transition-all border-l-4 ${
              habit.completedToday ? 'border-l-emerald-500 opacity-60' : 
              habit.difficulty === 'hard' ? 'border-l-red-500' : 
              habit.difficulty === 'medium' ? 'border-l-blue-500' : 'border-l-slate-500'
            }`}
          >
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => onToggleHabit(habit.id)}
                disabled={habit.completedToday}
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                  habit.completedToday 
                    ? 'bg-emerald-500/20 text-emerald-500 border-2 border-emerald-500' 
                    : 'bg-slate-800 text-slate-400 border-2 border-slate-700 hover:border-blue-500'
                }`}
              >
                <i className={`fas ${habit.completedToday ? 'fa-check' : 'fa-circle'} text-xl`}></i>
              </button>
              <div>
                <h4 className="font-bold text-lg">{habit.name}</h4>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-xs font-bold text-slate-500 uppercase bg-slate-800 px-2 py-0.5 rounded">
                    {habit.difficulty}
                  </span>
                  <span className="text-xs text-blue-400 font-bold">
                    <i className="fas fa-bolt mr-1"></i> +{habit.xpReward} XP
                  </span>
                  <span className="text-xs text-orange-400 font-bold">
                    <i className="fas fa-fire mr-1"></i> {habit.streak} Day Streak
                  </span>
                </div>
              </div>
            </div>
            
            {!habit.completedToday && (
              <div className="hidden sm:block text-right">
                <p className="text-xs font-bold text-slate-500 uppercase mb-1">Rewards</p>
                <p className="text-sm font-black text-emerald-400">+10m Screentime</p>
              </div>
            )}
          </div>
        ))}

        {habits.length === 0 && (
          <div className="text-center py-20 bg-slate-900/30 rounded-3xl border-2 border-dashed border-slate-800">
             <i className="fas fa-ghost text-5xl text-slate-700 mb-4"></i>
             <p className="text-slate-500 font-bold">No quests yet. Add your first habit!</p>
          </div>
        )}
      </div>
    </div>
  );
};
