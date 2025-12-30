
import React, { useState } from 'react';
import { 
  Search, Plus, Filter, FileText, Globe, Type as TextIcon, 
  ChevronRight, ExternalLink, Bot, MessageSquare, 
  Layers, Settings, Eye, Info, Send, X, Trash2, ShieldCheck, ToggleRight
} from 'lucide-react';
import { VaultItem } from '../../types';
import { useLanguage } from '../../hooks/useLanguage';

const mockVaultItems: VaultItem[] = [
  {
    id: 'V-1',
    name: 'Sales_Report_Q3.pdf',
    type: 'PDF',
    entity: 'Silva Logistics',
    date: '24 Oct 2023',
    status: 'Active',
    chunks: [
      "Total quarterly sales: €452,000.00 (+15% YoY)",
      "Average operating margin maintained at 22% during the period.",
      "Expressive growth in the logistics sector of Northern Portugal.",
      "Fuel expenses increased by 8% due to energy inflation."
    ],
    chatHistory: [
      { id: '1', role: 'assistant', content: "Hello! I'm Nexus. What would you like to know about this report?", timestamp: new Date() }
    ],
    metadata: JSON.stringify({ author: "Finance", version: "1.2", classification: "Confidential" }, null, 2)
  },
  {
    id: 'V-2',
    name: 'https://docs.nexus.ai/logistics',
    type: 'Web',
    entity: 'Nexus Internal',
    date: '22 Oct 2023',
    status: 'Active',
    chunks: [
      "Communication protocol for delivery drones version 4.0.",
      "Maximum allowed latency: 50ms for critical operations.",
      "Redundant backup systems must be active 24/7."
    ],
    chatHistory: [],
    metadata: JSON.stringify({ source: "Scraper-V2", last_crawl: "2023-10-22" }, null, 2)
  },
  {
    id: 'V-3',
    name: 'Strategic_Meeting_Notes.txt',
    type: 'Text',
    entity: 'Board of Directors',
    date: '18 Oct 2023',
    status: 'Archived',
    chunks: ["Expansion to the Spanish market postponed to Q2 2024."],
    chatHistory: [],
    metadata: "{}"
  }
];

const DataVault: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<VaultItem | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<'preview' | 'xray' | 'sim' | 'meta'>('preview');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const { t } = useLanguage();

  const renderTabContent = () => {
    if (!selectedItem) return null;
    
    switch (activeSubTab) {
      case 'preview':
        return (
          <div className="flex flex-col items-center justify-center p-12 text-center space-y-4">
            <div className="w-32 h-40 bg-zinc-950 border border-zinc-800 rounded-lg flex items-center justify-center shadow-2xl">
              {selectedItem.type === 'PDF' ? <FileText size={48} className="text-zinc-700" /> : 
               selectedItem.type === 'Web' ? <Globe size={48} className="text-zinc-700" /> : 
               <TextIcon size={48} className="text-zinc-700" />}
            </div>
            <h3 className="text-xl font-bold text-white">{selectedItem.name}</h3>
            <p className="text-zinc-500 text-sm max-w-xs">Previewing external files requires system authorization.</p>
            <button className="flex items-center gap-2 px-6 py-2.5 bg-zinc-100 text-zinc-950 rounded-sm font-black uppercase tracking-widest text-[10px] hover:bg-white transition-all shadow-xl">
              {t('openOriginal')} <ExternalLink size={14} />
            </button>
          </div>
        );
      case 'xray':
        return (
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-up">
            {selectedItem.chunks.map((chunk, i) => (
              <div key={i} className="bg-zinc-950 border border-zinc-800 p-5 rounded-lg hover:border-zinc-700 transition-colors group">
                <div className="flex justify-between mb-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600 group-hover:text-zinc-400">{t('chunk')} #{i+1}</span>
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed italic">"{chunk}"</p>
              </div>
            ))}
          </div>
        );
      case 'sim':
        return (
          <div className="flex flex-col animate-fade-in">
            <div className="p-8 space-y-6 scrollbar-hide">
              {selectedItem.chatHistory.length === 0 && (
                <div className="flex flex-col items-center justify-center text-zinc-600 italic py-12">
                  <MessageSquare size={32} className="mb-4 opacity-20" />
                  {t('noConversation')}
                </div>
              )}
              {selectedItem.chatHistory.map((msg, i) => (
                <div key={i} className={`flex gap-4 max-w-xl ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-sm border border-zinc-800 flex items-center justify-center shrink-0 ${msg.role === 'assistant' ? 'bg-zinc-900' : 'bg-white text-black'}`}>
                    {msg.role === 'assistant' ? <Bot size={14} /> : <Info size={14} />}
                  </div>
                  <div className={`text-sm leading-relaxed p-4 rounded-md ${msg.role === 'assistant' ? 'bg-zinc-900/50 text-zinc-300' : 'bg-zinc-800 text-white rounded-tr-none'}`}>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-6 bg-zinc-950/50 border-t border-zinc-800">
               <div className="relative group">
                 <input 
                    type="text" 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={`${t('askVault')} ${selectedItem.name}...`}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-md py-4 pl-6 pr-14 text-sm text-white focus:outline-none focus:border-zinc-600 transition-all shadow-2xl"
                 />
                 <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-white text-black rounded-sm hover:scale-105 active:scale-95 transition-all">
                    <Send size={16} strokeWidth={3} />
                 </button>
               </div>
            </div>
          </div>
        );
      case 'meta':
        return (
          <div className="p-8 flex flex-col">
            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-6 font-mono text-xs text-zinc-400 relative group min-h-[300px]">
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="text-[10px] font-bold text-zinc-600 hover:text-white uppercase tracking-widest">{t('editJson')}</button>
              </div>
              <pre className="whitespace-pre-wrap">{selectedItem.metadata}</pre>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-[#121214] animate-fade-in min-h-full flex">
      {/* Left Panel - 30% */}
      <div className="w-[30%] min-w-[320px] border-r border-zinc-800 flex flex-col bg-[#121214]">
        <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-900 bg-[#121214] shrink-0">
          <h1 className="text-xl font-bold text-white tracking-tight">{t('dataVaultHeader')}</h1>
          <div className="relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-8 h-8 bg-zinc-100 hover:bg-white text-black rounded-sm flex items-center justify-center transition-all shadow-lg active:scale-90"
            >
              <Plus size={18} strokeWidth={3} />
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 top-10 w-48 bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl z-50 p-2 animate-fade-in-up">
                {[
                  { label: 'Upload File', icon: FileText },
                  { label: 'Add Website', icon: Globe },
                  { label: 'Paste Text', icon: TextIcon },
                ].map((act, i) => (
                  <button key={i} className="w-full flex items-center gap-3 p-3 text-xs font-bold text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-sm transition-all">
                    <act.icon size={14} /> {act.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        <div className="p-4 border-b border-zinc-900/50">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
              <input 
                type="text" 
                placeholder={t('searchMemories')} 
                className="w-full bg-zinc-900 border border-zinc-800 rounded-md py-2 pl-9 pr-3 text-xs text-zinc-300 focus:outline-none focus:border-zinc-600 transition-all"
              />
           </div>
        </div>

        <div className="px-4 py-4 space-y-2 flex-1 overflow-y-auto scrollbar-hide">
          {mockVaultItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`w-full text-left p-3 rounded-md border transition-all flex items-center gap-4 group ${
                selectedItem?.id === item.id 
                  ? 'bg-zinc-100 border-white shadow-2xl' 
                  : 'bg-zinc-900/40 border-zinc-800/50 hover:border-zinc-700'
              } ${item.status === 'Archived' ? 'opacity-50' : ''}`}
            >
              <div className={`w-8 h-8 rounded-sm flex items-center justify-center border transition-colors ${
                selectedItem?.id === item.id ? 'bg-zinc-200 border-zinc-300 text-zinc-950' : 'bg-zinc-950 border-zinc-800 text-zinc-500 group-hover:text-zinc-300'
              }`}>
                {item.type === 'PDF' ? <FileText size={14} /> : 
                 item.type === 'Web' ? <Globe size={14} /> : 
                 <TextIcon size={14} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-bold truncate ${selectedItem?.id === item.id ? 'text-zinc-950' : 'text-zinc-200'}`}>
                  {item.name}
                </p>
                <p className={`text-[9px] font-medium tracking-tight ${selectedItem?.id === item.id ? 'text-zinc-600' : 'text-zinc-500'}`}>
                  {item.entity} • {item.date}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col relative bg-[#121214]">
        {selectedItem ? (
          <>
            <header className="p-6 shrink-0 border-b border-zinc-900 bg-[#121214]">
              <div className="flex items-center justify-between">
                 <div className="flex items-center gap-3">
                   <div className="px-2 py-0.5 bg-zinc-100/10 border border-zinc-100/20 text-[9px] font-black uppercase tracking-widest text-zinc-400 rounded-sm">
                      {selectedItem.entity}
                   </div>
                   <h2 className="text-lg font-bold text-white tracking-tight">{selectedItem.name}</h2>
                 </div>
                 <div className="flex items-center gap-6">
                    <div className="flex flex-col items-end">
                       <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Credits</span>
                       <span className="text-sm font-mono font-bold text-white">4,250</span>
                    </div>
                    <div className="w-px h-8 bg-zinc-800" />
                    <button className="text-zinc-600 hover:text-rose-500 transition-colors p-2"><Trash2 size={16}/></button>
                 </div>
              </div>

              <div className="flex gap-6 mt-4">
                {[
                  { id: 'preview', label: t('preview'), icon: Eye },
                  { id: 'xray', label: t('chunks'), icon: Layers },
                  { id: 'sim', label: t('simulator'), icon: Bot },
                  { id: 'meta', label: t('metadata'), icon: Settings },
                ].map((tab) => (
                  <button 
                    key={tab.id}
                    onClick={() => setActiveSubTab(tab.id as any)}
                    className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative pb-2 ${
                      activeSubTab === tab.id ? 'text-white border-b-2 border-white' : 'text-zinc-600 hover:text-zinc-400 border-b-2 border-transparent'
                    }`}
                  >
                    <tab.icon size={12} />
                    {tab.label}
                  </button>
                ))}
              </div>
            </header>

            <div className="flex-1 overflow-hidden">
              {renderTabContent()}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center animate-fade-in py-24">
             <div className="w-24 h-24 bg-zinc-900/50 rounded-lg border border-zinc-800 flex items-center justify-center mb-8 shadow-2xl">
               <ShieldCheck size={40} className="text-zinc-800" />
             </div>
             <h2 className="text-2xl font-bold text-white mb-2">Nexus Data Vault</h2>
             <p className="text-zinc-500 text-sm max-w-sm">Select an item from the sidebar to inspect its chunks, metadata and interact with the AI assistant in isolation.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataVault;
