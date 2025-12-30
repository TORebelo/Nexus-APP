
import React from 'react';
import { 
  Mail, 
  AlertTriangle, 
  Package, 
  FileText, 
  Check, 
  X, 
  ArrowRight,
  ShieldAlert,
  Clock,
  MoreVertical
} from 'lucide-react';
import { ProcessState, ProcessType } from '../../types';

interface ActionCardProps {
  task: ProcessState;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

const ActionCard: React.FC<ActionCardProps> = ({ task, onApprove, onReject }) => {
  const getUIConfig = (type: ProcessType) => {
    switch (type) {
      case 'APPROVAL_DRAFT':
        return {
          icon: Mail,
          badge: 'Rascunho',
          variant: 'default',
          colorClass: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
          actions: ['Aprovar', 'Editar']
        };
      case 'RISK_ALERT':
        return {
          icon: ShieldAlert,
          badge: 'Crítico',
          variant: 'destructive',
          colorClass: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
          actions: ['Bloquear', 'Investigar']
        };
      case 'STOCK_ALERT':
        return {
          icon: Package,
          badge: 'Stock Baixo',
          variant: 'warning',
          colorClass: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
          actions: ['Repor', 'Verificar']
        };
      case 'DATA_VALIDATION':
        return {
          icon: FileText,
          badge: 'OCR',
          variant: 'outline',
          colorClass: 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20',
          actions: ['Validar', 'Corrigir']
        };
      default:
        return {
          icon: AlertTriangle,
          badge: 'Task',
          variant: 'default',
          colorClass: 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20',
          actions: ['Processar']
        };
    }
  };

  const config = getUIConfig(task.type);
  const Icon = config.icon;
  const timeStr = new Date(task.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="group relative bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/50 rounded-[2rem] p-6 hover:border-zinc-700/50 transition-all duration-500 shadow-xl overflow-hidden animate-fade-in-up">
      {/* Background decoration */}
      <div className={`absolute -right-10 -top-10 w-32 h-32 opacity-10 blur-3xl rounded-full ${config.colorClass.split(' ')[0]}`} />
      
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <div className={`p-3.5 rounded-2xl border ${config.colorClass} shadow-inner group-hover:scale-110 transition-transform duration-500`}>
            <Icon size={20} />
          </div>
          <div>
            <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${config.colorClass} mb-1.5 inline-block`}>
              {config.badge}
            </span>
            <h3 className="text-zinc-100 font-bold text-lg tracking-tight group-hover:text-white transition-colors">
              {task.title}
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest font-mono">
            {timeStr}
          </span>
          <button className="p-2 text-zinc-700 hover:text-zinc-400 transition-colors">
            <MoreVertical size={16} />
          </button>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        {task.type === 'APPROVAL_DRAFT' && (
          <div className="bg-zinc-950/50 rounded-2xl p-4 border border-zinc-800/50">
            <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-2">Subject Draft</p>
            <p className="text-sm text-zinc-400 font-medium italic">"{task.data?.suggested_subject || 'No subject suggested'}"</p>
          </div>
        )}

        {task.type === 'RISK_ALERT' && (
          <div className="bg-rose-500/5 rounded-2xl p-4 border border-rose-500/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldAlert className="text-rose-500" size={16} />
              <span className="text-sm text-rose-200 font-bold">Risk Score</span>
            </div>
            <span className="text-xl font-black text-rose-500 tracking-tighter">{task.data?.risk_score}%</span>
          </div>
        )}

        <div className="flex items-center gap-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
          <span className="flex items-center gap-1.5"><Clock size={12} className="text-zinc-700" /> Pending Approval</span>
          <span className="w-1 h-1 bg-zinc-800 rounded-full" />
          <span className="text-zinc-400">{task.context_pointer?.contact_name || 'System Entity'}</span>
        </div>
      </div>

      <div className="flex gap-3">
        <button 
          onClick={() => onApprove(task.id)}
          className="flex-1 bg-zinc-100 hover:bg-white text-zinc-950 py-3.5 rounded-xl text-[11px] font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-white/5 active:scale-95"
        >
          {config.actions[0]}
        </button>
        <button 
          onClick={() => onReject(task.id)}
          className="px-6 py-3.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-rose-400 hover:border-rose-900/30 rounded-xl transition-all active:scale-95"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default ActionCard;
