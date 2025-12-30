
import React from 'react';
import { 
  Tooltip, ResponsiveContainer, BarChart, Bar, Cell, XAxis, YAxis, 
  CartesianGrid 
} from 'recharts';
import { 
  Sparkles, MessageSquare, Filter, CheckCircle2,
  Target, Mail, Languages, Zap, UserPlus, Clock, TrendingUp
} from 'lucide-react';
import { useDashboardStats } from '../../hooks/useDashboardStats';
import { useLanguage } from '../../hooks/useLanguage';

const persistenceData = [
  { name: '1st Contact', rate: 4.2, color: '#27272a' },
  { name: '2nd Follow-up', rate: 8.4, color: '#52525b' },
  { name: '3rd Follow-up', rate: 18.5, color: '#f4f4f5' },
];

const Insights: React.FC = () => {
  const { stats, isLoading } = useDashboardStats();
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div className="min-h-full bg-zinc-950 flex items-center justify-center py-20">
        <div className="w-12 h-12 border-2 border-zinc-800 border-t-zinc-200 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-zinc-950 animate-fade-in flex flex-col min-h-full">
      <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-900 bg-[#121214] shrink-0">
        <h1 className="text-xl font-bold text-zinc-100 tracking-tight flex items-center gap-2">
          {t('insights')} <Sparkles className="text-zinc-600" size={16} />
        </h1>
        <div className="flex flex-col items-end">
           <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Credits</span>
           <span className="text-sm font-mono font-bold text-white">4,250</span>
        </div>
      </header>

      <div className="px-10 lg:px-14 py-10 space-y-10">
        
        {/* Hunter & Content Savings Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none group-hover:bg-white/10 transition-all duration-700" />
            <div className="flex items-center gap-3 text-zinc-600 mb-10">
              <Languages size={18} />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">{t('contentSavings')}</span>
            </div>
            <div className="mb-4">
              <p className="text-zinc-500 text-[11px] font-black uppercase tracking-widest mb-2">{t('techDocs')}</p>
              <h2 className="text-7xl font-black text-white tracking-tighter">{stats.contentHoursSaved}</h2>
              <div className="flex items-center gap-4 mt-6">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
                   <Zap size={14} strokeWidth={3} />
                   <span className="text-[10px] font-black uppercase tracking-widest">{stats.translationVelocity}</span>
                </div>
                <span className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">Multi-market protocol active</span>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-[3rem] p-10 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-zinc-600 mb-10">
                <Target size={18} />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">{t('nexusHunter')}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-12">
                <div>
                  <p className="text-5xl font-black text-white mb-2 tracking-tighter">12</p>
                  <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.2em]">{t('replied')} This Week</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-2xl text-zinc-500">
                    <UserPlus size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-zinc-200">124</p>
                    <p className="text-zinc-600 text-[9px] font-black uppercase tracking-widest">Prospects Identified</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 space-y-4">
               <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-zinc-100 w-[90%] rounded-full shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
               </div>
               <p className="text-[9px] text-zinc-600 font-black uppercase tracking-[0.3em] flex justify-between">
                 Nexus Hunter: 90% B2B Skew (Distributors) <span>Active</span>
               </p>
            </div>
          </div>
        </div>

        {/* Persistence Visualization Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Smart Nurture Persistence Chart */}
          <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-[3rem] p-10 shadow-2xl min-h-[500px] flex flex-col">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.4em] flex items-center gap-3">
                <Mail size={16} /> {t('smartNurture')}
              </h3>
            </div>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={persistenceData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={true} horizontal={false} opacity={0.3} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="#71717a" fontSize={10} axisLine={false} tickLine={false} width={100} />
                  <Tooltip 
                    cursor={{ fill: 'white', opacity: 0.05 }}
                    contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '16px' }}
                  />
                  <Bar dataKey="rate" radius={[0, 10, 10, 0]} barSize={40}>
                    {persistenceData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-6 text-[10px] text-zinc-600 font-bold uppercase tracking-widest text-center">
              The 3rd Follow-up generates <span className="text-white">4.4x more replies</span> than the first contact.
            </p>
          </div>

          {/* Outreach Insight Block */}
          <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-[3rem] p-10 shadow-2xl flex flex-col">
            <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.4em] mb-10 flex items-center gap-3">
               <MessageSquare size={16} /> Channel Distribution
            </h3>
            <div className="flex-1 flex flex-col justify-center space-y-8">
               <div className="p-8 bg-zinc-950 border border-zinc-900 rounded-[2rem] flex items-center justify-between group hover:border-emerald-500/30 transition-all">
                  <div className="flex items-center gap-5">
                     <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-2xl border border-emerald-500/20">
                        <MessageSquare size={28} />
                     </div>
                     <div>
                        <h4 className="text-xl font-bold text-white tracking-tight">WhatsApp Business</h4>
                        <p className="text-[10px] font-black uppercase text-zinc-600 tracking-widest">Active distributors in Europe</p>
                     </div>
                  </div>
                  <div className="text-right">
                     <p className="text-2xl font-black text-white">82%</p>
                     <p className="text-[9px] font-bold text-zinc-700 uppercase tracking-widest">Efficiency</p>
                  </div>
               </div>

               <div className="p-8 bg-zinc-950 border border-zinc-900 rounded-[2rem] flex items-center justify-between group hover:border-zinc-500 transition-all">
                  <div className="flex items-center gap-5">
                     <div className="p-4 bg-zinc-900 text-zinc-400 rounded-2xl border border-zinc-800">
                        <Mail size={28} />
                     </div>
                     <div>
                        <h4 className="text-xl font-bold text-white tracking-tight">Cold Email Nurture</h4>
                        <p className="text-[10px] font-black uppercase text-zinc-600 tracking-widest">Persistent Prospecting Engine</p>
                     </div>
                  </div>
                  <div className="text-right">
                     <p className="text-2xl font-black text-white">18.5%</p>
                     <p className="text-[9px] font-bold text-zinc-700 uppercase tracking-widest">Reply Rate</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
