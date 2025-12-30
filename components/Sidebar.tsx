import React from 'react';
import { Tab, User } from '../types';
import { 
  Zap, 
  BarChart3,
  Users, 
  ShieldCheck, 
  Truck, 
  Bot,
  LogOut,
  Hexagon,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Languages
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface SidebarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  isCollapsed: boolean;
  onToggle: () => void;
  onLogout: () => void;
  user: User;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  onTabChange, 
  isCollapsed, 
  onToggle, 
  onLogout,
  user
}) => {
  const { lang, t, toggleLanguage } = useLanguage();

  const menuItems = [
    { id: Tab.DASHBOARD, label: t('dashboard'), icon: LayoutDashboard },
    { id: Tab.ACTION_CENTER, label: t('actionCenter'), icon: Zap },
    { id: Tab.INSIGHTS, label: t('insights'), icon: BarChart3 },
    { id: Tab.CRM, label: t('crm'), icon: Users },
    { id: Tab.DATA_VAULT, label: t('dataVault'), icon: ShieldCheck },
    { id: Tab.LOGISTICS, label: t('logistics'), icon: Truck },
    { id: Tab.AI_CHAT, label: t('aiChat'), icon: Bot },
  ];

  const userInitials = user.email.substring(0, 2).toUpperCase();

  return (
    <aside 
      className={`
        h-screen bg-zinc-950 border-r border-zinc-800 flex flex-col justify-between 
        transition-all duration-300 ease-in-out z-50 shrink-0
        ${isCollapsed ? 'w-20' : 'w-64'}
      `}
    >
      <div className="flex flex-col flex-1 overflow-y-auto scrollbar-hide">
        <div className={`h-20 flex items-center transition-all duration-300 px-4 ${isCollapsed ? 'justify-center' : 'justify-between border-b border-zinc-800/30'}`}>
          <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="w-9 h-9 bg-zinc-100 rounded-lg flex items-center justify-center shrink-0 shadow-lg group hover:scale-105 transition-transform cursor-pointer">
              <Hexagon className="w-5 h-5 text-zinc-950 fill-zinc-950 group-hover:rotate-12 transition-transform" />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="font-black text-[11px] tracking-[0.4em] text-white animate-fade-in truncate">
                  NEXUS
                </span>
              </div>
            )}
          </div>
          
          {!isCollapsed && (
            <button 
              onClick={onToggle} 
              className="p-1.5 rounded-lg border border-zinc-800 text-zinc-600 hover:text-white hover:bg-zinc-900 transition-all"
            >
              <ChevronLeft size={14} />
            </button>
          )}
        </div>
        
        {/* Toggle Button for Collapsed State */}
        {isCollapsed && (
          <div className="flex justify-center mt-4">
            <button 
              onClick={onToggle} 
              className="p-1.5 rounded-lg border border-zinc-800 text-zinc-600 hover:text-white hover:bg-zinc-900 transition-all"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        )}

        <nav className="mt-6 flex flex-col gap-1 px-3">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`
                  relative flex items-center p-3 rounded-xl transition-all group focus:outline-none
                  ${isCollapsed ? 'justify-center' : 'justify-start'}
                  ${isActive ? 'bg-zinc-900 text-zinc-100 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] border border-zinc-800/50' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/40'}
                `}
                title={isCollapsed ? item.label : ''}
              >
                {isActive && !isCollapsed && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-white rounded-r-full" />}
                <item.icon className={`w-4.5 h-4.5 shrink-0 transition-colors ${isActive ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
                {!isCollapsed && <span className="ml-3 text-[11px] font-bold tracking-wide animate-fade-in uppercase truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-zinc-800/30 space-y-4">
        {/* Language Switch */}
        <button 
          onClick={toggleLanguage}
          className={`flex items-center gap-3 w-full p-2.5 rounded-xl border border-zinc-800/50 hover:bg-zinc-900 transition-all text-zinc-500 hover:text-white group ${isCollapsed ? 'justify-center' : ''}`}
        >
          <Languages size={15} className="shrink-0" />
          {!isCollapsed && (
            <div className="flex items-center justify-between w-full">
              <span className="text-[9px] font-black uppercase tracking-widest">{lang === 'en' ? 'English' : 'Português'}</span>
              <span className="text-[7px] bg-zinc-800 px-1.5 py-0.5 rounded uppercase font-bold text-zinc-600 group-hover:text-zinc-400">{lang === 'en' ? 'EN' : 'PT'}</span>
            </div>
          )}
        </button>

        <div className={`flex items-center ${isCollapsed ? 'flex-col gap-4' : 'justify-between'}`}>
          <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3 min-w-0'}`}>
            <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 text-[10px] font-black text-zinc-400">
              {userInitials}
            </div>
            {!isCollapsed && (
              <div className="flex flex-col min-w-0 animate-fade-in">
                <span className="text-[10px] font-bold text-zinc-100 truncate">{user.email.split('@')[0]}</span>
                <span className="text-[8px] text-zinc-600 font-bold uppercase tracking-widest truncate">{user.role}</span>
              </div>
            )}
          </div>
          <button 
            onClick={onLogout} 
            className="p-2 text-zinc-600 hover:text-rose-400 transition-all bg-zinc-900/40 rounded-xl border border-zinc-800/50 hover:border-rose-900/30"
            title={t('logout')}
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;