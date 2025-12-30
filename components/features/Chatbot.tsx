
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Hexagon, Plus, Paperclip, Mic, Sparkles, ArrowRight, Code, ArrowUp, ChevronDown, Zap, Brain, Star } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { chatService, MODELS } from '../../services/chatService';
import { ChatMessage, User as AppUser } from '../../types';
import { useLanguage } from '../../hooks/useLanguage';

interface ChatbotProps {
  user: AppUser;
}

const TYPING_PHRASES = ["Optimize operations.", "Project revenue.", "Automate logistics.", "Strategic insights."];

const MODEL_OPTIONS = [
  { id: MODELS.FLASH, label: 'Flash 3.0', icon: Zap, desc: 'Fast & Efficient' },
  { id: MODELS.PRIME, label: 'Pro 3.0', icon: Star, desc: 'Complex Tasks' },
  { id: MODELS.REASON, label: 'Thinking', icon: Brain, desc: 'Deep Reasoning' },
];

const CodeBlock = ({ inline, className, children, ...props }: any) => {
  const match = /language-(\w+)/.exec(className || '');
  return !inline ? (
    <div className="bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden my-3 shadow-lg">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800">
        <span className="text-[10px] font-bold text-zinc-500 uppercase">{match?.[1] || 'Code'}</span>
        <Code size={12} className="text-zinc-600" />
      </div>
      <pre className="p-4 overflow-x-auto text-xs font-mono text-zinc-300">
        <code className={className} {...props}>{children}</code>
      </pre>
    </div>
  ) : (
    <code className="bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded text-xs font-mono text-emerald-400" {...props}>{children}</code>
  );
};

const Chatbot: React.FC<ChatbotProps> = ({ user }) => {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  
  // Model Selection State
  const [selectedModel, setSelectedModel] = useState(MODELS.PRIME);
  const [showModelSelector, setShowModelSelector] = useState(false);
  
  // Landing Page State
  const [typingText, setTypingText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Typing Effect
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

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Load specific session or create new
  const loadSession = async (sessionId?: string) => {
    setIsInitializing(true);
    try {
      const targetId = sessionId || `nexus_${Date.now()}`;
      
      if (sessionId) {
        // Load history from chat_history (RLS secured)
        const history = await chatService.getSessionHistory(sessionId);
        const mapped: ChatMessage[] = history.map((h: any, i: number) => ({
          id: `${sessionId}_${i}`,
          role: h.role, // Service returns 'user' | 'assistant'
          content: h.content, // Service returns normalized content string
          timestamp: new Date()
        }));
        setMessages(mapped);
      } else {
        setMessages([]);
      }
      
      setActiveConvId(targetId);
      setHasStarted(!!sessionId); // Only start immediately if loading existing
    } finally {
      setIsInitializing(false);
    }
  };

  useEffect(() => {
    // 1. Check for pending chat from navigation (Sidebar)
    const pendingId = localStorage.getItem('nexus_pending_chat_id');
    if (pendingId) {
      localStorage.removeItem('nexus_pending_chat_id');
      loadSession(pendingId);
    }

    // 2. Setup event listener for in-view switching
    const handleLoadChat = (e: CustomEvent) => loadSession(e.detail);
    window.addEventListener('nexus_load_chat' as any, handleLoadChat);
    return () => window.removeEventListener('nexus_load_chat' as any, handleLoadChat);
  }, []);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    // Auto-create session if needed
    let currentId = activeConvId;
    if (!currentId) {
      currentId = `nexus_${Date.now()}`;
      setActiveConvId(currentId);
    }

    if (!hasStarted) setHasStarted(true);

    // 1. Optimistic UI
    const tempId = Date.now().toString();
    const userMsg: ChatMessage = { id: tempId, role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Reset height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    // 2. Send to Service
    try {
      const response = await chatService.sendTerminalMessage(currentId, userMsg.content, {
        actor_id: user.id,
        tenant_id: user.tenant_id, // CRITICAL: Pass tenant_id for context loading
        model: selectedModel 
      });

      // 3. Update UI
      setMessages(prev => [...prev, { 
        id: tempId + '_ai', 
        role: 'assistant', 
        content: response.text, 
        timestamp: new Date() 
      }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        id: tempId + '_err', 
        role: 'assistant', 
        content: "**System Alert:** Connection interrupted. Data packet lost. Please retry.", 
        timestamp: new Date() 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const getSessionDisplayId = (id: string | null) => {
    if (!id) return 'NEW';
    if (id.startsWith('nexus_')) return id.split('_')[1];
    return id.substring(0, 8);
  };

  const activeModel = MODEL_OPTIONS.find(m => m.id === selectedModel) || MODEL_OPTIONS[1];

  const renderInputArea = () => (
    <div className="relative max-w-4xl mx-auto w-full">
      <div className="bg-zinc-900 border border-zinc-800 rounded-[26px] p-2 flex items-end gap-2 shadow-2xl transition-colors focus-within:border-zinc-700">
          {/* Left Plus Button */}
          <button className="h-10 w-10 shrink-0 flex items-center justify-center rounded-full bg-zinc-800 text-zinc-400 hover:text-white transition-colors">
            <Plus size={20} strokeWidth={2.5} />
          </button>

          {/* Model Selector Pill */}
          <div className="relative pb-2">
            <button 
              onClick={() => setShowModelSelector(!showModelSelector)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800/50 hover:bg-zinc-800 rounded-full text-[10px] font-bold text-zinc-300 border border-zinc-700/50 transition-all whitespace-nowrap"
            >
              <activeModel.icon size={10} className={selectedModel === MODELS.REASON ? 'text-purple-400' : selectedModel === MODELS.FLASH ? 'text-amber-400' : 'text-blue-400'} />
              {activeModel.label}
              <ChevronDown size={10} className="text-zinc-500" />
            </button>

            {showModelSelector && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setShowModelSelector(false)} />
                <div className="absolute bottom-full left-0 mb-2 w-48 bg-zinc-900 border border-zinc-800 rounded-xl shadow-3xl p-1 z-40 overflow-hidden animate-fade-in-up">
                  {MODEL_OPTIONS.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => { setSelectedModel(model.id); setShowModelSelector(false); }}
                      className={`w-full flex items-center gap-3 p-2 rounded-lg text-left transition-all ${selectedModel === model.id ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'}`}
                    >
                      <div className={`p-1.5 rounded-md ${selectedModel === model.id ? 'bg-zinc-700' : 'bg-zinc-800'}`}>
                        <model.icon size={14} className={model.id === MODELS.REASON ? 'text-purple-400' : model.id === MODELS.FLASH ? 'text-amber-400' : 'text-blue-400'} />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold">{model.label}</div>
                        <div className="text-[9px] text-zinc-500 font-medium">{model.desc}</div>
                      </div>
                      {selectedModel === model.id && <div className="ml-auto w-1.5 h-1.5 bg-emerald-500 rounded-full" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Auto-expanding Textarea */}
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder={t('howHelp')}
            rows={1}
            className="w-full bg-transparent text-white placeholder:text-zinc-500 text-sm focus:outline-none resize-none py-3 max-h-48 scrollbar-hide"
          />

          {/* Right Action Button */}
          <button 
            onClick={() => handleSend()}
            disabled={!input.trim() && !isTyping} 
            className={`h-10 w-10 shrink-0 flex items-center justify-center rounded-full transition-all duration-300 ${
                input.trim() 
                  ? 'bg-white text-black hover:scale-105 active:scale-95' 
                  : 'bg-transparent text-white hover:bg-zinc-800'
            }`}
          >
            {isInitializing ? (
                <Loader2 className="animate-spin" size={20} /> 
            ) : input.trim() ? (
                <ArrowUp size={20} strokeWidth={3} />
            ) : (
                <Mic size={20} />
            )}
          </button>
      </div>
      <div className="text-center mt-2">
          <span className="text-[9px] text-zinc-600 font-medium">Nexus AI can make mistakes. Verify important information.</span>
      </div>
    </div>
  );

  if (!hasStarted && !isInitializing) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 bg-[#121214] relative overflow-hidden">
        <div className="max-w-3xl w-full text-center z-10">
          <div className="flex flex-col items-center mb-8">
            {/* Glowing Nexus Premium Symbol */}
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(255,255,255,0.3)] animate-pulse-slow">
              <Hexagon size={32} className="text-black fill-black" strokeWidth={1.5} />
            </div>
            
            {/* Smaller Fonts */}
            <h1 className="text-3xl lg:text-5xl font-black text-white tracking-tighter mb-2 leading-tight">
              Nexus AI <span className="text-zinc-500">Terminal</span>
            </h1>
            <p className="text-zinc-500 text-sm font-medium h-6 flex items-center justify-center">
               {typingText}<span className="ml-1 inline-block w-1 h-3 bg-zinc-500 animate-pulse" />
            </p>
          </div>

          {renderInputArea()}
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
    <div className="h-full flex flex-col bg-[#121214] animate-fade-in font-sans relative">
      <header className="px-6 py-2 h-14 flex justify-between items-center bg-[#121214]/90 backdrop-blur-xl border-b border-zinc-800/50 z-20 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-zinc-900 rounded-md flex items-center justify-center border border-zinc-800"><Hexagon size={16} className="text-zinc-500" /></div>
          <div>
            <h2 className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-400">SESSION ID: {getSessionDisplayId(activeConvId)}</h2>
            <div className="flex items-center gap-2">
              <span className="w-1 h-1 bg-emerald-500 rounded-full" />
              <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest">Encrypted</span>
            </div>
          </div>
        </div>
        <button onClick={() => { setActiveConvId(null); setHasStarted(false); }} className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-[9px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-all flex items-center gap-1.5 hover:bg-zinc-800">
           New <Plus size={10} strokeWidth={3} />
        </button>
      </header>

      <div className="flex-1 flex flex-col min-h-0 bg-[#121214] relative">
        <div className="flex-1 overflow-y-auto px-6 lg:px-32 py-8 space-y-8 scrollbar-hide">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-6 max-w-4xl animate-fade-in-up ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}>
              <div className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 border ${msg.role === 'user' ? 'bg-white text-zinc-950 border-zinc-200' : 'bg-zinc-900 border-zinc-800 text-zinc-600'}`}>
                {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div className={`text-sm leading-relaxed prose-nexus ${msg.role === 'user' ? 'bg-zinc-800 text-zinc-100 px-5 py-3 rounded-lg shadow-xl border border-zinc-700/30' : 'text-zinc-300 flex-1'}`}>
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ code: CodeBlock }}>{msg.content}</ReactMarkdown>
              </div>
            </div>
          ))}
          {isTyping && <div className="flex gap-6 max-w-4xl mr-auto"><div className="w-8 h-8 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-700"><Bot size={14} /></div><div className="flex items-center gap-1.5 p-3"><span className="w-1.5 h-1.5 bg-zinc-600 animate-bounce" /></div></div>}
          <div ref={messagesEndRef} className="h-4" />
        </div>
        
        <div className="p-6 bg-[#121214] backdrop-blur-md">
          {renderInputArea()}
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
