
import React, { useState, useEffect } from 'react';
import Layout from './components/layout/Layout';
import ExecutiveDashboard from './components/features/ExecutiveDashboard';
import ActionCenter from './components/features/ActionCenter';
import CRMManager from './components/features/CRMManager';
import DataVault from './components/features/DataVault';
import Chatbot from './components/features/Chatbot';
import Insights from './components/features/Insights';
import Login from './components/auth/Login';
import Home from './components/features/Home';
import Inbox from './components/features/Inbox';
import Settings from './components/features/Settings';
import Team from './components/features/Team';
import Billing from './components/features/Billing';
import IntroAnimation from './components/auth/IntroAnimation';
import SectionHome from './components/features/SectionHome';
import MemoryCore from './components/features/MemoryCore';
import ModelConfig from './components/features/ModelConfig';
import Broadcasts from './components/features/Broadcasts';
import EmailCampaigns from './components/features/EmailCampaigns';
import { Tab, User } from './types';
import { authService } from './services/authService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME); // Default to Operations Dashboard
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const currentUser = await authService.getCurrentUser();
        if (currentUser) setUser(currentUser);
      } catch (err) {
        console.error("Failed to restore session:", err);
      } finally {
        setIsInitializing(false);
      }
    };
    restoreSession();
  }, []);

  const handleLoginSuccess = (loggedInUser: User) => setUser(loggedInUser);
  const handleLogout = async () => { authService.signOut(); setUser(null); };

  const renderContent = () => {
    if (!user) return null;

    // Handle Section Landing Pages
    if ([Tab.SECTION_AI, Tab.SECTION_OPS, Tab.SECTION_CRM, Tab.SECTION_INTEL, Tab.SECTION_SYSTEM].includes(activeTab)) {
      return <SectionHome section={activeTab} onNavigate={setActiveTab} />;
    }

    switch (activeTab) {
      // Operations
      case Tab.HOME: return <Home />;
      case Tab.EXECUTIVE_OVERVIEW: return <ExecutiveDashboard />;
      case Tab.COMMAND_HUB: return <ActionCenter />;
      
      // Intelligence
      case Tab.INSIGHTS: return <Insights />;
      case Tab.KNOWLEDGE_BASE: return <DataVault />;
      
      // CRM
      case Tab.INBOX: return <Inbox />;
      case Tab.CONTACTS: return <CRMManager user={user} initialMode="LIST" />;
      case Tab.LEADS: return <CRMManager user={user} initialMode="PIPELINE" />;
      case Tab.LOGISTICS: return <CRMManager user={user} initialMode="LOGISTICS" />;
      case Tab.EMAIL: return <EmailCampaigns />; // Singular emails
      case Tab.BROADCASTS: return <Broadcasts />; // Campaign creation
      
      // AI Terminal
      case Tab.AI_CHAT: return <Chatbot user={user} />;
      case Tab.AI_MEMORY: return <MemoryCore />;
      case Tab.AI_SETTINGS: return <ModelConfig />;
      case Tab.AI_TASKS: return <Chatbot user={user} />; // Placeholder
      
      // System
      case Tab.CONNECTIONS: return <Settings />;
      case Tab.TEAM: return <Team />;
      case Tab.BILLING: return <Billing />;
      
      default: return <Home />;
    }
  };

  // Show Intro Animation first
  if (showIntro) {
    return <IntroAnimation onComplete={() => setShowIntro(false)} />;
  }

  if (isInitializing) {
    return (
      <div className="h-screen w-full bg-[#121214] flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-2 border-zinc-800 border-t-zinc-200 rounded-full animate-spin mb-4" />
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Conectando ao Nexus...</p>
      </div>
    );
  }

  if (!user) return <Login onLoginSuccess={handleLoginSuccess} />;

  return (
    <Layout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      user={user}
      onLogout={handleLogout}
      isSidebarCollapsed={isSidebarCollapsed}
      onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
