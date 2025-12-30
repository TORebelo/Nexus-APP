
import React, { useState, useEffect } from 'react';
import { Tab, User as AppUser } from '../../types';
import { 
  Zap, BarChart3, Users, ShieldCheck, Bot, LogOut, Hexagon,
  LayoutDashboard, MessageSquare, Rocket,
  Database, Settings, Home, Truck,
  Search, ArrowLeft, Plus, Mail, Clock
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { chatService } from '../../services/chatService';

interface SidebarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  isCollapsed: boolean;
  onToggle: () => void;
  onLogout: () => void;
  user: AppUser;
  onOpenSpotlight?: () => void;
}

const SECTIONS = {
  ROOT: [
    { id: Tab.SECTION_AI, label: 'Nexus AI', icon: Hexagon, desc: 'Intelligence' },
    { id: Tab.SECTION_OPS, label: 'Operations', icon: Zap, desc: 'Command' },
    { id: Tab.SECTION_CRM, label: 'Commercial', icon: Users, desc: 'Relations' },
    { id: Tab.SECTION_INTEL, label: 'Intelligence', icon: Database, desc: 'Data Vault' },
    { id: Tab.SECTION_SYSTEM, label: 'System', icon: Settings, desc: 'Config' },
  ],
  [Tab.SECTION_AI]: [
    { id: Tab.AI_CHAT, label: 'Console', icon: MessageSquare },
    { id: Tab.AI_MEMORY, label: 'Memory Core', icon: Database },
    { id: Tab.AI_TASKS, label: 'Auto-Tasks', icon: Zap },
    { id: Tab.AI_SETTINGS, label: 'Model Config', icon: Settings },
  ],
  [Tab.SECTION_OPS]: [
    { id: Tab.HOME, label: 'Overview', icon: Home },
    { id: Tab.COMMAND_HUB, label: 'Action Center', icon: Zap },
    { id: Tab.EXECUTIVE_OVERVIEW, label: 'Strategic Hub', icon: BarChart3 },
  ],
  [Tab.SECTION_CRM]: [
    { id: Tab.CONTACTS, label: 'Contacts', icon: Users },
    { id: Tab.LEADS, label: 'Pipeline', icon: BarChart3 },
    { id: Tab.LOGISTICS, label: 'Logistics', icon: Truck },
    { id: Tab.INBOX, label: 'Inbox', icon: MessageSquare },
    { id: Tab.EMAIL, label: 'Email Studio', icon: Mail },
    { id: Tab.BROADCASTS, label: 'Campaigns', icon: Rocket },
  ],
  [Tab.SECTION_INTEL]: [
    { id: Tab.KNOWLEDGE_BASE, label: 'Vault', icon: ShieldCheck },
    { id: Tab.INSIGHTS, label: 'Insights', icon: BarChart3 },
  ],
  [Tab.SECTION_SYSTEM]: [
    { id: Tab.CONNECTIONS, label: 'Connections', icon: Zap },
    { id: Tab.TEAM, label: 'Team', icon: Users },
    { id: Tab.BILLING, label: 'Billing', icon: Database },
  ]
};

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, isCollapsed, onToggle, onLogout, user, onOpenSpotlight }) => {
  const { t } = useLanguage();
  const [currentSection, setCurrentSection] = useState<string>('ROOT');
  const [recentChats, setRecentChats] = useState<any[]>([]);

  useEffect(() => {
    let isMounted = true;
    let interval: any;

    const fetchChats = async () => {
      // RLS secured fetch - no need to pass tenant_id
      const sessions = await chatService.getAISessions();
      if (isMounted) {
        setRecentChats(sessions);
      }
    };
    
    // Only poll if we are in the AI section and sidebar is visible
    if (currentSection === Tab.SECTION_AI && !isCollapsed) {
      fetchChats();
      interval = setInterval(fetchChats, 10000); // Increased polling time to 10s to reduce load
    }

    return () => {
      isMounted = false;
      if (interval) clearInterval(interval);
    };
  }, [user, currentSection, isCollapsed]);

  const handleSectionClick = (sectionId: string) => {
    setCurrentSection(sectionId);
    if (sectionId === Tab.SECTION_AI) {
      onTabChange(Tab.AI_CHAT);
    } else {
      onTabChange(sectionId as Tab);
    }
  };

  const handleBack = () => setCurrentSection('ROOT');

  const renderNavItems = () => {
    const items = SECTIONS[currentSection as keyof typeof SECTIONS] || SECTIONS.ROOT;

    return (
      <div className="space-y-1">
        {currentSection !== 'ROOT' && (
          <button 
            onClick={handleBack}
            className="w-full flex items-center gap-2 px-3 py-3 mb-4 text-zinc-500 hover:text-white hover:bg-zinc-900 rounded-md transition-all group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            {!isCollapsed && <span className="text-[10px] font-black uppercase tracking-widest">Back to Main</span>}
          </button>
        )}

        {items.map((item: any) => {
          const isChildActive = currentSection === 'ROOT' && SECTIONS[item.id as keyof typeof SECTIONS]?.some((sub: any) => sub.id === activeTab);
          const isActive = activeTab === item.id || isChildActive;

          return (
            <button
              key={item.id}
              onClick={() => currentSection === 'ROOT' ? handleSectionClick(item.id) : onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-all relative group ${
                isActive 
                  ? 'bg-zinc-900 text-white border border-zinc-800 shadow-sm' 
                  : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900/50 border border-transparent'
              } ${isCollapsed ? 'justify-center px-0' : ''}`}
            >
              <item.icon size={16} strokeWidth={isActive ? 2.5 : 2} className={`shrink-0 ${isActive ? 'text-white' : 'text-zinc-600 group-hover:text-zinc-400'}`} />
              {!isCollapsed && (
                <div className="flex flex-col items-start overflow-hidden">
                  <span className={`text-[11px] font-bold tracking-tight truncate ${isActive ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-300'}`}>{item.label}</span>
                  {currentSection === 'ROOT' && <span className="text-[9px] text-zinc-600 font-medium truncate">{item.desc}</span>}
                </div>
              )}
              {isActive && !isCollapsed && <div className="absolute right-2 w-1.5 h-1.5 bg-emerald-500 rounded-full" />}
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <aside className={`h-screen bg-[#121214] border-r border-zinc-900 flex flex-col transition-all duration-500 relative z-50 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      <div className={`p-5 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shrink-0 cursor-pointer" onClick={() => onToggle()}>
            <Hexagon size={16} className="text-black fill-black" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col animate-fade-in">
               <span className="font-black text-[10px] tracking-[0.3em] text-white">NEXUS</span>
               <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest leading-none">Command</span>
            </div>
          )}
        </div>
      </div>

      <div className="px-4 mb-6">
        <button onClick={onOpenSpotlight} className={`w-full flex items-center gap-2 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-lg p-2.5 transition-all group ${isCollapsed ? 'justify-center' : ''}`}>
          <Search size={14} className="text-zinc-600 group-hover:text-zinc-400" />
          {!isCollapsed && <span className="text-[10px] font-bold text-zinc-600 group-hover:text-zinc-400 uppercase tracking-wide">Search</span>}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-1 custom-scrollbar">
        {renderNavItems()}

        {currentSection === Tab.SECTION_AI && !isCollapsed && (
          <div className="mt-8 animate-fade-in border-t border-zinc-900/50 pt-4">
            <div className="flex items-center justify-between px-2 mb-3">
              <span className="text-[9px] font-black uppercase tracking-widest text-zinc-600">Terminal History</span>
              <button 
                onClick={() => { 
                  if (activeTab === Tab.AI_CHAT) {
                    // Already mounted, just signal
                    window.dispatchEvent(new CustomEvent('nexus_load_chat', { detail: null }));
                  } else {
                    // Not mounted, use storage
                    localStorage.removeItem('nexus_pending_chat_id');
                    onTabChange(Tab.AI_CHAT); 
                  }
                }} 
                className="p-1 hover:bg-zinc-800 rounded text-zinc-500 hover:text-white transition-colors"
              >
                <Plus size={12} />
              </button>
            </div>
            <div className="space-y-0.5">
              {recentChats.slice(0, 8).map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => {
                    if (activeTab === Tab.AI_CHAT) {
                      // Already mounted, just signal
                      window.dispatchEvent(new CustomEvent('nexus_load_chat', { detail: chat.id }));
                    } else {
                      // Not mounted, persist intent and navigate
                      localStorage.setItem('nexus_pending_chat_id', chat.id);
                      onTabChange(Tab.AI_CHAT);
                    }
                  }}
                  className="w-full text-left px-3 py-2 rounded-md hover:bg-zinc-900/50 group flex items-center gap-2 transition-all"
                >
                  <Clock size={10} className="text-zinc-700 group-hover:text-zinc-500 shrink-0" />
                  <span className="text-[10px] text-zinc-500 group-hover:text-zinc-300 truncate font-medium">
                    {chat.title || chat.id || 'Session'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-zinc-900 bg-[#121214]">
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} bg-zinc-900/50 p-2 rounded-lg border border-zinc-800/50`}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-7 h-7 rounded-md bg-zinc-800 flex items-center justify-center text-[10px] font-black text-zinc-400 shrink-0">
              {user.email.substring(0, 2).toUpperCase()}
            </div>
            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                 <span className="text-[9px] font-bold text-zinc-300 truncate">{user.first_name || 'Operator'}</span>
                 <span className="text-[7px] text-zinc-600 font-black uppercase tracking-widest">Active</span>
              </div>
            )}
          </div>
          {!isCollapsed && <button onClick={onLogout} className="p-1.5 text-zinc-600 hover:text-rose-500 transition-colors"><LogOut size={14} /></button>}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
