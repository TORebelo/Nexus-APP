
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Search, RefreshCw, Activity, CheckCircle2, X, ShieldAlert, 
  Clock, ChevronRight, Database, Cpu, MoreHorizontal, 
  ExternalLink, Terminal, User, Zap, BarChart3, Briefcase, 
  ArrowRight, ShieldCheck, FileText, Globe
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { supabase } from '../../lib/supabase';
import { ProcessState } from '../../types';

const ActionCenter: React.FC = () => {
  const { t } = useLanguage();
  const [tasks, setTasks] = useState<ProcessState[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'MARKET' | 'RISK' | 'CAPITAL'>('ALL');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('process_state')
        .select('*')
        .neq('status', 'COMPLETED')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTasks((data || []) as ProcessState[]);
      if (data && data.length > 0 && !selectedTaskId) setSelectedTaskId(data[0].id);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedTaskId]);

  useEffect(() => {
    fetchTasks();
    const channel = supabase.channel('command_hub_live').on('postgres_changes', { event: '*', schema: 'public', table: 'process_state' }, () => fetchTasks()).subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [fetchTasks]);

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    try {
      const { error } = await supabase.from('process_state').update({ status: newStatus }).eq('id', id);
      if (error) throw error;
      const remaining = tasks.filter(t => t.id !== id);
      setTasks(remaining);
      setSelectedTaskId(remaining[0]?.id || null);
    } catch (err) {
      console.error(err);
    }
  };

  const selectedTask = tasks.find(t => t.id === selectedTaskId);

  return (
    <div className="h-full flex bg-[#121214] text-zinc-300 overflow-hidden animate-fade-in font-sans">
      
      {/* SIDEBAR DE OPERAÇÕES */}
      <div className="w-72 border-r border-zinc-800 flex flex-col shrink-0 bg-zinc-900">
        <div className="p-4 border-b border-zinc-800/50 flex items-center justify-between">
          <h2 className="text-sm font-bold text-white tracking-tight">Algorithmic Ops</h2>
          <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full" />
        </div>

        <div className="p-3 border-b border-zinc-800/50">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={12} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-zinc-800/50 border border-zinc-700 rounded-md py-1.5 pl-8 pr-3 text-[10px] text-zinc-300 focus:outline-none focus:border-zinc-600 transition-all placeholder:text-zinc-600" 
              />
           </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6 custom-scrollbar">
           <div>
              <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mb-2 px-2">Categorias</p>
              <div className="space-y-0.5">
                 {[
                   { id: 'ALL', label: 'All Operations', icon: Database },
                   { id: 'MARKET', label: 'Market Liquidity', icon: BarChart3 },
                   { id: 'RISK', label: 'Risk Assessment', icon: ShieldCheck },
                   { id: 'CAPITAL', label: 'Capital Flows', icon: Briefcase }
                 ].map(cat => (
                   <button 
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id as any)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-[10px] font-bold transition-all ${activeCategory === cat.id ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                   >
                     <cat.icon size={12} className={activeCategory === cat.id ? 'text-white' : 'text-zinc-600'} />
                     {cat.label}
                   </button>
                 ))}
              </div>
           </div>

           <div>
              <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mb-2 px-2">Pendentes ({tasks.length})</p>
              <div className="space-y-0.5">
                 {loading && tasks.length === 0 ? (
                   [...Array(4)].map((_, i) => <div key={i} className="h-10 bg-zinc-800/50 animate-pulse rounded-md mb-1" />)
                 ) : (
                   tasks.map(task => (
                     <button 
                      key={task.id}
                      onClick={() => setSelectedTaskId(task.id)}
                      className={`w-full text-left p-2.5 rounded-md transition-all border ${selectedTaskId === task.id ? 'bg-zinc-800 border-zinc-700' : 'border-transparent hover:bg-zinc-800/50'}`}
                     >
                        <div className="flex justify-between items-center mb-1">
                           <span className={`text-[10px] font-bold truncate max-w-[120px] ${selectedTaskId === task.id ? 'text-white' : 'text-zinc-400'}`}>{task.title}</span>
                           <span className="text-[8px] font-mono text-zinc-600">{new Date(task.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <div className={`w-1 h-1 rounded-full ${task.type.includes('RISK') ? 'bg-rose-500' : 'bg-blue-500'}`} />
                           <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">{task.type}</span>
                        </div>
                     </button>
                   ))
                 )}
              </div>
           </div>
        </nav>
      </div>

      {/* ÁREA PRINCIPAL */}
      <div className="flex-1 flex flex-col bg-[#121214] relative overflow-hidden">
        {selectedTask ? (
          <div className="h-full flex flex-col animate-fade-in relative">
            <header className="px-8 py-6 border-b border-zinc-800/50 flex justify-between items-start bg-zinc-900/10">
               <div>
                  <div className="flex items-center gap-2 text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">
                     <span className="text-zinc-400">Analysis Node</span>
                     <ChevronRight size={10} />
                     <span className="text-white">{selectedTask.type}</span>
                  </div>
                  <h1 className="text-2xl font-bold text-white tracking-tight">{selectedTask.title}</h1>
               </div>
               <div className="flex items-center gap-6">
                  <div className="text-right hidden lg:block">
                     <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Credits</p>
                     <p className="text-sm font-mono font-bold text-white">4,250</p>
                  </div>
                  <div className="w-px h-8 bg-zinc-800" />
                  <button onClick={fetchTasks} className="p-2 bg-zinc-900 border border-zinc-700 rounded-md text-zinc-500 hover:text-white transition-all"><RefreshCw size={14} className={loading ? 'animate-spin' : ''}/></button>
               </div>
            </header>

            <div className="flex-1 overflow-y-auto p-12 space-y-12 custom-scrollbar pb-40">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { label: 'Origin Entity', value: selectedTask.context_pointer?.contact_name || 'System', icon: User },
                    { label: 'Valuation Index', value: selectedTask.data?.risk_score ? `${100 - selectedTask.data.risk_score}%` : 'Standard', icon: Zap },
                    { label: 'Timestamp', value: new Date(selectedTask.created_at).toLocaleString(), icon: Clock }
                  ].map((item, i) => (
                    <div key={i} className="p-6 bg-zinc-900 border border-zinc-800 rounded-lg space-y-3">
                       <div className="flex items-center gap-2 text-zinc-600">
                          <item.icon size={13} strokeWidth={2.5} />
                          <span className="text-[9px] font-black uppercase tracking-widest">{item.label}</span>
                       </div>
                       <p className="text-lg font-bold text-zinc-200">{item.value}</p>
                    </div>
                  ))}
               </div>

               <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-12 shadow-xl space-y-10">
                  <div className="flex justify-between items-center">
                     <div className="flex items-center gap-3">
                        <Terminal size={16} className="text-zinc-600" />
                        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400">Algorithmic Insight</h3>
                     </div>
                     <span className="text-[10px] font-mono text-zinc-600 italic">Confidence Level: 0.982</span>
                  </div>

                  <div className="text-zinc-400 leading-relaxed space-y-6">
                    {selectedTask.type === 'APPROVAL_DRAFT' ? (
                      <>
                        <p className="text-xl font-medium text-zinc-200">Suggested financial transmission ready for authorization.</p>
                        <div className="bg-zinc-950 p-8 rounded-lg border border-zinc-800 font-mono text-sm space-y-4">
                           <div className="border-b border-zinc-800 pb-2 flex justify-between">
                              <span className="text-zinc-600 font-black">SUBJECT</span>
                              <span className="text-zinc-300">{selectedTask.data?.suggested_subject}</span>
                           </div>
                           <p className="leading-relaxed text-zinc-400">{selectedTask.data?.suggested_body}</p>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col lg:flex-row gap-12 items-center">
                         <div className="flex-1 space-y-6">
                            <div className="flex items-center gap-4 text-rose-500">
                               <ShieldAlert size={28} />
                               <h4 className="text-xl font-bold uppercase tracking-tight">System Intervention Required</h4>
                            </div>
                            <p className="text-sm">Critical deviation detected in standard algorithmic flow. Node: EU_WEST_1 flagged for compliance review. Automatic propagation halted.</p>
                         </div>
                         <div className="w-64 h-64 bg-zinc-950 border border-zinc-800 rounded-full flex flex-col items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-rose-500/5 animate-pulse" />
                            <span className="text-[10px] font-black text-rose-500/60 uppercase tracking-widest mb-2 relative z-10">Risk Core</span>
                            <span className="text-7xl font-black text-white tracking-tighter relative z-10">{selectedTask.data?.risk_score}%</span>
                         </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-10 border-t border-zinc-800 flex items-start gap-6">
                     <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center border border-zinc-800 shrink-0">
                        <CheckCircle2 size={20} className="text-emerald-500/60" />
                     </div>
                     <div>
                        <h5 className="text-[10px] font-black uppercase tracking-widest text-zinc-300 mb-1">Nexus Strategic Validation</h5>
                        <p className="text-xs text-zinc-500 leading-relaxed font-medium italic">Based on the current fiscal architecture and partner reputation index, this transaction is optimized for immediate execution. Delay may result in sub-optimal liquidity placement.</p>
                     </div>
                  </div>
               </div>
            </div>

            {/* FLOATING ACTION PILL */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-zinc-900/90 backdrop-blur-2xl border border-zinc-700/50 p-2 rounded-lg shadow-3xl z-[100] animate-fade-in-up">
               <button 
                onClick={() => handleStatusUpdate(selectedTask.id, 'REJECTED')}
                className="px-6 py-3 bg-zinc-950 border border-zinc-800 text-rose-500 hover:bg-rose-500/10 rounded-md text-[10px] font-black uppercase tracking-widest transition-all"
               >
                 Reject & Flag
               </button>
               <button 
                onClick={() => handleStatusUpdate(selectedTask.id, 'COMPLETED')}
                className="px-10 py-3 bg-white text-zinc-950 rounded-md text-[10px] font-black uppercase tracking-widest transition-all hover:bg-zinc-200 flex items-center gap-3 shadow-xl"
               >
                 Commit Execution <ArrowRight size={16} strokeWidth={3} />
               </button>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center opacity-20 text-center p-20 select-none animate-fade-in">
             <Cpu size={80} className="mb-10 text-zinc-800" />
             <p className="text-[12px] font-black uppercase tracking-[0.5em] text-zinc-700">Strategic Processor Idle</p>
             <p className="text-[10px] font-bold text-zinc-800 mt-4 italic uppercase tracking-widest">Awaiting incoming data streams</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActionCenter;
