
import React, { useState } from 'react';
import { Truck, MapPin, Navigation, ArrowRight, Zap, Globe, Satellite, Search, Loader2, ExternalLink, Map as MapIcon, X } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { chatService } from '../../services/chatService';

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
      </svg>
      <div className="absolute inset-0 pointer-events-none border border-white/5 m-4 rounded-xl flex flex-col justify-between p-6">
        <div className="bg-zinc-950/80 backdrop-blur-xl border border-zinc-800 p-4 rounded-lg flex items-center gap-4 shadow-2xl pointer-events-auto w-fit">
          <Satellite size={18} className="text-zinc-500" />
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-100">{t('satelliteFeed')}</span>
            <span className="text-[8px] font-bold text-zinc-600 tracking-widest uppercase">System: {t('operational')}</span>
          </div>
        </div>
      </div>
      {shipments.map((s, i) => (
        <div key={i} className="absolute group cursor-pointer z-20" style={{ left: `${s.lng}%`, top: `${s.lat}%` }}>
          <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.4)]" />
        </div>
      ))}
    </div>
  );
};

const Logistics: React.FC = () => {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [mapsResult, setMapsResult] = useState<{ text?: string, groundingChunks?: any[] } | null>(null);

  const handleMapsSearch = async () => {
    if (!query.trim() || loading) return;
    setLoading(true);
    try {
      const location = undefined; 
      const result = await chatService.queryLogisticsLocation(query, location);
      setMapsResult(result);
    } catch (e) {
      console.error("Maps search failed:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in bg-[#121214] flex flex-col min-h-full">
      <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-900 bg-[#121214] shrink-0">
        <div className="flex-1 flex items-center gap-6">
          <h1 className="text-xl font-bold text-zinc-100 tracking-tight">{t('logistics')}</h1>
          <div className="relative group max-w-sm w-full">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleMapsSearch()}
              placeholder="Search nodes..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-md py-2 pl-9 pr-4 text-[10px] text-zinc-300 focus:outline-none focus:border-zinc-600 transition-all"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" size={12} />
          </div>
        </div>
        <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-md text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-all flex items-center gap-2">
          {t('optimizeRoutes')} <Zap size={12} className="text-amber-500" />
        </button>
      </header>

      <div className="px-8 lg:px-12 py-8 space-y-8">
        {mapsResult && (
          <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-8 animate-fade-in-up shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
               <button onClick={() => setMapsResult(null)} className="p-2 hover:bg-zinc-800 rounded-md text-zinc-400"><X size={16}/></button>
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-nexus-accent/10 border border-nexus-accent/20 rounded-md text-nexus-accent">
                <MapIcon size={20} />
              </div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">Location Intelligence Hub</h3>
            </div>
            
            <p className="text-zinc-200 text-sm leading-relaxed mb-8 max-w-4xl">{mapsResult.text}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {mapsResult.groundingChunks?.map((chunk, idx) => chunk.maps && (
                <a 
                  key={idx} 
                  href={chunk.maps.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-zinc-950 border border-zinc-800 p-5 rounded-lg flex flex-col justify-between hover:border-nexus-accent/40 hover:bg-zinc-900 transition-all group/card"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600 group-hover/card:text-nexus-accent">Google Maps</span>
                    <ExternalLink size={12} className="text-zinc-700 group-hover/card:text-white" />
                  </div>
                  <h4 className="text-zinc-100 font-bold text-sm tracking-tight truncate">{chunk.maps.title || 'Nexus Point'}</h4>
                  <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Open in Navigator</p>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="h-[450px] bg-zinc-900 border border-zinc-800 rounded-xl relative overflow-hidden shadow-2xl">
           <LogisticsMap />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
           {shipments.map((ship, i) => (
             <div key={i} className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-xl hover:bg-zinc-900/80 transition-all group shadow-xl duration-500">
                <div className="flex justify-between items-start mb-8">
                   <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-zinc-950 rounded-lg flex items-center justify-center border border-zinc-800">
                         <Truck className="text-zinc-500 group-hover:text-white transition-colors" size={28} />
                      </div>
                      <div>
                         <p className="text-[11px] font-black text-zinc-600 tracking-[0.3em] uppercase">{t('fleetId')}: {ship.id}</p>
                         <h4 className="text-zinc-100 font-bold text-xl tracking-tight mt-0.5">{ship.cargo}</h4>
                      </div>
                   </div>
                   <span className={`px-4 py-1.5 rounded-sm text-[10px] font-black uppercase tracking-widest border ${
                     ship.status === 'In Transit' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                     ship.status === 'Delayed' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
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
                   <button className="w-full flex justify-between items-center bg-zinc-950 border border-zinc-800 rounded-lg p-5 text-zinc-500 hover:text-white transition-all text-[11px] font-black uppercase tracking-[0.3em]">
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
