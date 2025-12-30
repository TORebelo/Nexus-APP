
import React, { useState } from 'react';
import { 
  AlertCircle, 
  Clock, 
  CheckCircle, 
  X, 
  FileText, 
  MessageSquare, 
  Trash2, 
  Check, 
  Plus,
  ArrowRight,
  ExternalLink,
  Bot,
  Search,
  Filter
} from 'lucide-react';
import { Task } from '../types';
import { useDashboardStats } from '../hooks/useDashboardStats';
import { useLanguage } from '../hooks/useLanguage';

const ActionCenter: React.FC = () => {
  const { isLoading, tasks, setTasks } = useDashboardStats();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const { t } = useLanguage();

  // Fix: changed id parameter type to string to match Task.id
  const handleAction = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setTasks(prev => prev.filter(t => t.id !== id));
    if (selectedTask?.id === id) setSelectedTask(null);
  };

  return (
    <div className="h-full flex flex-col bg-zinc-950 animate-fade-in relative overflow-hidden">
      <header className="p-8 lg:px-12 lg:pt-12 lg:pb-8 shrink-0">
        <h1 className="text-3xl lg:text-4xl font-bold text-zinc-100 mb-1 tracking-tight">{t('actionCenter')}</h1>
        <p className="text-zinc-500 text-sm font-medium">{t('actionCenterSub')}</p>
      </header>

      <div className="flex-1 overflow-y-auto px-8 lg:px-12 pb-12 scrollbar-hide space-y-6">
        <div className="flex items-center justify-between gap-4 shrink-0 bg-zinc-900/30 p-3 rounded-2xl border border-zinc-800/50 backdrop-blur-sm">
           <div className="flex-1 relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
              <input 
                type="text" 
                placeholder={t('filter')} 
                className="w-full bg-transparent border-none rounded-xl py-2.5 pl-12 pr-4 text-zinc-300 focus:outline-none focus:ring-1 focus:ring-zinc-700 text-sm transition-all"
              />
           </div>
           <div className="flex items-center gap-3">
              <button className="p-2.5 text-zinc-500 hover:text-white transition-colors border border-transparent hover:border-zinc-800 rounded-xl">
                <Filter size={18} />
              </button>
              <div className="w-px h-8 bg-zinc-800/50 mx-1" />
              <button className="bg-zinc-100 hover:bg-white text-zinc-950 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-xl active:scale-95">
                <Plus size={14} strokeWidth={3} /> {t('newProcess')}
              </button>
           </div>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-zinc-600 text-[10px] font-black uppercase tracking-widest border-b border-zinc-800/50 bg-zinc-900/50">
                  <th className="px-10 py-6">{t('entityItem')}</th>
                  <th className="px-10 py-6">{t('classification')}</th>
                  <th className="px-10 py-6">{t('timestamp')}</th>
                  <th className="px-10 py-6">{t('priorityLevel')}</th>
                  <th className="px-10 py-6 text-right">{t('actionCenter')}</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {isLoading ? (
                  [...Array(6)].map((_, i) => (
                    <tr key={i} className="border-b border-zinc-800/30 animate-pulse">
                      <td colSpan={5} className="px-10 py-8 h-20 bg-zinc-900/20" />
                    </tr>
                  ))
                ) : (
                  tasks.map((task) => (
                    <tr 
                      key={task.id} 
                      onClick={() => setSelectedTask(task)}
                      className="border-b border-zinc-800/50 hover:bg-zinc-800/60 transition-all group cursor-pointer"
                    >
                      <td className="px-10 py-8">
                        <div className="flex flex-col">
                          <span className="text-zinc-200 font-bold tracking-tight mb-1 text-base">{task.client}</span>
                          {task.amount && <span className="text-zinc-500 font-mono text-xs tracking-wider">{task.amount}</span>}
                        </div>
                      </td>
                      <td className="px-10 py-8">
                         <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-widest border shadow-sm ${
                          task.type === 'Invoice' ? 'bg-amber-500/5 text-amber-500 border-amber-500/20' :
                          task.type === 'Lead' ? 'bg-zinc-100/5 text-zinc-100 border-zinc-100/20' :
                          task.type === 'System' ? 'bg-rose-500/5 text-rose-500 border-rose-500/20' :
                          'bg-zinc-800/50 text-zinc-500 border-zinc-700'
                        }`}>
                          {task.type}
                        </span>
                      </td>
                      <td className="px-10 py-8 text-zinc-600 font-mono text-xs">{task.date}</td>
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.1)] ${
                            task.priority === 'Critical' ? 'bg-rose-500 animate-pulse shadow-rose-500/30' :
                            task.priority === 'High' ? 'bg-amber-500' :
                            'bg-zinc-700'
                          }`} />
                          <span className="text-zinc-400 text-xs font-bold uppercase tracking-wider">{task.priority}</span>
                        </div>
                      </td>
                      <td className="px-10 py-8 text-right">
                        <div className="flex justify-end gap-3 transition-all">
                          {task.type === 'Invoice' ? (
                            <>
                              <button 
                                onClick={(e) => handleAction(e, task.id)} 
                                className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-950 text-emerald-500 hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all shadow-md active:scale-90" 
                                title={t('approve')}
                              >
                                <Check size={16} strokeWidth={3} />
                              </button>
                              <button 
                                onClick={(e) => handleAction(e, task.id)} 
                                className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-950 text-rose-500 hover:bg-rose-500/10 hover:border-rose-500/30 transition-all shadow-md active:scale-90" 
                                title={t('reject')}
                              >
                                <X size={16} strokeWidth={3} />
                              </button>
                            </>
                          ) : (
                            <button 
                              onClick={(e) => e.stopPropagation()} 
                              className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-300 hover:bg-white hover:text-black hover:border-white transition-all shadow-md active:scale-90"
                            >
                              <ArrowRight size={16} strokeWidth={3} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selectedTask && (
        <>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md z-40 animate-fade-in" onClick={() => setSelectedTask(null)} />
          <div className="absolute top-0 right-0 h-full w-full max-w-lg bg-zinc-900 border-l border-zinc-800 z-50 shadow-2xl flex flex-col animate-fade-in-right">
            <div className="p-10 flex justify-between items-center border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-zinc-950 rounded-2xl flex items-center justify-center border border-zinc-800 shadow-inner">
                   <FileText size={24} className="text-zinc-400" />
                 </div>
                 <div>
                    <h2 className="text-xl font-bold text-white tracking-tight">{selectedTask.client}</h2>
                    <p className="text-zinc-500 text-xs font-mono tracking-widest">{selectedTask.type} ARCHIVE #{selectedTask.id}</p>
                 </div>
              </div>
              <button onClick={() => setSelectedTask(null)} className="p-3 bg-zinc-800 hover:bg-zinc-700 rounded-2xl transition-all text-zinc-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 p-10 space-y-10 overflow-y-auto scrollbar-hide">
              <div className="bg-zinc-100/5 border border-zinc-100/10 rounded-3xl p-8 relative overflow-hidden group">
                 <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/[0.02] rounded-full blur-2xl" />
                 <div className="flex items-center gap-3 mb-6 relative z-10">
                    <Bot size={20} className="text-zinc-100" />
                    <span className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-100">{t('nexusIntelligence')} - {t('nexusAnalysis')}</span>
                 </div>
                 <p className="text-base text-zinc-300 leading-relaxed font-light italic relative z-10">
                    "{t('nexusAnalysisQuote')}"
                 </p>
              </div>

              <div className="space-y-8">
                 <div>
                    <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-600 mb-4">{t('requestDescription')}</h3>
                    <p className="text-base text-zinc-400 leading-relaxed">{selectedTask.description}</p>
                 </div>

                 <div className="grid grid-cols-2 gap-6">
                   <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 shadow-inner">
                     <p className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-600 mb-2">{t('priority')}</p>
                     <p className={`text-base font-bold tracking-tight ${selectedTask.priority === 'Critical' ? 'text-rose-500' : 'text-zinc-300'}`}>{selectedTask.priority}</p>
                   </div>
                   <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 shadow-inner">
                     <p className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-600 mb-2">{t('status')}</p>
                     <p className="text-base font-bold text-zinc-300 tracking-tight">{selectedTask.status}</p>
                   </div>
                 </div>
              </div>
            </div>

            <div className="p-10 border-t border-zinc-800 bg-zinc-950/50 flex gap-4">
              <button 
                onClick={(e) => handleAction(e as any, selectedTask.id)}
                className="flex-1 bg-zinc-100 text-zinc-950 py-5 rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-white transition-all shadow-2xl active:scale-95"
              >
                {t('approve')}
              </button>
              <button 
                onClick={(e) => handleAction(e as any, selectedTask.id)}
                className="px-8 py-5 bg-zinc-900 border border-zinc-800 text-rose-500 rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-rose-500/10 hover:border-rose-900/30 transition-all active:scale-95"
              >
                {t('reject')}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ActionCenter;
