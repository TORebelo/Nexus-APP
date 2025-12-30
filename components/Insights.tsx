import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Sparkles, TrendingUp, Clock, Zap, Wallet } from 'lucide-react';
import { useDashboardStats } from '../hooks/useDashboardStats';
import { useLanguage } from '../hooks/useLanguage';

const revenueData = [
  { name: '01', val: 2400 }, { name: '05', val: 3200 }, { name: '10', val: 2800 },
  { name: '15', val: 4500 }, { name: '20', val: 3800 }, { name: '25', val: 5100 },
  { name: '30', val: 5900 },
];

const pipelineData = [
  { name: 'Leads', val: 84, color: '#3f3f46' },
  { name: 'Qualificados', val: 42, color: '#52525b' },
  { name: 'Negociação', val: 18, color: '#71717a' },
  { name: 'Ganhos', val: 12, color: '#f4f4f5' },
];

const Insights: React.FC = () => {
  const { stats, isLoading } = useDashboardStats();
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div className="h-full bg-zinc-950 flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-zinc-800 border-t-zinc-200 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-zinc-950 animate-fade-in overflow-hidden">
      <header className="p-6 lg:p-10 pb-6 shrink-0">
        <h1 className="text-2xl lg:text-3xl font-bold text-zinc-100 mb-1 flex items-center gap-3">
          {t('insightsHeader')} <Sparkles className="text-zinc-500" size={24} />
        </h1>
        <p className="text-zinc-500 text-sm">{t('insightsSubheader')}</p>
      </header>

      <div className="flex-1 overflow-y-auto px-6 lg:px-10 pb-10 space-y-6 scrollbar-hide">
        {/* ROI Block - Efficiency Focus */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none group-hover:bg-white/10 transition-all duration-700" />
            
            <div className="flex items-center gap-3 text-zinc-500 mb-8">
              <Clock size={16} />
              <span className="text-[10px] font-black uppercase tracking-widest">Efficiency Multiplier (ROI)</span>
            </div>
            
            <div className="mb-4">
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">{t('timeSaved')} (Est.)</p>
              <h2 className="text-6xl font-black text-white tracking-tighter">{stats.timeSaved}</h2>
              <p className="text-zinc-500 text-sm mt-2 flex items-center gap-2">
                <TrendingUp size={14} className="text-emerald-500" /> {stats.revenueGrowth} volume increase
              </p>
            </div>
            
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm mt-6">
              This represents a direct saving of <strong className="text-white">{stats.moneySaved}</strong> in operational resource costs this month.
            </p>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] p-8 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-zinc-500 mb-8">
                <Zap size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">{t('automatedActions')} (Impact)</span>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-5xl font-bold text-white mb-1 tracking-tighter">{stats.automatedActions}</p>
                  <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Tasks Triage 30d</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-white mb-1 tracking-tighter">12k</p>
                  <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Total Ops Index</p>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
               <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-zinc-100 w-[78%] rounded-full shadow-[0_0_10px_rgba(255,255,255,0.2)]" />
               </div>
               <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest flex justify-between">
                 {t('monthlyGoal')} <span>78%</span>
               </p>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] p-8 shadow-2xl h-[400px] flex flex-col">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-widest flex items-center gap-2">
                  <Wallet size={16} className="text-zinc-500" /> {t('revenueTrend')}
                </h3>
              </div>
              <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="zincGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f4f4f5" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#f4f4f5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px', fontSize: '12px' }}
                      itemStyle={{ color: '#fff' }}
                      cursor={{ stroke: '#3f3f46', strokeWidth: 1 }}
                    />
                    <Area type="monotone" dataKey="val" stroke="#f4f4f5" strokeWidth={2} fill="url(#zincGrad)" />
                    <XAxis dataKey="name" hide />
                    <YAxis hide />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
           </div>

           <div className="bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] p-8 shadow-2xl h-[400px] flex flex-col">
              <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-widest mb-8">{t('pipelineEfficiency')}</h3>
              <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={pipelineData} layout="vertical">
                      <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ display: 'none' }} />
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" stroke="#71717a" fontSize={10} axisLine={false} tickLine={false} width={80} />
                      <Bar dataKey="val" radius={[0, 8, 8, 0]} barSize={32}>
                        {pipelineData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                   </BarChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;