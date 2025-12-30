
import React from 'react';
import { Rocket, ShieldCheck, Zap, MessageSquare, ArrowRight, PlayCircle, ChevronRight, Globe, Users, Briefcase, TrendingUp, Cpu } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const Home: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="p-10 lg:p-24 max-w-7xl mx-auto animate-fade-in pb-32 font-sans bg-[#121214]">
      <header className="mb-24 max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
           <span className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded-full text-[9px] font-black uppercase tracking-widest text-zinc-400">Enterprise Protocol v4.0</span>
           <div className="flex items-center gap-2 text-zinc-500">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
              <span className="text-[9px] font-bold uppercase tracking-widest">Encrypted Session</span>
           </div>
        </div>
        <h1 className="text-6xl lg:text-8xl font-black text-white tracking-tighter mb-8 leading-[0.9] overflow-hidden">
          Strategic <span className="text-zinc-600 italic">Data Management.</span>
        </h1>
        <p className="text-zinc-400 text-2xl leading-relaxed font-medium max-w-2xl">
          O seu terminal unificado de inteligência algorítmica. Gerencie operações financeiras, extraia insights B2B e escale o seu ecossistema comercial com precisão de consultoria.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
        {[
          { title: "Unified Inbox", desc: "WhatsApp, Telegram e Email sincronizados para máxima velocidade de resposta comercial.", icon: MessageSquare, label: "View Conversations" },
          { title: "Algorithmic Ops", desc: "Processos de validação e aprovações estratégicas aguardando input humano.", icon: Zap, label: "Process Node" },
          { title: "Corporate Vault", desc: "Base de conhecimento treinada em modelos de consultoria e documentação proprietária.", icon: ShieldCheck, label: "Access Intel" }
        ].map((card, i) => (
          <div key={i} className="bg-zinc-900 border border-zinc-800 p-12 rounded-xl hover:border-zinc-600 transition-all group shadow-xl flex flex-col justify-between h-[400px]">
            <div className="w-16 h-16 bg-zinc-800 border border-zinc-700 rounded-lg flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <card.icon size={24} className="text-zinc-400 group-hover:text-white transition-colors" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{card.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8">{card.desc}</p>
            </div>
            <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-zinc-500 group-hover:text-white transition-all group-hover:gap-5">
              {card.label} <ArrowRight size={16} strokeWidth={3} />
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
         <section className="bg-zinc-900 border border-zinc-800 p-16 rounded-xl shadow-lg space-y-12">
            <div className="flex items-center gap-4 mb-4">
               <Cpu className="text-zinc-600" size={20} />
               <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Model Training & Learning</h2>
            </div>
            <div className="space-y-16">
               <div className="flex gap-10 group cursor-pointer">
                  <div className="w-24 h-16 bg-zinc-800 rounded-lg flex items-center justify-center border border-zinc-700 group-hover:border-zinc-500 transition-colors">
                     <TrendingUp size={24} className="text-zinc-500 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xl mb-1 tracking-tight">Market Expansion Protocols</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">Configuração de rotinas de análise para novos clusters de distribuição na zona DACH.</p>
                  </div>
               </div>
               <div className="flex gap-10 group cursor-pointer">
                  <div className="w-24 h-16 bg-zinc-800 rounded-lg flex items-center justify-center border border-zinc-700 group-hover:border-zinc-500 transition-colors">
                     <ShieldCheck size={24} className="text-zinc-500 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xl mb-1 tracking-tight">Compliance & Governance</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">Gestão de acessos granulares e auditoria de logs para segurança empresarial.</p>
                  </div>
               </div>
            </div>
         </section>

         <section className="bg-white p-16 rounded-xl flex flex-col justify-between group shadow-[0_50px_100px_rgba(255,255,255,0.05)]">
            <div>
               <div className="flex items-center gap-4 mb-10">
                  <Briefcase className="text-zinc-300" size={20} strokeWidth={3} />
                  <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">Executive Launch</h2>
               </div>
               <h3 className="text-5xl font-black text-black tracking-tighter leading-[0.95] mb-6">Ready to scale your capital flow?</h3>
               <p className="text-zinc-500 text-xl font-medium leading-relaxed max-w-sm">
                 O Nexus Link-One elimina a fricção operacional, permitindo que as decisões sejam tomadas com base em dados, não em palpites.
               </p>
            </div>
            <button className="w-full bg-zinc-950 text-white py-8 rounded-lg text-[13px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-6 mt-16 group-hover:scale-[1.02] transition-all shadow-2xl">
               Activate Nexus Bridge <ChevronRight size={20} strokeWidth={3} />
            </button>
         </section>
      </div>
    </div>
  );
};

export default Home;
