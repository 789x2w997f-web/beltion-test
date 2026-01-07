
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
// Import TrendingUp icon from lucide-react
import { TrendingUp } from 'lucide-react';

const DATA = [
  { day: 'Mon', balance: 120, work: 6 },
  { day: 'Tue', balance: 45, work: 8 },
  { day: 'Wed', balance: 150, work: 5 },
  { day: 'Thu', balance: 80, work: 7 },
  { day: 'Fri', balance: 200, work: 9 },
  { day: 'Sat', balance: 340, work: 2 },
  { day: 'Sun', balance: 300, work: 1 },
];

export const Journey: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-white">Your Journey</h2>
          <p className="text-slate-500">Tracking the economics of your productivity</p>
        </div>
        <div className="flex space-x-2">
          {['Week', 'Month', 'Year'].map(t => (
            <button key={t} className={`px-4 py-2 rounded-xl text-xs font-bold ${t === 'Week' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Leisure Balance Chart */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8">
          <h3 className="text-xl font-bold mb-8">Leisure Liquidity</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DATA}>
                <defs>
                  <linearGradient id="colorBal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" stroke="#475569" fontSize={12} axisLine={false} tickLine={false} />
                <YAxis stroke="#475569" fontSize={12} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px' }}
                />
                <Area type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorBal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Work Output Chart */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8">
          <h3 className="text-xl font-bold mb-8">Deep Work Yield</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" stroke="#475569" fontSize={12} axisLine={false} tickLine={false} />
                <YAxis stroke="#475569" fontSize={12} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}h`} />
                <Tooltip 
                  cursor={{ fill: '#1e293b' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px' }}
                />
                <Bar dataKey="work" fill="#10b981" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard label="Efficiency" value="+14%" trend="up" color="text-emerald-400" />
        <MetricCard label="Focus Depth" value="84" trend="up" color="text-indigo-400" />
        <MetricCard label="Sleep ROI" value="1.2" trend="down" color="text-rose-400" />
        <MetricCard label="Habit Streak" value="12d" trend="up" color="text-amber-400" />
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, trend, color }: { label: string, value: string, trend: 'up' | 'down', color: string }) => (
  <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6">
    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">{label}</p>
    <div className="flex items-center space-x-2">
      <span className={`text-2xl font-black ${color}`}>{value}</span>
      <TrendingUp size={14} className={trend === 'up' ? 'text-emerald-500' : 'text-rose-500 rotate-180'} />
    </div>
  </div>
);