
import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, MessageSquare, Database, Search, Shield, ArrowUpRight, 
  CheckCircle2, X, Globe, Zap, Lock, RefreshCw, Send, Mail, Truck, Package, 
  Cloud, Share2, Filter as Funnel, Hash, CreditCard
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

interface Integration {
  id: string;
  name: string;
  desc: string;
  status: 'CONNECTED' | 'DISCONNECTED' | 'ERROR' | 'PENDING';
  category: 'COMMUNICATION' | 'CRM' | 'LOGISTICS' | 'INTELLIGENCE' | 'FINANCE';
  icon: any;
  color: string;
}

const Settings: React.FC = () => {
  const { t } = useLanguage();
  const [selectedApp, setSelectedApp] = useState<Integration | null>(null);
  const [filter, setFilter] = useState<'ALL' | 'COMMUNICATION' | 'CRM' | 'LOGISTICS' | 'INTELLIGENCE'>('ALL');

  const apps: Integration[] = [
    // COMMUNICATION
    { id: 'wa', name: 'WhatsApp Meta', desc: 'Canal oficial via API Cloud do Facebook Business.', status: 'CONNECTED', category: 'COMMUNICATION', icon: MessageSquare, color: 'text-emerald-500' },
    { id: 'gmail', name: 'Gmail Workspace', desc: 'Sincronização bidirecional de emails e threads.', status: 'CONNECTED', category: 'COMMUNICATION', icon: Mail, color: 'text-rose-500' },
    { id: 'slack', name: 'Slack Connect', desc: 'Notificações de equipa e alertas operacionais.', status: 'DISCONNECTED', category: 'COMMUNICATION', icon: Hash, color: 'text-purple-400' },
    { id: 'tg', name: 'Telegram Bot', desc: 'Comunicações rápidas e bots de notificação.', status: 'DISCONNECTED', category: 'COMMUNICATION', icon: Send, color: 'text-sky-400' },
    
    // CRM
    { id: 'salesforce', name: 'Salesforce', desc: 'Sincronização Enterprise de leads e oportunidades.', status: 'CONNECTED', category: 'CRM', icon: Cloud, color: 'text-sky-500' },
    { id: 'hubspot', name: 'HubSpot', desc: 'Automação de marketing e gestão de pipeline.', status: 'PENDING', category: 'CRM', icon: Share2, color: 'text-orange-500' },
    { id: 'pipedrive', name: 'Pipedrive', desc: 'CRM focado em vendas para equipas ágeis.', status: 'DISCONNECTED', category: 'CRM', icon: Funnel, color: 'text-green-500' },
    { id: 'apollo', name: 'Apollo.io', desc: 'Enriquecimento de contactos B2B e emails verificados.', status: 'DISCONNECTED', category: 'CRM', icon: Search, color: 'text-white' },

    // LOGISTICS
    { id: 'ctt', name: 'CTT Expresso', desc: 'Geração de guias e tracking nacional (Portugal).', status: 'CONNECTED', category: 'LOGISTICS', icon: Truck, color: 'text-rose-600' },
    { id: 'maps', name: 'Google Maps', desc: 'Geocodificação e pesquisa local de negócios.', status: 'CONNECTED', category: 'LOGISTICS', icon: Globe, color: 'text-emerald-400' },
    { id: 'aftership', name: 'AfterShip', desc: 'Tracking multi-transportadora global.', status: 'DISCONNECTED', category: 'LOGISTICS', icon: Package, color: 'text-orange-400' },

    // INTELLIGENCE
    { id: 'openai', name: 'OpenAI Enterprise', desc: 'Motor GPT-4o para análise complexa.', status: 'CONNECTED', category: 'INTELLIGENCE', icon: Zap, color: 'text-emerald-400' },
    { id: 'anthropic', name: 'Anthropic Claude', desc: 'IA constitucional para documentos longos.', status: 'ERROR', category: 'INTELLIGENCE', icon: Shield, color: 'text-amber-200' }
  ];

  const filteredApps = filter === 'ALL' ? apps : apps.filter(a => a.category === filter);

  const getCategoryLabel = (cat: string) => {
    switch(cat) {
      case 'COMMUNICATION': return 'Comunicação';
      case 'LOGISTICS': return 'Logística';
      case 'INTELLIGENCE': return 'Inteligência';
      default: return cat;
    }
  };

  return (
    <div className="animate-fade-in flex flex-col min-h-full bg-[#121214]">
      <header className="flex items-center justify-between px-8 py-5 border-b border-zinc-900 bg-[#121214] shrink-0">
        <h1 className="text-xl font-bold text-white tracking-tight">{t('connections')}</h1>
        <div className="flex flex-col items-end">
           <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Credits</span>
           <span className="text-sm font-mono font-bold text-white">4,250</span>
        </div>
      </header>

      <div className="p-8 max-w-7xl mx-auto w-full">
        
        {/* Filters in Field of View */}
        <div className="flex flex-wrap gap-1 mb-8 p-1">
           {['ALL', 'COMMUNICATION', 'CRM', 'LOGISTICS', 'INTELLIGENCE'].map(cat => (
             <button 
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${filter === cat ? 'bg-white text-black shadow-lg' : 'bg-zinc-900 text-zinc-500 hover:text-white border border-zinc-800'}`}
             >
               {cat === 'ALL' ? 'Todos' : getCategoryLabel(cat)}
             </button>
           ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApps.map((app) => (
            <div key={app.id} className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-8 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all flex flex-col justify-between group shadow-xl duration-300">
               <div>
                  <div className="flex justify-between items-start mb-8">
                     <div className={`w-14 h-14 bg-zinc-950 border border-zinc-800 rounded-lg flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform ${app.color}`}>
                        <app.icon size={24} strokeWidth={2.5} />
                     </div>
                     <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-zinc-950/50 border border-zinc-900">
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          app.status === 'CONNECTED' ? 'bg-emerald-500' : 
                          app.status === 'ERROR' ? 'bg-rose-500' : 
                          app.status === 'PENDING' ? 'bg-amber-500' : 'bg-zinc-700'
                        }`} />
                        <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">{app.status}</span>
                     </div>
                  </div>
                  <div className="mb-2">
                     <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mb-1 block">{getCategoryLabel(app.category)}</span>
                     <h3 className="text-xl font-bold text-white tracking-tight">{app.name}</h3>
                  </div>
                  <p className="text-zinc-500 text-xs leading-relaxed mb-10 font-medium">{app.desc}</p>
               </div>
               
               <button 
                onClick={() => setSelectedApp(app)}
                className={`w-full py-4 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${
                   app.status === 'CONNECTED' 
                   ? 'bg-zinc-950 border border-zinc-800 text-zinc-400 group-hover:text-white group-hover:border-zinc-600' 
                   : 'bg-white text-black hover:bg-zinc-200 border border-white'
                }`}
               >
                  {app.status === 'CONNECTED' ? 'Gerir' : 'Conectar'} <ArrowUpRight size={14} strokeWidth={3} />
               </button>
            </div>
          ))}
        </div>
      </div>

      {/* CONFIG MODAL */}
      {selectedApp && (
        <div className="fixed inset-0 z-[100] overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-6">
            <div className="fixed inset-0 bg-black/90 backdrop-blur-xl transition-opacity" onClick={() => setSelectedApp(null)} />
            
            <div className="relative w-full max-w-xl bg-zinc-950 border border-zinc-800 rounded-xl p-12 shadow-3xl animate-fade-in-up text-left my-8">
               <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-5">
                     <div className={`w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center ${selectedApp.color}`}>
                        <selectedApp.icon size={32} strokeWidth={2} />
                     </div>
                     <div>
                        <h2 className="text-3xl font-bold text-white tracking-tight">{selectedApp.name}</h2>
                        <p className="text-zinc-500 text-sm font-medium">{selectedApp.category} NODE</p>
                     </div>
                  </div>
                  <button onClick={() => setSelectedApp(null)} className="p-3 bg-zinc-900 rounded-lg text-zinc-600 hover:text-white transition-all border border-transparent hover:border-zinc-700"><X size={20}/></button>
               </div>

               <div className="space-y-8">
                  <div className="bg-zinc-900/30 border border-zinc-800 p-6 rounded-lg flex gap-4">
                     <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-md text-zinc-400 shrink-0 h-fit">
                        <Lock size={18} />
                     </div>
                     <div>
                        <h4 className="text-zinc-200 font-bold text-sm mb-1">Encriptação de Ponte Segura</h4>
                        <p className="text-zinc-500 text-xs leading-relaxed">
                           As credenciais são encriptadas (AES-256) antes de serem armazenadas no Vault do Nexus. O tráfego de dados é tunelado via API segura.
                        </p>
                     </div>
                  </div>

                  <div className="space-y-4">
                     <div className="flex justify-between ml-1">
                        <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">
                           {selectedApp.category === 'COMMUNICATION' ? 'API Token / Auth Key' : 'Client Secret Key'}
                        </label>
                        <span className="text-[9px] font-bold text-emerald-500">Secure Field</span>
                     </div>
                     <input 
                      type="password" 
                      placeholder="sk_live_••••••••••••••••••••••••" 
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-md px-6 py-5 text-sm text-white focus:outline-none focus:border-zinc-600 transition-all shadow-inner font-mono tracking-wide" 
                     />
                  </div>
                  
                  {selectedApp.category === 'LOGISTICS' && (
                     <div className="space-y-4">
                        <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-1">Account ID / Contract Number</label>
                        <input 
                         type="text" 
                         placeholder="Ex: 123456789" 
                         className="w-full bg-zinc-900 border border-zinc-800 rounded-md px-6 py-5 text-sm text-white focus:outline-none focus:border-zinc-600 transition-all shadow-inner" 
                        />
                     </div>
                  )}

                  <div className="pt-4">
                     <button className="w-full bg-white text-black py-6 rounded-lg text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3 hover:bg-zinc-200">
                        {selectedApp.status === 'CONNECTED' ? 'Atualizar Credenciais' : 'Autorizar Conexão'} <ArrowUpRight size={16} strokeWidth={3} />
                     </button>
                     {selectedApp.status === 'CONNECTED' && (
                        <button className="w-full mt-3 py-4 text-rose-500 text-[10px] font-black uppercase tracking-widest hover:bg-rose-500/10 rounded-lg transition-all">
                           Revogar Acesso
                        </button>
                     )}
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
