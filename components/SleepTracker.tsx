
import React, { useState } from 'react';
import { SleepLog } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface SleepTrackerProps {
  logs: SleepLog[];
  onAddLog: (log: SleepLog) => void;
}

export const SleepTracker: React.FC<SleepTrackerProps> = ({ logs, onAddLog }) => {
  const [hours, setHours] = useState(8);
  const [quality, setQuality] = useState(7);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLog({
      date: new Date().toLocaleDateString('en-US', { weekday: 'short' }),
      hours,
      quality
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      <div className="xl:col-span-2 space-y-6">
        <div className="glass-morphism rounded-3xl p-8">
          <h2 className="text-2xl font-black mb-6 flex items-center space-x-3">
            <i className="fas fa-moon text-indigo-400"></i>
            <span>Rest Recovery</span>
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={logs}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={12} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#1e293b' }}
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                />
                <Bar dataKey="hours" radius={[6, 6, 0, 0]}>
                  {logs.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.hours >= 7 ? '#6366f1' : '#f43f5e'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="glass-morphism p-6 rounded-2xl">
             <p className="text-xs font-bold text-slate-500 uppercase mb-1">Average Sleep</p>
             <p className="text-3xl font-black">7.4 <span className="text-sm font-normal text-slate-400">Hours</span></p>
          </div>
          <div className="glass-morphism p-6 rounded-2xl">
             <p className="text-xs font-bold text-slate-500 uppercase mb-1">Avg Quality</p>
             <p className="text-3xl font-black">8.2 / 10</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="glass-morphism rounded-3xl p-8 border-indigo-500/20 bg-gradient-to-br from-indigo-900/20 to-transparent">
          <h3 className="text-xl font-bold mb-6">Log Tonight's Sleep</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Duration: {hours}h</label>
              </div>
              <input 
                type="range" min="1" max="15" step="0.5" 
                value={hours} onChange={(e) => setHours(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Quality: {quality}/10</label>
              </div>
              <input 
                type="range" min="1" max="10" 
                value={quality} onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20">
              Submit Log (+15 XP)
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
