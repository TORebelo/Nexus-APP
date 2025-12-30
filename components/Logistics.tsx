import React from 'react';
import { Truck, MapPin, Package, Navigation, ArrowRight, Activity, Zap, Globe, Satellite } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const shipments = [
  { id: 'LX-492', destination: 'Porto, PT', status: 'In Transit', eta: '2h 15m', cargo: 'High-Value Electronics', lat: 38, lng: 32 },
  { id: 'LX-331', destination: 'Madrid, ES', status: 'Delayed', eta: 'Tomorrow (EST)', cargo: 'Modular Furniture', lat: 55, lng: 52 },
  { id: 'LX-889', destination: 'Lisboa, PT', status: 'Delivered', eta: 'COMPLETED', cargo: 'Secure Documents', lat: 25, lng: 18 },
  { id: 'LX-112', destination: 'Braga, PT', status: 'In Transit', eta: '42m', cargo: 'Perishable Bio-goods', lat: 42, lng: 72 },
];

const LogisticsMap = () => {
  const { t } = useLanguage();
  return (
    <div className="w-full h-full relative overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.03)_1px,_transparent_1px)] bg-[length:30px_30px]" />
      
      <svg viewBox="0 0 800 400" className="w-full h-full opacity-30 relative z-10">
        <path d="M100,150 Q200,80 350,120 T600,100 T750,220 T500,350 T200,300 Z" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="4 8" className="opacity-20" />
        <path d="M150,180 Q250,120 400,160 T650,140" fill="none" stroke="white" strokeWidth="1" strokeDasharray="2 4" className="opacity-10" />
        <path d="M150,100 L350,150 L600,200" fill="none" stroke="white" strokeWidth="0.5" className="opacity-10" />
        <path d="M100,300 L400,350 L700,300" fill="none" stroke="white" strokeWidth="0.5" className="opacity-10" />
      </svg>
      
      <div className="absolute inset-0 pointer-events-none border border-white/5 m-4 rounded-[2rem] flex flex-col justify-between p-6">
        <div className="flex justify-between items-start">
          <div className="bg-zinc-950/80 backdrop-blur-xl border border-zinc-800 p-4 rounded-2xl flex items-center gap-4 shadow-2xl pointer-events-auto">
            <Satellite size={18} className="text-zinc-500 animate-pulse" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-100">{t('satelliteFeed')}</span>
              <span className="text-[8px] font-bold text-zinc-600 tracking-widest uppercase">System: {t('operational')}</span>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end items-end gap-3">
          <div className="bg-zinc-900/60 backdrop-blur-md border border-zinc-800 px-4 py-2 rounded-xl flex items-center gap-3 shadow-xl pointer-events-auto group">
            <Globe size={14} className="text-zinc-500 group-hover:text-white transition-colors" />
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400">{t('regionalNode')}: EU_WEST_1</span>
          </div>
        </div>
      </div>
      
      {shipments.map((s, i) => (
        <div key={i} className="absolute group cursor-pointer z-20" style={{ left: `${s.lng}%`, top: `${s.lat}%` }}>
          <div className="relative">
            <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.4)] animate-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border border-white/10 rounded-full animate-ping opacity-20" />
            
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100 pointer-events-none translate-y-2 group-hover:translate-y-0">
              <div className="bg-zinc-900/90 backdrop-blur-xl border border-zinc-800 p-3 rounded-2xl shadow-2xl whitespace-nowrap min-w-[140px]">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-[10px] font-black text-white uppercase tracking-widest">{s.id}</p>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]" />
                </div>
                <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-tighter">{s.destination}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const Logistics: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="h-full flex flex-col animate-fade-in overflow-hidden bg-zinc-950">
      <header className="p-8 lg:p-12 pb-6 shrink-0 flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-3xl lg:text-4xl font-bold text-zinc-100 tracking-tight">{t('logistics')}</h1>
          <p className="text-zinc-500 text-sm font-medium">{t('logisticsSubheader')}</p>
        </div>
        <button className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs font-black uppercase tracking-widest text-zinc-400 hover:text-white hover:border-zinc-600 transition-all flex items-center gap-2 shadow-xl active:scale-95">
           {t('optimizeRoutes')} <Zap size={14} className="text-amber-500" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-8 lg:px-12 pb-12 space-y-8 scrollbar-hide">
        <div className="h-[450px] bg-zinc-900 border border-zinc-800 rounded-[3rem] relative overflow-hidden group shadow-2xl transition-all hover:border-zinc-700">
           <LogisticsMap />
           <div className="absolute top-8 left-8 bg-zinc-950/80 backdrop-blur-md border border-zinc-800 px-5 py-3 rounded-2xl flex items-center gap-4 shadow-2xl group-hover:scale-105 transition-transform">
             <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
             <div className="flex flex-col">
                <span className="text-[11px] font-black uppercase tracking-[0.4em] text-zinc-100">8 {t('activeUnits')}</span>
                <span className="text-[8px] font-bold text-zinc-600 tracking-widest uppercase">{t('coverage')}: 100%</span>
             </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10">
           {shipments.map((ship, i) => (
             <div key={i} className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[2.5rem] hover:bg-zinc-900/80 transition-all group shadow-xl hover:border-zinc-700 hover:shadow-2xl hover:-translate-y-1 duration-500">
                <div className="flex justify-between items-start mb-8">
                   <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-zinc-950 rounded-[1.5rem] flex items-center justify-center border border-zinc-800 group-hover:border-zinc-600 transition-all shadow-inner group-hover:scale-110">
                         <Truck className="text-zinc-500 group-hover:text-white transition-colors" size={28} />
                      </div>
                      <div>
                         <p className="text-[11px] font-black text-zinc-600 tracking-[0.3em] uppercase">Fleet ID: {ship.id}</p>
                         <h4 className="text-zinc-100 font-bold text-xl tracking-tight mt-0.5">{ship.cargo}</h4>
                      </div>
                   </div>
                   <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${
                     ship.status === 'In Transit' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]' :
                     ship.status === 'Delayed' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]' :
                     'bg-zinc-800 text-zinc-500 border-zinc-700'
                   }`}>
                     {ship.status}
                   </span>
                </div>

                <div className="space-y-6">
                   <div className="flex items-center gap-6">
                      <div className="flex flex-col items-center gap-1.5">
                         <MapPin size={14} className="text-zinc-700" />
                         <div className="w-px h-10 bg-gradient-to-b from-zinc-800 to-transparent" />
                         <Navigation size={14} className="text-zinc-300 animate-pulse" />
                      </div>
                      <div className="flex-1 space-y-4">
                         <div className="flex justify-between items-end">
                            <div>
                               <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest mb-1.5">{t('destinationNode')}</p>
                               <p className="text-base font-bold text-zinc-200 tracking-tight">{ship.destination}</p>
                            </div>
                            <div className="text-right">
                               <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest mb-1.5">{t('etaIndex')}</p>
                               <p className="text-xs font-mono font-bold text-zinc-400 tracking-wider">{ship.eta}</p>
                            </div>
                         </div>
                      </div>
                   </div>
                   
                   <button className="w-full flex justify-between items-center bg-zinc-950 border border-zinc-800 rounded-2xl p-5 text-zinc-500 hover:text-white hover:border-zinc-600 transition-all text-[11px] font-black uppercase tracking-[0.3em] shadow-inner active:scale-[0.98]">
                     {t('telemetryFeed')} <ArrowRight size={16} strokeWidth={3} />
                   </button>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Logistics;