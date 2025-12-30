import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, PieChart, Pie 
} from 'recharts';
import { 
  TrendingUp, Users, DollarSign, Zap, ArrowUpRight, ArrowDownRight, 
  Activity, Target, Globe, Briefcase, ChevronRight, Sparkles 
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const revenueData = [
  { date: 'Oct 01', revenue: 42000, target: 40000 },
  { date: 'Oct 08', revenue: 48000, target: 41000 },
  { date: 'Oct 15', revenue: 45000, target: 42000 },
  { date: 'Oct 22', revenue: 52000, target: 43000 },
  { date: 'Oct 29', revenue: 61000, target: 44000 },
  { date: 'Nov 05', revenue: 58000, target: 45000 },
  { date: 'Nov 12', revenue: 64232, target: 46000 },
];

const segmentData = [
  { name: 'Enterprise', value: 45, color: '#f4f4f5' },
  { name: 'SME', value: 30, color: '#71717a' },
  { name: 'Public', value: 15, color: '#3f3f46' },
  { name: 'Others', value: 10, color: '#27272a' },
];

const MetricCard = ({ title, value, change, trend, icon: Icon, description }: any) => (
  <div className="group bg-zinc-900/40 backdrop-blur-md border border-zinc-800 rounded-3xl p-6 hover:border-zinc-700 transition-all duration-500 shadow-2xl relative overflow-hidden">
    <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/[0.02] rounded-full blur-2xl group-hover:bg-white/[0.05] transition-all" />
    <div className="flex justify-between items-start relative z-10">
      <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-2xl text-zinc-400 group-hover:text-white transition-colors">
        <Icon size={20} />
      </div>
      <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
        {trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        {change}%
      </div>
    </div>
    <div className="mt-6">
      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
      <p className="text-xs text-zinc-600 mt-2 font-medium">{description}</p>
    </div>
  </div>
);

const ExecutiveDashboard: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="h-full flex flex-col animate-fade-in overflow-hidden">
      <header className="p-8 lg:p-12 pb-6 shrink-0 flex justify-between items-end">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">{t('liveTelemetry')}</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-zinc-100 tracking-tight">{t('executiveSummary')}</h1>
          <p className="text-zinc-500 text-sm font-medium">{t('businessOptimal')}</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-400 hover:text-white hover:border-zinc-600 transition-all flex items-center gap-2">
            <Globe size={14} /> {t('globalView')}
          </button>
          <button className="px-5 py-2.5 bg-zinc-100 text-zinc-950 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-white transition-all shadow-xl shadow-white/5 active:scale-95">
            {t('exportAudit')}
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-8 lg:px-12 pb-12 space-y-8 scrollbar-hide">
        {/* Core Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard 
            title={t('totalRevenue')} 
            value="$84,232.00" 
            change="14.2" 
            trend="up" 
            icon={DollarSign} 
            description="Net revenue this billing cycle"
          />
          <MetricCard 
            title={t('customerBase')} 
            value="12,408" 
            change="8.1" 
            trend="up" 
            icon={Users} 
            description="Active recurring accounts"
          />
          <MetricCard 
            title={t('opEfficiency')} 
            value="94.2%" 
            change="2.4" 
            trend="up" 
            icon={Zap} 
            description="Autonomous task completion"
          />
          <MetricCard 
            title={t('churnRate')} 
            value="1.84%" 
            change="0.5" 
            trend="down" 
            icon={Activity} 
            description="L30D account cancellations"
          />
        </div>

        {/* Primary Data Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-zinc-900/40 backdrop-blur-md border border-zinc-800 rounded-[2.5rem] p-8 shadow-2xl h-[450px] flex flex-col">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">{t('growthVelocity')}</h3>
                <p className="text-xs text-zinc-500 font-medium">{t('actualVsTarget')}</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-white" />
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{t('revenue')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-zinc-800" />
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Target</span>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ffffff" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} opacity={0.5} />
                  <XAxis dataKey="date" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} tickMargin={10} />
                  <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="target" stroke="#27272a" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
                  <Area type="monotone" dataKey="revenue" stroke="#ffffff" strokeWidth={3} fillOpacity={1} fill="url(#revenueGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800 rounded-[2.5rem] p-8 shadow-2xl h-[450px] flex flex-col">
            <h3 className="text-lg font-bold text-white tracking-tight mb-8">{t('segmentDistribution')}</h3>
            <div className="flex-1 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={segmentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {segmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip 
                     contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                 <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600">Leader</span>
                 <span className="text-2xl font-bold text-white">Enterprise</span>
              </div>
            </div>
            <div className="mt-6 space-y-2">
               {segmentData.map((s, i) => (
                 <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                       <span className="text-xs text-zinc-500">{s.name}</span>
                    </div>
                    <span className="text-xs font-mono text-zinc-300">{s.value}%</span>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Lower Row: Initiatives & Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="bg-zinc-900/40 border border-zinc-800 rounded-[2rem] p-8 shadow-xl">
              <div className="flex justify-between items-center mb-8">
                 <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-widest flex items-center gap-2">
                    <Target size={16} className="text-zinc-500" /> {t('activeInitiatives')}
                 </h3>
                 <button className="text-[10px] font-bold text-zinc-500 hover:text-white transition-colors">{t('viewAll')}</button>
              </div>
              <div className="space-y-6">
                 {[
                   { label: 'Q4 Infrastructure Scaling', progress: 85, status: 'On Track' },
                   { label: 'European Market Expansion', progress: 42, status: 'Strategic' },
                   { label: 'AI Agent v3.0 Deployment', progress: 91, status: 'Crucial' },
                   { label: 'ISO Security Audit', progress: 15, status: 'In Queue' },
                 ].map((ini, i) => (
                   <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs">
                         <span className="font-bold text-zinc-300">{ini.label}</span>
                         <span className="text-zinc-500">{ini.progress}%</span>
                      </div>
                      <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                         <div className="h-full bg-zinc-100 transition-all duration-1000" style={{ width: `${ini.progress}%` }} />
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="bg-zinc-950 border border-zinc-800 rounded-[2rem] p-8 shadow-inner relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-100/[0.02] to-transparent pointer-events-none" />
              <div className="flex items-start justify-between mb-8">
                 <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl">
                    <Sparkles className="text-zinc-400 group-hover:text-white transition-colors" size={24} />
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600">{t('nexusIntelligence')}</p>
                    <p className="text-xs text-zinc-400 mt-1">{t('autonomousStrategy')}</p>
                 </div>
              </div>
              <p className="text-xl font-light text-zinc-300 leading-relaxed italic">
                {t('strategyQuote')}
              </p>
              <button className="mt-8 flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-300 hover:bg-zinc-800 transition-all">
                 {t('generateProposal')} <ChevronRight size={14} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveDashboard;