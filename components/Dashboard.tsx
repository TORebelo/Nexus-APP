import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, Users, DollarSign, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const data = [
  { name: 'Mon', revenue: 4000, users: 2400 },
  { name: 'Tue', revenue: 3000, users: 1398 },
  { name: 'Wed', revenue: 2000, users: 9800 },
  { name: 'Thu', revenue: 2780, users: 3908 },
  { name: 'Fri', revenue: 1890, users: 4800 },
  { name: 'Sat', revenue: 2390, users: 3800 },
  { name: 'Sun', revenue: 3490, users: 4300 },
];

const trafficSource = [
  { name: 'Direct', value: 400 },
  { name: 'Social', value: 300 },
  { name: 'Organic', value: 300 },
  { name: 'Referral', value: 200 },
];

const MetricCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <div className="bg-nexus-800/40 backdrop-blur-md border border-white/5 p-4 lg:p-6 rounded-2xl hover:border-nexus-accent/30 transition-all duration-300 shadow-xl">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-400 text-xs lg:text-sm font-medium mb-1">{title}</p>
        <h3 className="text-xl lg:text-3xl font-bold text-white tracking-tight">{value}</h3>
      </div>
      <div className={`p-2 lg:p-3 rounded-xl ${trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
        <Icon size={20} className="lg:w-6 lg:h-6" />
      </div>
    </div>
    <div className="mt-2 lg:mt-4 flex items-center">
      <span className={`text-xs font-medium flex items-center ${trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
        {trend === 'up' ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
        {Math.abs(change)}%
      </span>
      <span className="text-slate-500 text-xs ml-2">vs last month</span>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="h-full flex flex-col animate-fade-in overflow-hidden">
      <header className="p-6 lg:p-10 pb-6 shrink-0">
        <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">Command Center</h1>
        <p className="text-slate-400">Real-time business intelligence overview.</p>
      </header>

      {/* Floating Content Body */}
      <div className="flex-1 mx-6 lg:mx-10 mb-6 bg-nexus-800/20 backdrop-blur-xl border border-white/5 rounded-[2.5rem] flex flex-col overflow-hidden shadow-2xl">
          <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-8 scrollbar-hide">
            {/* Metrics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              <MetricCard title="Total Revenue" value="$84,232" change={12.5} icon={DollarSign} trend="up" />
              <MetricCard title="Active Users" value="12,345" change={8.2} icon={Users} trend="up" />
              <MetricCard title="Bounce Rate" value="42.3%" change={-2.1} icon={Activity} trend="down" />
              <MetricCard title="Growth" value="+24.8%" change={4.3} icon={TrendingUp} trend="up" />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-6">
              <div className="lg:col-span-2 bg-nexus-800/40 backdrop-blur-md border border-white/5 p-6 rounded-2xl h-[350px] lg:h-[400px] shadow-xl">
                <h3 className="text-lg font-semibold text-white mb-6">Revenue Trajectory</h3>
                <ResponsiveContainer width="100%" height="85%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} vertical={false} />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#151A25', borderColor: '#334155', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#6366F1" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-nexus-800/40 backdrop-blur-md border border-white/5 p-6 rounded-2xl h-[350px] lg:h-[400px] shadow-xl">
                <h3 className="text-lg font-semibold text-white mb-6">Traffic Sources</h3>
                <ResponsiveContainer width="100%" height="85%">
                  <BarChart data={trafficSource} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} horizontal={true} vertical={false} />
                    <XAxis type="number" stroke="#94a3b8" hide />
                    <YAxis dataKey="name" type="category" stroke="#94a3b8" width={60} tickLine={false} axisLine={false} />
                    <Tooltip 
                       cursor={{fill: 'transparent'}}
                       contentStyle={{ backgroundColor: '#151A25', borderColor: '#334155', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                    />
                    <Bar dataKey="value" fill="#818CF8" radius={[0, 4, 4, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
};

export default Dashboard;