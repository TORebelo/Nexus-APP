import React from 'react';
import Sidebar from './Sidebar';
import { Tab, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  user: User;
  onLogout: () => void;
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeTab, 
  onTabChange, 
  user, 
  onLogout,
  isSidebarCollapsed,
  onToggleSidebar
}) => {
  return (
    <div className="flex h-screen w-full bg-zinc-950 text-zinc-100 overflow-hidden font-sans selection:bg-white/10 selection:text-white">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={onTabChange} 
        isCollapsed={isSidebarCollapsed}
        onToggle={onToggleSidebar}
        onLogout={onLogout}
        user={user}
      />
      
      <main className="flex-1 relative flex flex-col min-w-0 h-full overflow-hidden">
        {/* Main Content Area with scrolling */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="h-full w-full max-w-[1600px] mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;