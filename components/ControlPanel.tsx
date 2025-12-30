import React, { useState } from 'react';
import { Calendar, Database, Shield, Wifi, HardDrive, Bell, Power, Server } from 'lucide-react';

interface WidgetProps {
  icon: React.ComponentType<any>;
  label: string;
  status?: 'active' | 'inactive' | 'warning';
  desc: string;
}

const Widget: React.FC<WidgetProps> = ({ icon: Icon, label, status = 'active', desc }) => {
    const [isOn, setIsOn] = useState(status === 'active');

    return (
        <div className={`
            relative p-6 rounded-3xl border transition-all duration-300 cursor-pointer overflow-hidden group
            ${isOn 
                ? 'bg-nexus-800/60 border-nexus-accent/30 hover:shadow-[0_0_30px_rgba(99,102,241,0.1)]' 
                : 'bg-slate-900/40 border-white/5 opacity-70 hover:opacity-100'
            }
        `}
        onClick={() => setIsOn(!isOn)}
        >
            <div className="flex justify-between items-start mb-4">
                <div className={`p-4 rounded-2xl transition-colors ${isOn ? 'bg-nexus-accent/10 text-nexus-accent border border-nexus-accent/20' : 'bg-slate-700/20 text-slate-500 border border-transparent'}`}>
                    <Icon size={24} />
                </div>
                <div className={`w-3 h-3 rounded-full shadow-lg transition-colors ${isOn ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.5)]' : 'bg-slate-600'}`} />
            </div>
            <h3 className={`text-xl font-bold mb-1 transition-colors ${isOn ? 'text-white' : 'text-slate-400'}`}>{label}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
            
            {/* Ambient Background Pulse */}
            {isOn && (
                <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-nexus-accent/5 rounded-full blur-[60px] group-hover:bg-nexus-accent/10 transition-all animate-pulse-slow" />
            )}
        </div>
    );
};

const ControlPanel: React.FC = () => {
  return (
    <div className="h-full flex flex-col overflow-hidden">
      <header className="p-6 lg:p-10 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">System Control Hub</h1>
            <p className="text-slate-400">Advanced infrastructure management and telemetry.</p>
        </div>
        <div className="flex items-center gap-3 px-6 py-3 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl shrink-0 shadow-lg">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
            <span className="text-emerald-400 text-sm font-bold tracking-wide uppercase">Core Systems: Nominal</span>
        </div>
      </header>

      {/* Floating System Grid Container */}
      <div className="flex-1 mx-6 lg:mx-10 mb-6 bg-nexus-800/20 backdrop-blur-xl border border-white/5 rounded-[2.5rem] flex flex-col overflow-hidden shadow-2xl">
          <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-12 scrollbar-hide">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <Widget icon={Calendar} label="Calendar Sync" desc="Cloud-native calendar bridging" />
                <Widget icon={Database} label="Main Database" desc="Cluster 01 - Primary Read/Write" />
                <Widget icon={Shield} label="Nexus Guard" desc="Encrypted tunneling & threat wall" />
                <Widget icon={Wifi} label="Global API" desc="Edge distributed endpoint network" />
                <Widget icon={HardDrive} label="Nexus Vault" desc="Cold storage redundancy nodes" status="inactive" />
                <Widget icon={Bell} label="Alert Center" desc="Unified event notification bridge" />
                <Widget icon={Server} label="Compute Mesh" desc="Virtualized container scaling" />
                <Widget icon={Power} label="Maintenance" desc="Full-stack offline maintenance" status="inactive" />
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 shadow-inner">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-white">Live System Telemetry</h3>
                    <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
                        <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-nexus-accent rounded-full" /> TRACE</span>
                        <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> LOG</span>
                    </div>
                </div>
                <div className="space-y-3 font-mono text-xs lg:text-sm max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {[...Array(15)].map((_, i) => (
                        <div key={i} className="group flex items-center gap-4 text-slate-400 border-b border-white/5 last:border-0 pb-3 last:pb-0 hover:bg-white/5 transition-colors p-2 rounded-lg">
                            <span className="text-nexus-accent font-bold opacity-70 w-24">
                                {new Date(Date.now() - i * 1000 * 60 * 7).toISOString().split('T')[1].split('.')[0]}
                            </span>
                            <span className="flex-1 truncate text-slate-300">
                                <span className="text-slate-500 mr-2">[NODE-ALPHA-{100 + i}]</span>
                                Heartbeat packet {3400+i} received from us-east-1 load balancer
                            </span>
                            <span className="text-emerald-500 text-[10px] font-bold px-3 py-1 bg-emerald-500/10 rounded-lg border border-emerald-500/20 shrink-0">STATUS_OK</span>
                        </div>
                    ))}
                </div>
            </div>
          </div>
      </div>
    </div>
  );
};

export default ControlPanel;