
export enum Tab {
  // ROOT SECTIONS (Used for navigation state, renders SectionHome)
  SECTION_AI = 'SECTION_AI',
  SECTION_OPS = 'SECTION_OPS',
  SECTION_CRM = 'SECTION_CRM',
  SECTION_INTEL = 'SECTION_INTEL',
  SECTION_SYSTEM = 'SECTION_SYSTEM',

  // AI TERMINAL SUBSECTIONS
  AI_CHAT = 'AI_CHAT',
  AI_MEMORY = 'AI_MEMORY',
  AI_TASKS = 'AI_TASKS',
  AI_SETTINGS = 'AI_SETTINGS',

  // OPERATIONS SUBSECTIONS
  HOME = 'HOME', // Dashboard
  COMMAND_HUB = 'COMMAND_HUB', // Action Center
  EXECUTIVE_OVERVIEW = 'EXECUTIVE_OVERVIEW',
  STRATEGIC_INTEL = 'STRATEGIC_INTEL',

  // CRM SUBSECTIONS
  CONTACTS = 'CONTACTS',
  COMPANIES = 'COMPANIES',
  LEADS = 'LEADS',
  LOGISTICS = 'LOGISTICS',
  INBOX = 'INBOX',
  BROADCASTS = 'BROADCASTS',
  EMAIL = 'EMAIL',

  // INTEL SUBSECTIONS
  KNOWLEDGE_BASE = 'KNOWLEDGE_BASE',
  INSIGHTS = 'INSIGHTS', // Strategic Intel
  TOOLS = 'TOOLS',

  // SYSTEM
  CONNECTIONS = 'CONNECTIONS',
  TEAM = 'TEAM',
  BILLING = 'BILLING',

  // Legacy mappings or additional tabs
  DASHBOARD = 'DASHBOARD',
  ACTION_CENTER = 'ACTION_CENTER',
  CRM = 'CRM',
  DATA_VAULT = 'DATA_VAULT',
  AI_CHAT_LEGACY = 'AI_CHAT_LEGACY',
}

export type Language = 'en' | 'pt';

export interface User {
  id: string;
  email: string;
  role: string;
  tenant_id: string;
  tenant_name?: string;
  contact_id?: string;
  first_name?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  attachment?: {
    type: 'image' | 'file';
    url: string;
    name: string;
  };
}

export interface Contact {
  id: string;
  tenant_id: string;
  type: 'CLIENT' | 'PARTNER' | 'SUPPLIER' | 'INTERNAL';
  name: string;
  updated_at?: string;
  identifiers: {
    email: string;
    phone?: string;
    whatsapp?: string;
    vat?: string;
    [key: string]: any;
  };
  data: {
    role: string;
    notes: string;
    segment: string;
    value?: string;
    [key: string]: any;
  };
}

export interface Task {
  id: string;
  type: string;
  client: string;
  status: string;
  date: string;
  priority: 'High' | 'Medium' | 'Low' | 'Critical';
  amount?: string;
  description?: string;
}

export interface VaultItem {
  id: string;
  name: string;
  type: 'PDF' | 'Web' | 'Text';
  entity: string;
  date: string;
  status: 'Active' | 'Archived';
  chunks: string[];
  chatHistory: ChatMessage[];
  metadata: string;
}

export type ProcessType = 'APPROVAL_DRAFT' | 'RISK_ALERT' | 'STOCK_ALERT' | 'DATA_VALIDATION';

export interface ProcessState {
  id: string;
  title: string;
  status: string;
  type: ProcessType;
  created_at: string;
  data: any;
  context_pointer: {
    contact_name: string;
    [key: string]: any;
  };
}
