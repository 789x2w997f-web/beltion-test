
import React, { useState } from 'react';
import { X, Brain, Dumbbell, Moon, Zap } from 'lucide-react';
import { ActivityType } from '../types';

interface LogActivityModalProps {
  onClose: () => void;
  onLog: (type: ActivityType, minutes: number) => void;
}

export const LogActivityModal: React.FC<LogActivityModalProps> = ({ onClose, onLog }) => {
  const [activeTab, setActiveTab] = useState<ActivityType>('WORK');
  const [duration, setDuration] = useState(60);

  const tabs = [
    { id: 'WORK', label: 'Work', icon: Brain, reward: '15m / hour' },
    { id: 'WORKOUT', label: 'Workout', icon: Dumbbell, reward: '30m / hour' },
    { id: 'SLEEP', label: 'Sleep', icon: Moon, reward: '10m / hour' },
    { id: 'HABIT', label: 'Habit', icon: Zap, reward: '10m / each' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLog(activeTab, duration);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={onClose} />
      
      <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-[3rem] p-10 relative z-10 shadow-2xl animate-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors">
          <X size={24} />
        </button>

        <h2 className="text-3xl font-black text-white mb-2">Log Effort</h2>
        <p className="text-slate-500 mb-8">Convert focus into leisure liquidity.</p>

        <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as ActivityType)}
              className={`flex flex-col items-center justify-center min-w-[100px] p-4 rounded-3xl transition-all border ${
                activeTab === tab.id 
                ? 'bg-indigo-600 border-indigo-400 text-white shadow-xl shadow-indigo-600/20 scale-105' 
                : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              <tab.icon size={24} className="mb-2" />
              <span className="text-xs font-bold">{tab.label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Duration (Minutes)</label>
              <span className="text-2xl font-black text-white">{duration}m</span>
            </div>
            <input 
              type="range" min="15" max="480" step="15" 
              value={duration} onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full h-3 bg-slate-800 rounded-full appearance-none cursor-pointer accent-indigo-600 shadow-inner"
            />
          </div>

          <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-6 flex justify-between items-center">
            <span className="text-sm font-bold text-slate-300">Potential Earn</span>
            <span className="text-2xl font-black text-indigo-400">+{Math.floor(duration * (activeTab === 'WORKOUT' ? 0.5 : activeTab === 'WORK' ? 0.25 : 0.15))}m</span>
          </div>

          <button type="submit" className="w-full bg-white text-slate-950 py-5 rounded-2xl font-black text-lg hover:scale-[1.01] active:scale-95 transition-all shadow-xl shadow-white/10">
            DEPOSIT TO WALLET
          </button>
        </form>
      </div>
    </div>
  );
};
