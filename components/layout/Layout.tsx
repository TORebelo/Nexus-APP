
import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './Sidebar';
import { Tab, User } from '../../types';
import { useLanguage } from '../../hooks/useLanguage';
import { Search, ArrowRight, LayoutDashboard, Zap, BarChart3, Users, MessageSquare, Sparkles, Loader2, Copy, CheckCircle2, Plus, ArrowUp } from 'lucide-react';
import { chatService } from '../../services/chatService';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  user: User;
  onLogout: () => void;
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

type ResultType = 'navigate' | 'ai_response' | 'search' | 'action';

interface SpotlightResult {
  type: ResultType;
  icon: React.ElementType;
  title: string;
  subtitle?: string;
  action?: () => void;
  aiResponse?: string;
  isStreaming?: boolean;
}

// Moved outside to be stable for initial load
const QUICK_LINKS = [
  { id: Tab.HOME, label: 'Overview', icon: LayoutDashboard, keywords: ['home', 'dashboard', 'overview', 'main'] },
  { id: Tab.INBOX, label: 'Inbox', icon: MessageSquare, keywords: ['inbox', 'messages', 'conversations', 'email', 'chat'] },
  { id: Tab.CONTACTS, label: 'CRM', icon: Users, keywords: ['crm', 'contacts', 'clients', 'leads', 'customers'] },
  { id: Tab.AI_CHAT, label: 'AI Terminal', icon: Sparkles, keywords: ['ai', 'terminal', 'nexus', 'chat', 'gpt'] },
  { id: Tab.COMMAND_HUB, label: 'Command Hub', icon: Zap, keywords: ['command', 'approvals', 'tasks', 'actions'] },
];

const Spotlight: React.FC<{ isOpen: boolean; onClose: () => void; onNavigate: (tab: Tab) => void; user: User }> = ({ isOpen, onClose, onNavigate, user }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SpotlightResult[]>([]);
  const [isAIThinking, setIsAIThinking] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { t } = useLanguage();

  // Detect intent based on regex patterns
  const classifyIntent = (text: string): ResultType => {
    const lower = text.toLowerCase();
    
    // Navigate patterns
    if (lower.match(/^(go to|open|show|navigate|view)/)) return 'navigate';
    
    // AI query patterns (questions, generative tasks)
    if (lower.match(/^(what|how|why|summarize|explain|draft|suggest|recommend|analyze|help|write)/)) return 'ai_response';
    
    // Search patterns
    if (lower.match(/^(find|search|look for|locate)/)) return 'search';
    
    // Default fallback: if it looks like a question or is long, assume AI
    if (lower.includes('?') || lower.split(' ').length > 3) return 'ai_response';
    
    return 'navigate'; // Default to navigate/search
  };

  // Process query input
  useEffect(() => {
    if (!query.trim()) {
      // Default state: Show quick links
      setResults(QUICK_LINKS.slice(0, 5).map(link => ({
        type: 'navigate',
        icon: link.icon,
        title: link.label,
        subtitle: 'Navigate to ' + link.label,
        action: () => { onNavigate(link.id); onClose(); }
      })));
      return;
    }

    // Don't override results if AI is actively thinking/streaming OR if we have a finished response
    // We only want to update suggestions if the user is TYPING (query changes)
    if (results[0]?.type === 'ai_response' && (results[0].isStreaming || results[0].aiResponse)) return;

    const intent = classifyIntent(query);

    if (intent === 'navigate') {
      const matches = QUICK_LINKS.filter(link =>
        link.keywords.some(kw => kw.includes(query.toLowerCase())) ||
        link.label.toLowerCase().includes(query.toLowerCase())
      );
      
      const navResults: SpotlightResult[] = matches.map(link => ({
        type: 'navigate',
        icon: link.icon,
        title: link.label,
        subtitle: 'Navigate to ' + link.label,
        action: () => { onNavigate(link.id); onClose(); }
      }));

      // Add "Ask AI" option if navigation yields few results
      if (navResults.length < 2) {
        navResults.push({
          type: 'ai_response',
          icon: Sparkles,
          title: 'Ask NEXUS',
          subtitle: `Generate insight: "${query}"`,
          action: () => handleAIQuery(query)
        });
      }
      setResults(navResults);
    } 
    else if (intent === 'ai_response') {
      setResults([{
        type: 'ai_response',
        icon: Sparkles,
        title: 'Ask NEXUS',
        subtitle: 'Press Enter to generate response...',
        action: () => handleAIQuery(query)
      }]);
    }
    else {
      // Generic search fallback
      setResults([{
        type: 'search',
        icon: Search,
        title: `Search for "${query}"`,
        subtitle: 'Global search across contacts and data vault',
        action: () => { /* Implement search routing */ onClose(); }
      }]);
    }
    
    setSelectedIndex(0);
  }, [query]); // REMOVED isAIThinking dependency to prevent reset on completion

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setQuery(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 150)}px`;
  };

  // Execute AI Query with Streaming
  const handleAIQuery = async (text: string) => {
    if (isAIThinking) return;
    setIsAIThinking(true);
    
    // Set initial streaming state
    setResults([{
      type: 'ai_response',
      icon: Sparkles,
      title: 'NEXUS',
      subtitle: text,
      aiResponse: '',
      isStreaming: true
    }]);

    try {
      const sessionId = `copilot_${Date.now()}`;
      const stream = await chatService.streamTerminalMessage(sessionId, text, {
        actor_id: user.id,
        tenant_id: user.tenant_id
      });

      let fullResponse = "";
      
      for await (const chunk of stream) {
        fullResponse += chunk;
        setResults(prev => {
          // Ensure we update the AI result card
          const newResults = [...prev];
          if (newResults[0] && newResults[0].type === 'ai_response') {
            newResults[0].aiResponse = fullResponse;
          }
          return newResults;
        });
      }

      // Finalize
      setResults(prev => {
        const newResults = [...prev];
        if (newResults[0]) {
          newResults[0].isStreaming = false;
        }
        return newResults;
      });

    } catch (e) {
      setResults([{
        type: 'ai_response',
        icon: Sparkles,
        title: 'Error',
        subtitle: 'Connection failed',
        aiResponse: 'Unable to reach Neural Core. Please check connection.',
        isStreaming: false
      }]);
    } finally {
      setIsAIThinking(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter') {
        // Prevent default newline in textarea if no shift
        if (!e.shiftKey) {
          e.preventDefault();
          results[selectedIndex]?.action?.();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex]);

  // Focus management & Default State
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      // Populate defaults immediately on open
      setResults(QUICK_LINKS.slice(0, 5).map(link => ({
        type: 'navigate',
        icon: link.icon,
        title: link.label,
        subtitle: 'Navigate to ' + link.label,
        action: () => { onNavigate(link.id); onClose(); }
      })));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 animate-fade-in font-sans">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-700/50 rounded-3xl shadow-3xl flex flex-col overflow-hidden animate-fade-in-up ring-1 ring-white/10">
        {/* Search Bar - Responsive OpenAI Style */}
        <div className="p-4 bg-zinc-900">
           <div className="bg-zinc-800/50 border border-zinc-700/50 rounded-[26px] p-2 flex items-end gap-2 shadow-inner transition-colors focus-within:border-zinc-600 focus-within:bg-zinc-800">
              <button className="h-10 w-10 shrink-0 flex items-center justify-center rounded-full bg-zinc-700/50 text-zinc-400 hover:text-white transition-colors">
                 <Plus size={20} strokeWidth={2.5} />
              </button>

              <textarea 
                ref={inputRef}
                value={query}
                onChange={handleInput}
                placeholder="Ask NEXUS anything, navigate, or search..."
                rows={1}
                className="flex-1 bg-transparent text-lg font-medium text-white placeholder:text-zinc-500 focus:outline-none py-2.5 max-h-40 resize-none scrollbar-hide"
                autoComplete="off"
              />

              <button className={`h-10 w-10 shrink-0 flex items-center justify-center rounded-full transition-all ${query.trim() ? 'bg-white text-black' : 'bg-transparent text-zinc-500'}`}>
                 {isAIThinking ? <Loader2 className="animate-spin" size={20}/> : <ArrowUp size={20} strokeWidth={3} />}
              </button>
           </div>
        </div>
        
        {/* Results Area */}
        <div className="p-2 max-h-[50vh] overflow-y-auto custom-scrollbar">
          {results.length > 0 ? (
            <div className="space-y-1">
              {results.map((result, idx) => (
                <div
                  key={idx}
                  onClick={result.action}
                  className={`w-full group rounded-xl transition-all cursor-pointer ${
                    idx === selectedIndex 
                      ? 'bg-zinc-800 border-zinc-700' 
                      : 'hover:bg-zinc-800/50 border-transparent'
                  } border`}
                >
                  <div className="flex items-start gap-4 p-4">
                    {/* Icon */}
                    <div className={`p-3 rounded-lg shrink-0 ${
                      result.type === 'ai_response' 
                        ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' 
                        : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                    }`}>
                      {result.isStreaming ? (
                        <Loader2 size={20} className="animate-spin" />
                      ) : (
                        <result.icon size={20} />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-bold text-white">{result.title}</p>
                        {result.type === 'ai_response' && (
                          <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 text-[9px] font-bold uppercase tracking-wider rounded border border-purple-500/20 animate-pulse">
                            Copilot
                          </span>
                        )}
                      </div>
                      
                      {result.subtitle && !result.aiResponse && (
                        <p className="text-xs text-zinc-500">{result.subtitle}</p>
                      )}

                      {/* Render AI Response Stream */}
                      {result.aiResponse !== undefined && (
                        <div className="mt-3 relative group/ai">
                          <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-lg text-sm text-zinc-300 leading-relaxed max-h-64 overflow-y-auto custom-scrollbar whitespace-pre-wrap">
                            {result.aiResponse}
                            {result.isStreaming && <span className="inline-block w-1.5 h-3 bg-purple-500 ml-1 animate-pulse"/>}
                          </div>
                          {!result.isStreaming && result.aiResponse && (
                            <button 
                              onClick={(e) => { e.stopPropagation(); handleCopy(result.aiResponse!); }}
                              className="absolute top-2 right-2 p-1.5 bg-zinc-800 rounded text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors opacity-0 group-hover/ai:opacity-100"
                            >
                              {copied ? <CheckCircle2 size={14} className="text-emerald-500"/> : <Copy size={14} />}
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Action Arrow */}
                    {result.action && !result.aiResponse && (
                      <div className="self-center">
                         <ArrowRight size={16} className={`text-zinc-600 transition-opacity ${idx === selectedIndex ? 'opacity-100' : 'opacity-0'}`} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-zinc-500 select-none">
              <Sparkles size={32} className="mx-auto mb-4 opacity-20" />
              <p className="text-sm font-medium">Start typing to search or ask NEXUS...</p>
              <p className="text-[10px] text-zinc-600 mt-2">Try: "Show revenue", "Draft email to Alice", "Open CRM"</p>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="px-5 py-3 bg-zinc-900 border-t border-zinc-800 flex justify-between items-center text-[10px] text-zinc-600">
           <div className="flex items-center gap-2">
              <Sparkles size={12} className="text-purple-500" />
              <span className="font-bold">AI-Powered Copilot v2.0</span>
           </div>
           <div className="flex gap-4">
              <span className="flex items-center gap-1.5">
                <span className="text-zinc-500 font-bold">↑↓</span> Navigate
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-zinc-500 font-bold">↵</span> Execute
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-zinc-500 font-bold">ESC</span> Close
              </span>
           </div>
        </div>
      </div>
    </div>
  );
};

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeTab, 
  onTabChange, 
  user, 
  onLogout, 
  isSidebarCollapsed,
  onToggleSidebar
}) => {
  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSpotlightOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex h-screen w-full bg-[#121214] text-zinc-100 overflow-hidden font-sans selection:bg-white/10 selection:text-white">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={onTabChange} 
        isCollapsed={isSidebarCollapsed}
        onToggle={onToggleSidebar}
        onLogout={onLogout}
        user={user}
        onOpenSpotlight={() => setIsSpotlightOpen(true)}
      />
      
      <main className="flex-1 relative flex flex-col min-w-0 h-full overflow-hidden bg-[#121214]">
        <Spotlight 
          isOpen={isSpotlightOpen} 
          onClose={() => setIsSpotlightOpen(false)} 
          onNavigate={onTabChange}
          user={user}
        />
        
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="w-full min-h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
