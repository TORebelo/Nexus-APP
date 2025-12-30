import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import { chatService } from '../services/chatService';
import { ChatMessage, User as AppUser } from '../types';
import { useLanguage } from '../hooks/useLanguage';

interface ChatbotProps {
  user: AppUser;
}

const TYPING_PHRASES = ["Optimize operations.", "Project revenue.", "Automate logistics.", "Strategic insights."];

const formatMessage = (text: string) => {
  if (!text) return "";
  return text.split('\n').map((line, i) => (
    <p key={i} className="mb-2 last:mb-0" dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
  ));
};

const Chatbot: React.FC<ChatbotProps> = ({ user }) => {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [typingText, setTypingText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  const convIdRef = useRef<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasStarted) return;
    const i = loopNum % TYPING_PHRASES.length;
    const fullText = TYPING_PHRASES[i];
    const timer = setTimeout(() => {
      setTypingText(isDeleting ? fullText.substring(0, typingText.length - 1) : fullText.substring(0, typingText.length + 1));
      if (!isDeleting && typingText === fullText) setTimeout(() => setIsDeleting(true), 1500);
      else if (isDeleting && typingText === '') { setIsDeleting(false); setLoopNum(loopNum + 1); }
    }, isDeleting ? 40 : 80);
    return () => clearTimeout(timer);
  }, [typingText, isDeleting, loopNum, hasStarted]);

  useEffect(() => {
    if (hasStarted) messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, hasStarted]);

  const handleSend = async (customInput?: string) => {
    const textToSend = customInput || input;
    if (!textToSend.trim() || isTyping || isInitializing) return;

    let currentId = convIdRef.current;

    if (!hasStarted) {
      setIsInitializing(true);
      try {
        // Generate a new session ID for the landing page chat
        const conversationId = `landing_${Date.now()}`;
        convIdRef.current = conversationId;
        currentId = conversationId;
        setHasStarted(true);
      } catch (e) {
        setIsInitializing(false);
        return;
      } finally {
        setIsInitializing(false);
      }
    }

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: textToSend, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      // Use sendTerminalMessage which handles persistence and AI response
      const response = await chatService.sendTerminalMessage(currentId!, textToSend, {
        actor_id: user.id,
        tenant_id: user.tenant_id,
        contact_id: user.contact_id || '1'
      });
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: response.text, timestamp: new Date() }]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsTyping(false);
    }
  };

  if (!hasStarted) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 bg-zinc-950 relative overflow-hidden">
        <div className="max-w-4xl w-full text-center z-10">
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-2xl">
              <Sparkles size={32} className="text-zinc-950" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-black text-white tracking-tighter mb-2 leading-tight">
              Nexus AI can help you<br />
              <span className="text-zinc-500 italic">{typingText}<span className="ml-1 inline-block w-1 h-10 lg:h-14 bg-white animate-pulse" /></span>
            </h1>
          </div>
          <div className="relative max-w-2xl mx-auto">
            <input
              type="text" autoFocus value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t('howHelp')}
              className="w-full bg-zinc-900/50 backdrop-blur-xl text-white border border-zinc-800 rounded-[2.5rem] py-8 pl-10 pr-24 focus:outline-none focus:border-zinc-600 transition-all text-xl shadow-2xl"
            />
            <button onClick={() => handleSend()} className="absolute right-4 top-1/2 -translate-y-1/2 p-5 bg-white rounded-full text-black hover:scale-110 active:scale-95 transition-all shadow-2xl">
              {isInitializing ? <Loader2 className="animate-spin" size={24} /> : <ArrowRight size={24} strokeWidth={3} />}
            </button>
          </div>
        </div>
        {isInitializing && (
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
            <div className="w-12 h-12 border-2 border-zinc-800 border-t-white rounded-full animate-spin mb-4" />
            <p className="text-white text-[10px] font-black uppercase tracking-[0.4em]">{t('initializingSession')}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-zinc-950 animate-fade-in">
      <header className="px-8 py-6 flex justify-between items-center bg-zinc-950/50 backdrop-blur-xl border-b border-zinc-900">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800"><Bot size={20} className="text-zinc-400" /></div>
          <div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">{t('nexusIntelligence')}</h2>
            <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /><span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">{t('activeSession')}</span></div>
          </div>
        </div>
      </header>
      <div className="flex-1 mx-8 mb-6 mt-6 bg-zinc-900/30 backdrop-blur-2xl border border-zinc-800/50 rounded-[3rem] flex flex-col overflow-hidden shadow-2xl">
        <div className="flex-1 overflow-y-auto px-8 lg:px-24 py-12 space-y-10 scrollbar-hide">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-8 max-w-4xl animate-fade-in-up ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}>
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${msg.role === 'user' ? 'bg-white text-zinc-950' : 'bg-zinc-900 border-zinc-800 text-zinc-500'}`}>
                {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
              </div>
              <div className={`text-base lg:text-lg leading-relaxed ${msg.role === 'user' ? 'bg-zinc-800 text-zinc-100 px-7 py-5 rounded-[2rem] rounded-tr-none' : 'text-zinc-300'}`}>{formatMessage(msg.content)}</div>
            </div>
          ))}
          {isTyping && <div className="flex gap-8 max-w-4xl mr-auto"><div className="w-10 h-10 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-700"><Bot size={18} /></div><div className="flex items-center gap-2 p-3 bg-zinc-900/40 rounded-2xl"><span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" /><span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" style={{animationDelay: '150ms'}} /><span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" style={{animationDelay: '300ms'}} /></div></div>}
          <div ref={messagesEndRef} />
        </div>
        <div className="p-8 bg-zinc-950/40 border-t border-zinc-800/50">
          <div className="max-w-3xl mx-auto relative group">
            <input
              type="text" value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t('queryNexus')}
              className="w-full bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-[2rem] py-5 pl-10 pr-20 text-white text-lg focus:outline-none focus:border-zinc-600 transition-all shadow-2xl"
            />
            <button onClick={() => handleSend()} disabled={!input.trim() || isTyping} className="absolute right-3 top-1/2 -translate-y-1/2 p-4 bg-white disabled:opacity-10 rounded-full text-black transition-all shadow-xl"><Send size={18} strokeWidth={3} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;