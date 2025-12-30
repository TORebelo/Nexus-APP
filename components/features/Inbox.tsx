
import React, { useState, useEffect, useRef } from 'react';
import { Search, Mail, PanelRightClose, MessageSquare, MessageCircle, Send as TelegramIcon, Sparkles, Loader2, Check } from 'lucide-react';
import { chatService } from '../../services/chatService';
import { authService } from '../../services/authService';

const Inbox: React.FC = () => {
  const [conversations, setConversations] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [selectedChat, setSelectedChat] = useState<any>(null);
  const [showContext, setShowContext] = useState(true);
  const [input, setInput] = useState('');
  const [user, setUser] = useState<any>(null);
  
  // New states for robust handling
  const [loadingConversations, setLoadingConversations] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [isDraftGenerating, setIsDraftGenerating] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    authService.getCurrentUser().then(setUser);
  }, []);

  // Fetch Conversations (RLS Secured)
  useEffect(() => {
    if (user) {
      setLoadingConversations(true);
      chatService.getInboxConversations()
        .then(setConversations)
        .finally(() => setLoadingConversations(false));
    }
  }, [user]);

  // Fetch Messages with Cancellation
  useEffect(() => {
    if (!selectedChat) return;
    
    let isMounted = true;
    setLoadingMessages(true);
    setMessages([]); // Clear previous messages immediately

    chatService.getInboxMessages(selectedChat.id)
      .then((data) => {
        if (isMounted) setMessages(data);
      })
      .finally(() => {
        if (isMounted) setLoadingMessages(false);
      });

    return () => { isMounted = false; };
  }, [selectedChat]);

  // Auto-scroll on messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleGenerateDraft = async () => {
    if (isDraftGenerating || !selectedChat) return;
    
    setIsDraftGenerating(true);
    try {
      const draft = await chatService.generateInboxDraft(selectedChat.id);
      setInput(draft);
    } catch (e) {
      console.error("Draft failed");
    } finally {
      setIsDraftGenerating(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || !selectedChat || sending) return;
    
    const textToSend = input;
    setSending(true);

    // Optimistic Update
    const tempId = `temp_${Date.now()}`;
    const tempMsg = { 
      id: tempId, 
      role: 'user', 
      content: textToSend, 
      created_at: new Date().toISOString() 
    };
    
    setMessages(prev => [...prev, tempMsg]);
    setInput('');
    
    try {
      const success = await chatService.sendInboxMessage(selectedChat.id, textToSend, {
        actor_id: user.id
        // tenant_id is now handled by DB triggers
      });

      if (!success) {
        throw new Error("Failed to send");
      }
    } catch (e) {
      // Revert optimistic update or show error
      setMessages(prev => prev.filter(m => m.id !== tempId));
      alert("Failed to send message. Please try again.");
      setInput(textToSend); // Restore input
    } finally {
      setSending(false);
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'WA': return <MessageCircle size={12} className="text-emerald-500" />;
      case 'TG': return <TelegramIcon size={12} className="text-sky-400" />;
      case 'EMAIL': return <Mail size={12} className="text-amber-500" />;
      default: return <Mail size={12} />;
    }
  };

  return (
    <div className="h-full flex bg-[#121214] overflow-hidden animate-fade-in font-sans">
      {/* CONVERSATION LIST */}
      <div className="w-[340px] border-r border-zinc-900 flex flex-col shrink-0 bg-[#121214]">
        <header className="p-8 border-b border-zinc-900 bg-[#121214]/50 backdrop-blur-xl">
           <div className="flex justify-between items-center mb-6">
              <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white">Unified Inbox</h2>
              <span className="px-2 py-0.5 bg-zinc-900 rounded border border-zinc-800 text-[9px] text-zinc-500 font-mono">{conversations.length} THREADS</span>
           </div>
           <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-800" size={14} />
              <input type="text" placeholder="Search interactions..." className="w-full bg-zinc-900 border border-zinc-800 rounded-lg py-3 pl-10 pr-4 text-[11px] text-zinc-300 focus:outline-none focus:border-zinc-700 transition-all placeholder:text-zinc-800" />
           </div>
        </header>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
           {loadingConversations && conversations.length === 0 ? (
             <div className="p-8 text-center text-zinc-600"><Loader2 size={24} className="animate-spin mx-auto mb-2"/>Loading threads...</div>
           ) : (
             conversations.map(chat => (
               <button 
                key={chat.id} 
                onClick={() => setSelectedChat(chat)}
                className={`w-full text-left p-6 border-b border-zinc-900/30 transition-all flex items-center gap-5 relative group ${selectedChat?.id === chat.id ? 'bg-zinc-900' : 'hover:bg-zinc-900/40'}`}
               >
                  <div className="relative shrink-0">
                    <div className="w-12 h-12 bg-zinc-950 rounded-lg flex items-center justify-center text-[11px] font-black border border-zinc-800 group-hover:border-zinc-600 transition-all shadow-inner text-white">
                      {chat.name.substring(0,2).toUpperCase()}
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-zinc-950 p-1 rounded-sm border border-zinc-900 shadow-xl">
                      {getPlatformIcon(chat.platform)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                     <div className="flex justify-between items-center mb-1.5">
                        <span className={`text-[13px] font-bold tracking-tight truncate ${selectedChat?.id === chat.id ? 'text-white' : 'text-zinc-400'}`}>{chat.name}</span>
                        <span className="text-[9px] font-mono text-zinc-700 font-bold uppercase">{chat.time}</span>
                     </div>
                     <p className="text-[11px] truncate leading-tight text-zinc-600 font-medium">{chat.status}</p>
                  </div>
               </button>
             ))
           )}
           {!loadingConversations && conversations.length === 0 && <div className="p-8 text-center text-zinc-600 text-xs">No active conversations found.</div>}
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 flex flex-col bg-[#121214] relative overflow-hidden">
        {selectedChat ? (
          <>
            <header className="px-10 py-6 border-b border-zinc-900 flex justify-between items-center bg-[#121214]/80 backdrop-blur-xl z-10">
               <div className="flex items-center gap-5">
                  <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center text-[10px] font-black border border-zinc-800 text-zinc-300">
                    {selectedChat.name.substring(0,2)}
                  </div>
                  <div>
                     <h3 className="text-lg font-bold text-white tracking-tight">{selectedChat.name}</h3>
                     <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Active session • {selectedChat.platform}</span>
                  </div>
               </div>
               <button onClick={() => setShowContext(!showContext)} className={`p-2.5 rounded-lg border transition-all ${showContext ? 'bg-white text-black' : 'bg-zinc-900 border-zinc-800 text-zinc-600 hover:text-white'}`}>
                  <PanelRightClose size={18} />
               </button>
            </header>

            <div className="flex-1 overflow-y-auto p-12 space-y-8 flex flex-col scrollbar-hide">
               {loadingMessages ? (
                 <div className="flex justify-center py-20"><Loader2 size={32} className="animate-spin text-zinc-700" /></div>
               ) : (
                 messages.map((msg) => (
                   <div key={msg.id} className={`max-w-xl p-6 rounded-lg text-sm border shadow-sm leading-relaxed ${
                     msg.role === 'user' 
                       ? 'bg-white text-zinc-950 self-end rounded-br-none font-medium' 
                       : 'bg-zinc-900/50 text-zinc-300 self-start rounded-bl-none border-zinc-800'
                   }`}>
                      {msg.content}
                   </div>
                 ))
               )}
               <div ref={messagesEndRef} className="h-1" />
            </div>

            <footer className="p-8 border-t border-zinc-900 bg-[#121214]/80 backdrop-blur-2xl">
               <div className="max-w-4xl mx-auto space-y-4">
                  {/* AI Draft Button */}
                  {input.length === 0 && (
                    <div className="flex justify-end">
                      <button 
                        onClick={handleGenerateDraft}
                        disabled={isDraftGenerating || messages.length === 0}
                        className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white hover:border-zinc-700 transition-all disabled:opacity-50"
                      >
                        {isDraftGenerating ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} className="text-purple-500" />}
                        {isDraftGenerating ? 'Drafting...' : 'Draft Reply'}
                      </button>
                    </div>
                  )}

                  <div className="relative">
                    <input 
                      type="text" 
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                      disabled={sending}
                      placeholder="Type message or generate draft..." 
                      className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-5 pl-6 pr-32 text-sm text-white focus:outline-none focus:border-zinc-700 transition-all shadow-2xl placeholder:text-zinc-700 disabled:opacity-50" 
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                       {input.length > 0 && (
                         <button 
                           onClick={handleSend}
                           disabled={sending}
                           className="bg-white text-zinc-950 px-5 py-2.5 rounded-lg hover:scale-105 transition-all shadow-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 disabled:opacity-50"
                         >
                           {sending ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} strokeWidth={3} />}
                           {sending ? 'Sending' : 'Approve & Send'}
                         </button>
                       )}
                    </div>
                  </div>
               </div>
            </footer>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center opacity-10 select-none grayscale">
             <MessageSquare size={100} className="mb-8" />
             <p className="text-[14px] font-black uppercase tracking-[0.6em]">Select a Thread</p>
          </div>
        )}
      </div>

      {showContext && selectedChat && (
        <div className="w-80 border-l border-zinc-900 bg-[#121214] flex flex-col animate-fade-in-right shrink-0">
           <header className="p-10 border-b border-zinc-900">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">Entity Context</h3>
           </header>
           <div className="p-10 space-y-8 overflow-y-auto scrollbar-hide">
              <div className="text-center">
                 <div className="w-20 h-20 bg-zinc-900 border border-zinc-800 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-zinc-500">
                    {selectedChat.name.substring(0,2)}
                 </div>
                 <h4 className="text-xl font-bold text-white">{selectedChat.name}</h4>
                 <p className="text-xs text-zinc-600 mt-1 uppercase tracking-widest">{selectedChat.company}</p>
              </div>
              
              <div className="space-y-3">
                 <button className="w-full py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white transition-all">Create Task</button>
                 <button className="w-full py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold text-zinc-400 hover:text-white transition-all">Update Deal Stage</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Inbox;
