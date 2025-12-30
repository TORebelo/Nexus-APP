
import React, { useState } from 'react';
import { 
  Rocket, Users, MessageSquare, Send, Calendar, CheckCircle2, 
  ArrowRight, Info, AlertTriangle, MessageCircle, ChevronRight,
  ShieldCheck, Smartphone, Mail, Loader2
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const TEMPLATES = [
  { id: 'promo_novos_imoveis', name: 'Oferta Especial', preview: 'Olá {{1}}, temos novidades em {{2}} para si...', category: 'Marketing', cost: 0.05, platform: 'WhatsApp' },
  { id: 'update_termos', name: 'Update Legal', preview: 'Caro {{1}}, atualizamos os nossos termos de serviço...', category: 'Utility', cost: 0.03, platform: 'WhatsApp' },
  { id: 'welcome_nexus', name: 'Boas-vindas', preview: 'Bem-vindo ao ecossistema Nexus, {{1}}.', category: 'Authentication', cost: 0.02, platform: 'WhatsApp' },
];

const AUDIENCES = [
  { id: 'all', name: 'Todos os Contactos', count: 1242, tags: ['Global'] },
  { id: 'investors', name: 'Tag: Investidores', count: 84, tags: ['High-Value'] },
  { id: 'leads_frias', name: 'Leads Frias (>30 dias)', count: 450, tags: ['Re-engagement'] },
];

const Broadcasts: React.FC = () => {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [selectedAudience, setSelectedAudience] = useState<any>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [scheduling, setScheduling] = useState<'NOW' | 'LATER'>('NOW');
  const [isLaunching, setIsLaunching] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const estimatedCost = selectedAudience && selectedTemplate 
    ? (selectedAudience.count * selectedTemplate.cost).toFixed(2) 
    : "0.00";

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleLaunch = () => {
    setIsLaunching(true);
    // Simulate API call
    setTimeout(() => {
      setIsLaunching(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
      // Reset flow after success if needed, or redirect
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col bg-[#121214] animate-fade-in font-sans overflow-hidden relative">
      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[100] bg-zinc-800 border border-zinc-700 px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-fade-in-up">
           <CheckCircle2 size={18} className="text-emerald-500" />
           <span className="text-sm font-bold text-emerald-500">Campanha lançada com sucesso.</span>
        </div>
      )}

      <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-900 bg-[#121214] shrink-0">
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-3">
          Campaign Forge
        </h1>
        
        {/* Progress Navigation */}
        <div className="flex items-center gap-4 bg-zinc-900/50 p-1.5 rounded-lg border border-zinc-800">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-sm flex items-center justify-center text-[9px] font-black transition-all ${
                step >= s ? 'bg-white text-black' : 'bg-zinc-950 text-zinc-700 border border-zinc-900'
              }`}>
                {step > s ? <CheckCircle2 size={12} /> : s}
              </div>
              {s < 3 && <div className={`w-4 h-px ${step > s ? 'bg-zinc-700' : 'bg-zinc-900'}`} />}
            </div>
          ))}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-10 lg:px-16 pb-32 custom-scrollbar pt-8">
        <div className="max-w-6xl mx-auto">
          
          {step === 1 && (
            <div className="space-y-12 animate-fade-in">
              <div>
                <h2 className="text-3xl font-bold text-white tracking-tight mb-2">Step 1: Audience</h2>
                <p className="text-zinc-500 text-lg font-medium">Selecione o segmento alvo da transmissão.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {AUDIENCES.map((aud) => (
                  <button 
                    key={aud.id}
                    onClick={() => setSelectedAudience(aud)}
                    className={`text-left p-8 rounded-xl border transition-all relative group ${
                      selectedAudience?.id === aud.id 
                        ? 'bg-white border-white' 
                        : 'bg-zinc-950 border-zinc-900 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-12">
                       <div className={`p-4 rounded-lg ${selectedAudience?.id === aud.id ? 'bg-zinc-100 text-black' : 'bg-zinc-900 text-zinc-500'}`}>
                          <Users size={24} />
                       </div>
                       <span className={`text-[10px] font-black tracking-widest px-3 py-1.5 rounded-sm ${
                         selectedAudience?.id === aud.id ? 'bg-zinc-900 text-white' : 'bg-zinc-900 text-zinc-500'
                       }`}>
                         {aud.count} Contacts
                       </span>
                    </div>
                    <h3 className={`text-xl font-bold tracking-tight mb-2 ${selectedAudience?.id === aud.id ? 'text-black' : 'text-white'}`}>{aud.name}</h3>
                    <div className="flex gap-2">
                       {aud.tags.map(t => <span key={t} className={`text-[9px] font-black uppercase tracking-widest ${selectedAudience?.id === aud.id ? 'text-zinc-500' : 'text-zinc-700'}`}>#{t}</span>)}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-end pt-12">
                <button 
                  disabled={!selectedAudience}
                  onClick={nextStep}
                  className="px-12 py-5 bg-white text-black rounded-lg text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-4 shadow-2xl disabled:opacity-20 transition-all active:scale-95"
                >
                  Continuar <ArrowRight size={18} strokeWidth={3} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-12 animate-fade-in">
              <div>
                <h2 className="text-3xl font-bold text-white tracking-tight mb-2">Step 2: Message Template</h2>
                <p className="text-zinc-500 text-lg font-medium">As campanhas Business Initiated requerem templates pré-aprovados.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {TEMPLATES.map((tpl) => (
                  <button 
                    key={tpl.id}
                    onClick={() => setSelectedTemplate(tpl)}
                    className={`text-left p-8 rounded-xl border transition-all relative flex flex-col justify-between h-[420px] ${
                      selectedTemplate?.id === tpl.id 
                        ? 'bg-zinc-900 border-white shadow-2xl scale-[1.02]' 
                        : 'bg-zinc-950 border-zinc-900 hover:border-zinc-700'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-10">
                        <div className={`p-3 rounded-lg border ${selectedTemplate?.id === tpl.id ? 'bg-white text-black border-white' : 'bg-zinc-950 text-zinc-500 border-zinc-800'}`}>
                          <MessageCircle size={20} />
                        </div>
                        <span className="text-[8px] font-black uppercase tracking-widest text-zinc-700 font-mono">META_ID: {tpl.id}</span>
                      </div>
                      <h4 className="text-xl font-bold text-white mb-6 tracking-tight">{tpl.name}</h4>
                      <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-md text-xs text-zinc-400 font-mono italic leading-relaxed">
                        {tpl.preview}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-6 border-t border-zinc-900">
                      <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">{tpl.category}</span>
                      <span className="text-sm font-bold text-white">€{tpl.cost} / msg</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-between pt-12">
                <button onClick={prevStep} className="px-10 py-5 bg-zinc-900 text-zinc-500 rounded-lg text-[11px] font-black uppercase tracking-[0.2em] hover:text-white transition-all">Voltar</button>
                <button 
                  disabled={!selectedTemplate}
                  onClick={nextStep}
                  className="px-12 py-5 bg-white text-black rounded-lg text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-4 shadow-2xl disabled:opacity-20 transition-all active:scale-95"
                >
                  Revisar Custos <ArrowRight size={18} strokeWidth={3} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-12 animate-fade-in">
              <div>
                <h2 className="text-3xl font-bold text-white tracking-tight mb-2">Step 3: Launch Protocol</h2>
                <p className="text-zinc-500 text-lg font-medium">Confirme os detalhes e execute o disparo massivo.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                 <div className="space-y-6">
                    <div className="bg-zinc-950 border border-zinc-900 p-10 rounded-xl space-y-8 shadow-inner">
                       <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.4em]">Configuration Summary</h3>
                       <div className="space-y-6">
                          <div className="flex justify-between items-center py-4 border-b border-zinc-900">
                             <span className="text-zinc-500 text-sm font-bold">Target Audience</span>
                             <span className="text-white font-bold">{selectedAudience?.name}</span>
                          </div>
                          <div className="flex justify-between items-center py-4 border-b border-zinc-900">
                             <span className="text-zinc-500 text-sm font-bold">Meta Template</span>
                             <span className="text-white font-bold">{selectedTemplate?.name}</span>
                          </div>
                          <div className="flex justify-between items-center py-4">
                             <span className="text-zinc-500 text-sm font-bold">Total Reach</span>
                             <span className="text-white font-bold">{selectedAudience?.count} Entities</span>
                          </div>
                       </div>
                    </div>

                    <div className="p-10 bg-rose-500/5 border border-rose-500/10 rounded-xl space-y-6">
                       <div className="flex items-center gap-4 text-rose-500">
                          <AlertTriangle size={24} />
                          <h4 className="text-lg font-black uppercase tracking-tighter">Budget Protection</h4>
                       </div>
                       <p className="text-sm text-zinc-500 leading-relaxed font-medium">
                         Esta transmissão enviará <strong className="text-white">{selectedAudience?.count} mensagens</strong> via API. O custo estimado será debitado do seu saldo operacional.
                       </p>
                       <div className="text-6xl font-black text-white tracking-tighter">
                          €{estimatedCost}
                       </div>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div className="bg-zinc-950 border border-zinc-900 p-10 rounded-xl space-y-8 shadow-inner">
                       <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.4em]">Trigger Schedule</h3>
                       <div className="grid grid-cols-1 gap-4">
                          <button 
                            onClick={() => setScheduling('NOW')}
                            className={`p-6 rounded-lg border flex items-center gap-4 transition-all ${
                              scheduling === 'NOW' ? 'bg-white border-white text-black shadow-2xl' : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                            }`}
                          >
                             <Send size={18} strokeWidth={scheduling === 'NOW' ? 3 : 2} />
                             <span className="text-sm font-black uppercase tracking-widest">Execute Immediately</span>
                          </button>
                          <button 
                            onClick={() => setScheduling('LATER')}
                            className={`p-6 rounded-lg border flex items-center gap-4 transition-all ${
                              scheduling === 'LATER' ? 'bg-white border-white text-black shadow-2xl' : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                            }`}
                          >
                             <Calendar size={18} strokeWidth={scheduling === 'LATER' ? 3 : 2} />
                             <span className="text-sm font-black uppercase tracking-widest">Strategic Scheduling</span>
                          </button>
                       </div>
                    </div>

                    <div className="p-8 bg-zinc-900/30 border border-zinc-800 rounded-xl flex items-center gap-6">
                       <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-600">
                          <ShieldCheck size={24} />
                       </div>
                       <p className="text-xs text-zinc-500 leading-relaxed italic">
                         O Nexus garante conformidade com as diretivas anti-spam da Meta. Mensagens agendadas são disparadas em janelas de alta taxa de abertura.
                       </p>
                    </div>
                 </div>
              </div>

              <div className="flex justify-between pt-12 pb-20">
                <button onClick={prevStep} className="px-10 py-5 bg-zinc-900 text-zinc-500 rounded-lg text-[11px] font-black uppercase tracking-[0.2em] hover:text-white transition-all">Voltar</button>
                <button 
                  onClick={handleLaunch}
                  disabled={isLaunching}
                  className="px-16 py-6 bg-white text-black rounded-lg text-[13px] font-black uppercase tracking-[0.3em] flex items-center gap-6 shadow-2xl transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                >
                  {isLaunching ? <Loader2 size={20} className="animate-spin"/> : <Rocket size={20} strokeWidth={3} />}
                  Authorize Launch
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Broadcasts;
