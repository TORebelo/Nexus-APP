
import React from 'react';
import { Database, Search, FileText, Trash2, Plus, Brain } from 'lucide-react';

const MemoryCore: React.FC = () => {
  return (
    <div className="h-full flex flex-col bg-[#121214] animate-fade-in">
      <header className="flex items-center justify-between px-8 py-5 border-b border-zinc-900 bg-[#121214] shrink-0">
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          Memory Core
        </h1>
        <div className="flex flex-col items-end">
           <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Credits</span>
           <span className="text-sm font-mono font-bold text-white">4,250</span>
        </div>
      </header>

      <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
        <div className="max-w-4xl mx-auto space-y-8">
          
          <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-8 flex flex-col items-center text-center">
             <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center mb-4">
                <Brain size={32} className="text-zinc-500" />
             </div>
             <h2 className="text-2xl font-bold text-white mb-2">RAG Knowledge Base</h2>
             <p className="text-zinc-500 text-sm max-w-md mb-6">
               Manage the documents and text fragments the AI uses for context retrieval.
             </p>
             <button className="px-6 py-3 bg-white text-black rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-lg active:scale-95">
                <Plus size={14} strokeWidth={3} /> New Entry
             </button>
          </div>

          <div className="space-y-4">
             <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                <input 
                  type="text" 
                  placeholder="Search vector database..." 
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg py-3 pl-12 pr-4 text-sm text-zinc-300 focus:outline-none focus:border-zinc-700 transition-all"
                />
             </div>

             <div className="bg-zinc-900/40 border border-zinc-800 rounded-lg overflow-hidden">
                {[
                  { title: "Company_Policy_2024.pdf", size: "2.4 MB", date: "Oct 24" },
                  { title: "Product_Specs_v2.txt", size: "12 KB", date: "Oct 22" },
                  { title: "Competitor_Analysis_Q3.docx", size: "840 KB", date: "Oct 20" },
                ].map((doc, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border-b border-zinc-800/50 last:border-0 hover:bg-zinc-900/60 transition-all">
                     <div className="flex items-center gap-4">
                        <div className="p-2 bg-zinc-950 border border-zinc-800 rounded-md text-zinc-500">
                           <FileText size={16} />
                        </div>
                        <div>
                           <p className="text-sm font-bold text-zinc-200">{doc.title}</p>
                           <p className="text-[10px] text-zinc-600 font-mono">{doc.size} • {doc.date}</p>
                        </div>
                     </div>
                     <button className="text-zinc-600 hover:text-rose-500 transition-colors p-2">
                        <Trash2 size={16} />
                     </button>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemoryCore;
