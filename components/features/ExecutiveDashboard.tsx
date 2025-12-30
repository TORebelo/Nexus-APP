
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  RadialBarChart, RadialBar
} from 'recharts';
import { 
  Users, Zap, ArrowUpRight, ArrowDownRight, 
  Activity, MoreHorizontal,
  Wallet, PieChart as PieIcon, ArrowRight
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const revenueData = [
  { date: 'W1', revenue: 42000, target: 38000, profit: 12000 },
  { date: 'W2', revenue: 48000, target: 39000, profit: 15000 },
  { date: 'W3', revenue: 45000, target: 40000, profit: 13000 },
  { date: 'W4', revenue: 58000, target: 41000, profit: 18000 },
  { date: 'W5', revenue: 64232, target: 42000, profit: 22000 },
];

const goalsData = [
  { name: 'Revenue', uv: 85, fill: '#10b981' },
  { name: 'Acquisition', uv: 65, fill: '#6366f1' },
  { name: 'Retention', uv: 92, fill: '#f59e0b' },
];

const activityFeed = [
  { id: 1, type: 'Sale', desc: 'Enterprise license closed', val: '+€12,400', time: '2m ago', icon: Wallet, color: 'text-emerald-500 bg-emerald-500/10' },
  { id: 2, type: 'Lead', desc: 'New strategic partner (DACH)', val: 'High Priority', time: '15m ago', icon: Users, color: 'text-blue-500 bg-blue-500/10' },
  { id: 3, type: 'Alert', desc: 'Server load threshold peak', val: '92%', time: '45m ago', icon: Activity, color: 'text-rose-500 bg-rose-500/10' },
  { id: 4, type: 'Churn', desc: 'Account downgrade detected', val: '-€400', time: '1h ago', icon: ArrowDownRight, color: 'text-zinc-400 bg-zinc-800' },
];

const StatCard = ({ title, value, sub, trend, icon: Icon, colorClass }: any) => (
  <div className="relative overflow-hidden bg-[#18181b]/40 backdrop-blur-md border border-white/5 rounded-3xl p-6 group hover:border-white/10 transition-all duration-500 hover:bg-[#18181b]/60 hover:-translate-y-1 shadow-xl">
    <div className={`absolute -right-6 -top-6 w-32 h-32 bg-gradient-to-br ${colorClass} opacity-0 group-hover:opacity-10 transition-opacity duration-700 blur-3xl rounded-full`} />
    
    <div className="flex justify-between items-start mb-6 relative z-10">
      <div className="p-3 bg-zinc-950/50 border border-white/5 rounded-2xl text-zinc-400 group-hover:text-white transition-colors">
        <Icon size={20} />
      </div>
      <span className={`flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full border ${trend > 0 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
        {trend > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        {Math.abs(trend)}%
      </span>
    </div>
    
    <div className="relative z-10 animate-fade-in-up">
      <h3 className="text-3xl font-bold text-white tracking-tight mb-1">{value}</h3>
      <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest">{title}</p>
      <p className="text-[10px] text-zinc-600 mt-3 font-medium">{sub}</p>
    </div>
  </div>
);

const ExecutiveDashboard: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="h-full flex flex-col bg-[#09090b] animate-fade-in font-sans relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-white/5 bg-[#09090b]/80 backdrop-blur-md shrink-0 z-20">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-3">
            Executive Command
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[9px] font-black uppercase tracking-widest border border-emerald-500/20 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"/> Live
            </span>
          </h1>
          <p className="text-xs text-zinc-500 font-medium mt-1">Real-time business telemetry & strategic forecasting.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="text-right hidden sm:block">
              <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Global Status</p>
              <p className="text-xs font-bold text-emerald-400 flex items-center justify-end gap-1">Optimal <Zap size={10} fill="currentColor" /></p>
           </div>
           <button className="p-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-colors hover:bg-zinc-800">
              <MoreHorizontal size={18} />
           </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-8 lg:px-12 py-8 space-y-8 scrollbar-hide z-10">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Total Revenue" 
            value="€84,232" 
            sub="vs €72k last month" 
            trend={14.2} 
            icon={Wallet}
            colorClass="from-emerald-500 to-teal-500"
          />
          <StatCard 
            title="Active Entities" 
            value="1,408" 
            sub="+124 new this week" 
            trend={8.5} 
            icon={Users} 
            colorClass="from-blue-500 to-indigo-500"
          />
          <StatCard 
            title="Avg Deal Size" 
            value="€3,250" 
            sub="Enterprise segment growth" 
            trend={2.1} 
            icon={PieIcon} 
            colorClass="from-purple-500 to-pink-500"
          />
          <StatCard 
            title="Burn Rate" 
            value="€12.4k" 
            sub="Infrastructure optimization" 
            trend={-4.3} 
            icon={Activity} 
            colorClass="from-orange-500 to-red-500"
          />
        </div>

        {/* Main Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Chart Section */}
          <div className="lg:col-span-2 bg-[#18181b]/60 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 relative group hover:border-white/10 transition-colors shadow-2xl">
             <div className="flex justify-between items-center mb-8">
                <div>
                   <h3 className="text-lg font-bold text-white tracking-tight">Financial Velocity</h3>
                   <p className="text-xs text-zinc-500 font-medium mt-1">Revenue vs Projected Targets (Q4)</p>
                </div>
                <div className="flex gap-2">
                   <select className="bg-zinc-950 border border-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-widest rounded-lg px-3 py-1.5 focus:outline-none hover:border-zinc-700 transition-colors cursor-pointer">
                      <option>This Quarter</option>
                      <option>Last Quarter</option>
                   </select>
                </div>
             </div>
             
             <div className="h-[350px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                   <defs>
                     <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                       <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                     </linearGradient>
                     <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                       <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} opacity={0.5} />
                   <XAxis dataKey="date" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                   <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `€${val/1000}k`} />
                   <Tooltip 
                     contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)' }}
                     itemStyle={{ fontSize: '12px', fontWeight: 'bold', color: '#fff' }}
                     cursor={{stroke: '#27272a', strokeWidth: 1}}
                   />
                   <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                   <Area type="monotone" dataKey="target" stroke="#6366f1" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
          </div>

          {/* Side Panel: Goals & Feed */}
          <div className="space-y-6">
             
             {/* Progress Circles */}
             <div className="bg-[#18181b]/60 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 flex flex-col items-center hover:border-white/10 transition-colors shadow-2xl">
                <div className="flex justify-between w-full mb-4">
                   <h3 className="text-sm font-bold text-white tracking-widest uppercase">Quarterly Goals</h3>
                   <MoreHorizontal size={16} className="text-zinc-600 hover:text-white cursor-pointer transition-colors"/>
                </div>
                <div className="h-[200px] w-full relative">
                   <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart cx="50%" cy="50%" innerRadius="40%" outerRadius="100%" barSize={10} data={goalsData}>
                         <RadialBar background dataKey="uv" cornerRadius={10} />
                         <Tooltip cursor={false} contentStyle={{ backgroundColor: '#09090b', borderRadius: '8px', border: 'none' }} />
                      </RadialBarChart>
                   </ResponsiveContainer>
                   <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-4xl font-black text-white tracking-tighter">82%</span>
                      <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Aggregate</span>
                   </div>
                </div>
                <div className="w-full mt-6 space-y-3">
                   {goalsData.map((g, i) => (
                      <div key={i} className="flex justify-between items-center text-xs">
                         <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: g.fill }} />
                            <span className="text-zinc-400 font-medium">{g.name}</span>
                         </div>
                         <span className="text-white font-bold">{g.uv}%</span>
                      </div>
                   ))}
                </div>
             </div>

             {/* Activity Feed */}
             <div className="bg-[#18181b]/60 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 hover:border-white/10 transition-colors shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                   <h3 className="text-sm font-bold text-white tracking-widest uppercase">Live Pulse</h3>
                   <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                   </span>
                </div>
                <div className="space-y-6">
                   {activityFeed.map((item) => (
                      <div key={item.id} className="flex items-start gap-4 group">
                         <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${item.color}`}>
                            <item.icon size={14} />
                         </div>
                         <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center">
                               <p className="text-xs font-bold text-white truncate group-hover:text-zinc-200 transition-colors">{item.type}</p>
                               <span className="text-[9px] text-zinc-600 font-mono">{item.time}</span>
                            </div>
                            <p className="text-[11px] text-zinc-400 truncate mt-0.5">{item.desc}</p>
                         </div>
                      </div>
                   ))}
                </div>
                <button className="w-full mt-6 py-3 rounded-xl border border-zinc-800 bg-zinc-950/50 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 hover:text-white hover:bg-zinc-900 transition-all flex items-center justify-center gap-2 group">
                   Full Audit Log <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform"/>
                </button>
             </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveDashboard;
