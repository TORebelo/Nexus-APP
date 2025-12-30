
import React from 'react';
import { Bot, Zap, Users, Database, Settings, ArrowRight, ShieldCheck, BarChart3, MessageSquare, Truck, Rocket, Mail, Link } from 'lucide-react';
import { Tab } from '../../types';

interface SectionHomeProps {
  section: Tab;
  onNavigate: (tab: Tab) => void;
}

const SECTION_CONFIG: any = {
  [Tab.SECTION_AI]: {
    title: 'Nexus Intelligence',
    subtitle: 'Advanced Algorithmic Reasoning Engine',
    description: 'Access state-of-the-art language models, manage persistent memory, and automate cognitive tasks.',
    icon: Bot,
    color: 'text-emerald-500',
    options: [
      { id: Tab.AI_CHAT, label: 'Console', desc: 'Interact with Gemini 3.0 Pro & Flash.', icon: MessageSquare },
      { id: Tab.AI_MEMORY, label: 'Memory Core', desc: 'Manage RAG knowledge retrieval.', icon: Database },
      { id: Tab.AI_TASKS, label: 'Auto-Tasks', desc: 'Background agent processes.', icon: Zap },
    ]
  },
  [Tab.SECTION_OPS]: {
    title: 'Operations Command',
    subtitle: 'Real-time Business Telemetry',
    description: 'Monitor high-level metrics, approve financial flows, and execute strategic decisions.',
    icon: Zap,
    color: 'text-amber-500',
    options: [
      { id: Tab.HOME, label: 'Overview', desc: 'Main dashboard view.', icon: BarChart3 },
      { id: Tab.COMMAND_HUB, label: 'Action Center', desc: 'Pending approvals.', icon: ShieldCheck },
    ]
  },
  [Tab.SECTION_CRM]: {
    title: 'Commercial Nexus',
    subtitle: 'Relationship & Logistics Management',
    description: 'Unified view of entities, sales pipelines, global logistics, and communications.',
    icon: Users,
    color: 'text-blue-500',
    options: [
      { id: Tab.CONTACTS, label: 'Contacts', desc: 'Entity database.', icon: Users },
      { id: Tab.LEADS, label: 'Pipeline', desc: 'Deal tracking.', icon: BarChart3 },
      { id: Tab.LOGISTICS, label: 'Logistics', desc: 'Supply chain maps.', icon: Truck },
      { id: Tab.BROADCASTS, label: 'Email Campaigns', desc: 'Outreach engine.', icon: Mail }, // Mapped to BROADCASTS enum internally but renders Email
      { id: Tab.CONNECTIONS, label: 'Setup', desc: 'Integration config.', icon: Link },
    ]
  },
  [Tab.SECTION_INTEL]: {
    title: 'Deep Intelligence',
    subtitle: 'Data Vault & Strategy',
    description: 'Secure document storage and AI-driven market analysis.',
    icon: Database,
    color: 'text-purple-500',
    options: [
      { id: Tab.KNOWLEDGE_BASE, label: 'Vault', desc: 'Document indexing.', icon: ShieldCheck },
      { id: Tab.INSIGHTS, label: 'Insights', desc: 'Strategic reports.', icon: Rocket },
    ]
  },
  [Tab.SECTION_SYSTEM]: {
    title: 'System Config',
    subtitle: 'Infrastructure & Billing',
    description: 'Manage API connections, team access, and billing cycles.',
    icon: Settings,
    color: 'text-zinc-500',
    options: [
      { id: Tab.CONNECTIONS, label: 'Connections', desc: 'API Keys & Integrations.', icon: Zap },
      { id: Tab.TEAM, label: 'Team', desc: 'User management.', icon: Users },
      { id: Tab.BILLING, label: 'Billing', desc: 'Plan & Invoices.', icon: BarChart3 },
    ]
  }
};

const SectionHome: React.FC<SectionHomeProps> = ({ section, onNavigate }) => {
  const config = SECTION_CONFIG[section];

  if (!config) return null;

  const Icon = config.icon;

  return (
    <div className="min-h-full bg-[#121214] flex items-center justify-center p-10 animate-fade-in">
      <div className="max-w-4xl w-full">
        <header className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center shadow-2xl ${config.color}`}>
              <Icon size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-white tracking-tighter mb-1">{config.title}</h1>
              <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest">{config.subtitle}</p>
            </div>
          </div>
          <p className="text-xl text-zinc-400 font-medium max-w-2xl leading-relaxed">
            {config.description}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.options.map((opt: any) => (
            <button
              key={opt.id}
              onClick={() => onNavigate(opt.id)}
              className="group text-left bg-zinc-900/40 border border-zinc-800 p-8 rounded-2xl hover:bg-zinc-900 hover:border-zinc-700 transition-all shadow-xl"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-400 group-hover:text-white transition-colors">
                  <opt.icon size={20} />
                </div>
                <ArrowRight size={16} className="text-zinc-700 group-hover:text-white -translate-x-2 group-hover:translate-x-0 transition-all opacity-0 group-hover:opacity-100" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{opt.label}</h3>
              <p className="text-xs text-zinc-500 leading-relaxed font-medium">{opt.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionHome;
