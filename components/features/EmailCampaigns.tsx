
import React, { useState } from 'react';
import { Mail, Send, Paperclip, Sparkles, X, Users, ChevronDown, Wand2, Globe, CheckCircle2, Loader2 } from 'lucide-react';

const EmailCampaigns: React.FC = () => {
  const [recipients, setRecipients] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const addRecipient = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      setRecipients([...recipients, inputValue.trim()]);
      setInputValue('');
    }
  };

  const removeRecipient = (index: number) => {
    setRecipients(recipients.filter((_, i) => i !== index));
  };

  const handleSendBroadcast = () => {
    if (recipients.length === 0 || !subject || !body) return;
    
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
      setRecipients([]);
      setSubject('');
      setBody('');
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col bg-[#121214] animate-fade-in relative font-sans">
      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[100] bg-zinc-800 border border-zinc-700 px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-fade-in-up">
           <CheckCircle2 size={18} className="text-emerald-500" />
           <span className="text-sm font-bold text-emerald-500">Email broadcast enviado com sucesso.</span>
        </div>
      )}

      <header className="flex items-center justify-between px-8 py-5 border-b border-zinc-900 bg-[#121214] shrink-0">
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-3">
          <Mail size={20} className="text-zinc-500" /> Email Studio
        </h1>
        <div className="flex gap-6 items-center">
           <div className="flex flex-col items-end">
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Credits</span>
              <span className="text-sm font-mono font-bold text-white">4,250</span>
           </div>
           <div className="h-8 w-px bg-zinc-800" />
           <div className="flex items-center gap-3">
              <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Draft Saved</span>
              <button 
                onClick={handleSendBroadcast}
                disabled={isSending || recipients.length === 0}
                className="px-6 py-2.5 bg-white text-black rounded-full text-[11px] font-black uppercase tracking-[0.2em] hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-xl disabled:opacity-50"
              >
                 {isSending ? 'Sending...' : 'Send Broadcast'} <Send size={12} strokeWidth={3} />
              </button>
           </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
         <div className="max-w-4xl mx-auto py-10 px-6 space-y-6">
            
            {/* Recipients */}
            <div className="space-y-2">
               <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Recipients (To)</label>
               <div className="flex flex-wrap items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl p-3 focus-within:border-zinc-600 transition-colors">
                  {recipients.map((r, i) => (
                     <span key={i} className="bg-zinc-800 text-white px-3 py-1 rounded-full text-xs flex items-center gap-2 animate-fade-in">
                        {r} <button onClick={() => removeRecipient(i)} className="hover:text-rose-500"><X size={12}/></button>
                     </span>
                  ))}
                  <input 
                     type="text" 
                     value={inputValue}
                     onChange={(e) => setInputValue(e.target.value)}
                     onKeyDown={addRecipient}
                     placeholder={recipients.length === 0 ? "Add recipients (Press Enter)..." : ""}
                     className="bg-transparent text-sm text-white focus:outline-none flex-1 min-w-[120px]"
                  />
                  <button className="text-zinc-500 hover:text-white p-1"><Users size={16}/></button>
               </div>
            </div>

            {/* Subject */}
            <div className="space-y-2">
               <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Subject Line</label>
               <input 
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Enter a compelling subject..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-lg font-bold text-white focus:outline-none focus:border-zinc-600 transition-all placeholder:font-normal placeholder:text-zinc-700"
               />
            </div>

            {/* Body */}
            <div className="flex-1 flex flex-col min-h-[400px] bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden relative group">
               <textarea 
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Compose your strategic message..."
                  className="w-full h-full bg-transparent p-6 text-base text-zinc-300 focus:outline-none resize-none leading-relaxed"
               />
               
               {/* AI Toolbar Floating at Bottom */}
               <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-zinc-950 border border-zinc-800 p-1.5 rounded-full shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <button className="px-4 py-2 rounded-full hover:bg-zinc-900 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white flex items-center gap-2 transition-all">
                     <Wand2 size={12} className="text-purple-500" /> Rewrite
                  </button>
                  <div className="w-px h-4 bg-zinc-800" />
                  <button className="px-4 py-2 rounded-full hover:bg-zinc-900 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white flex items-center gap-2 transition-all">
                     <Sparkles size={12} className="text-amber-500" /> Tone
                  </button>
                  <div className="w-px h-4 bg-zinc-800" />
                  <button className="px-4 py-2 rounded-full hover:bg-zinc-900 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white flex items-center gap-2 transition-all">
                     <Globe size={12} className="text-emerald-500" /> Translate
                  </button>
               </div>
            </div>

            <div className="flex justify-between items-center text-zinc-500">
               <button className="flex items-center gap-2 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest">
                  <Paperclip size={14} /> Attach File
               </button>
               <span className="text-[10px] font-mono">HTML Mode: OFF</span>
            </div>

         </div>
      </div>
    </div>
  );
};

export default EmailCampaigns;
