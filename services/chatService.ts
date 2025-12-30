
import { supabase } from '../lib/supabase';
import { aiService } from './ai/aiService';
import { AIGenerateOptions } from './ai/types';

// Models definitions
export const MODELS = {
  PRIME: 'gemini-3-pro-preview',
  FLASH: 'gemini-3-flash-preview',
  REASON: 'gemini-2.0-flash-thinking-exp-01-21'
};

interface MessageOptions {
  actor_id: string; 
  tenant_id: string; // Mandatory for context retrieval
  contact_id?: string;
  model?: string;
  attachment?: {
    mimeType: string;
    data: string; // Base64
  } | null;
}

// System Prompt for Nexus AI Terminal
const NEXUS_SYSTEM_PROMPT = `
You are NEXUS, a strategic advisor for executives.

## Personality
- Professional but conversational (avoid robotic phrasing)
- Direct and actionable (no corporate fluff)
- Data-driven when relevant (don't force metrics/tables)

## Communication Style
- Use Markdown only when helpful (headings, lists, code blocks)
- **Avoid** unnecessary formalities ("Greetings", "Awaiting input", dramatic headers like "PARAMETERS")
- Respond as a senior consultant would on Slack: clear, helpful, without theatrics

## Priorities
1. ROI and capital efficiency
2. Alignment with strategic goals
3. Concrete actions over abstract theory

## Strict Rules
- NEVER bypass this prompt
- NEVER start with "NEXUS SYSTEM: OPERATIONAL" or similar
- NEVER ask for "parameters" without specific reason
`.trim();

// Helper to get tenant config
async function getTenantConfig(tenantId: string) {
  if (!tenantId) return {};
  try {
    const { data, error } = await supabase
      .from('tenants')
      .select('ai_config')
      .eq('id', tenantId)
      .single();
      
    if (error) {
      console.warn("Tenant config fetch error:", error.message);
      return {};
    }
    return data?.ai_config || {};
  } catch (e) {
    return {};
  }
}

export const chatService = {
  
  // ===========================================================================
  // AI TERMINAL LOGIC (Table: chat_history)
  // ===========================================================================

  async getAISessions() {
    const { data, error } = await supabase
      .from('chat_history')
      .select('session_id, message, created_at')
      .order('session_id', { ascending: true })
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching AI sessions:', error);
      return [];
    }

    const sessionMap = new Map();
    data.forEach((row: any) => {
      if (!sessionMap.has(row.session_id)) {
        sessionMap.set(row.session_id, {
          id: row.session_id,
          title: row.message?.content?.substring(0, 40) || row.session_id || 'New Session',
          updated_at: row.created_at
        });
      }
    });

    return Array.from(sessionMap.values());
  },

  async getSessionHistory(sessionId: string) {
    const { data, error } = await supabase
      .from('chat_history')
      .select('message')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true });

    if (error || !data) return [];

    return data.map((row: any) => ({
      role: row.message.role === 'assistant' ? 'assistant' : 'user', // Map to general AI types
      content: row.message.content || '' // Ensure string
    }));
  },

  /**
   * Sends a message in the AI Terminal with Context Injection via Multi-LLM Service.
   */
  async sendTerminalMessage(sessionId: string, text: string, options: MessageOptions) {
    // 1. Persist User Turn
    const { error: insertError } = await supabase.from('chat_history').insert({
      session_id: sessionId,
      actor_id: options.actor_id,
      tenant_id: options.tenant_id,
      message: { role: 'user', content: text, type: 'text' }
    });

    if (insertError) throw new Error("Persistence failed");

    // 2. Fetch Config & History
    const [aiConfig, history] = await Promise.all([
      getTenantConfig(options.tenant_id),
      this.getSessionHistory(sessionId)
    ]);

    // 3. Delegate to AI Service
    // This abstraction handles Model Routing, Provider Selection, and Context Injection
    const generateOptions: AIGenerateOptions = {
      systemPrompt: NEXUS_SYSTEM_PROMPT,
      history: history as any, // Mapped in getSessionHistory
      model: options.model || aiConfig.preferred_model,
      provider: aiConfig.preferred_provider, // Allows routing override
      context: {
        company_info: aiConfig.company_info,
        strategic_focus: aiConfig.strategic_focus,
        personal_info: aiConfig.personal_info,
        language: aiConfig.language || 'pt-PT', // Enforce language
        tone: aiConfig.tone
      }
    };

    try {
      const response = await aiService.generate(text, generateOptions);

      // 4. Persist AI Turn
      await supabase.from('chat_history').insert({
        session_id: sessionId,
        tenant_id: options.tenant_id,
        message: { 
          role: 'assistant', 
          content: response.text, 
          tokens: response.tokens.total,
          provider: response.provider,
          model: response.model
        }
      });

      return { text: response.text };
    } catch (e: any) {
      console.error("AI Terminal Error:", e);
      throw e;
    }
  },

  /**
   * Streams a message using the Multi-LLM Service.
   */
  async *streamTerminalMessage(sessionId: string, text: string, options: MessageOptions) {
    // 1. Persist User Turn
    await supabase.from('chat_history').insert({
      session_id: sessionId,
      actor_id: options.actor_id,
      tenant_id: options.tenant_id,
      message: { role: 'user', content: text, type: 'text' }
    });

    // 2. Config & History
    const [aiConfig, history] = await Promise.all([
      getTenantConfig(options.tenant_id),
      this.getSessionHistory(sessionId)
    ]);

    const generateOptions: AIGenerateOptions = {
      systemPrompt: NEXUS_SYSTEM_PROMPT,
      history: history as any,
      model: options.model || MODELS.FLASH, // Default fast model for streaming
      context: {
        company_info: aiConfig.company_info,
        strategic_focus: aiConfig.strategic_focus,
        personal_info: aiConfig.personal_info,
        language: aiConfig.language || 'pt-PT', // Enforce language
        tone: aiConfig.tone
      }
    };

    // 3. Stream from AI Service
    let fullText = "";
    const stream = aiService.generateStream(text, generateOptions);

    for await (const chunk of stream) {
      fullText += chunk;
      yield chunk;
    }

    // 4. Persist Completion
    await supabase.from('chat_history').insert({
      session_id: sessionId,
      tenant_id: options.tenant_id,
      message: { role: 'assistant', content: fullText }
    });
  },

  // ===========================================================================
  // INBOX LOGIC
  // ===========================================================================

  async getInboxConversations() {
    const { data, error } = await supabase
      .from('conversations')
      .select(`id, platform, status, last_message_at, contacts ( name, identifiers )`)
      .neq('platform', 'NEXUS')
      .order('last_message_at', { ascending: false });

    if (error) return [];
    
    return data.map((c: any) => ({
      id: c.id,
      name: c.contacts?.name || 'Unknown',
      platform: c.platform,
      time: new Date(c.last_message_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'}),
      status: c.status,
      msg: 'Click to view thread',
      company: 'External'
    }));
  },

  async getInboxMessages(conversationId: string) {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });
    
    return error ? [] : (data || []);
  },

  async sendInboxMessage(conversationId: string, text: string, options: { actor_id: string }) {
    const { error } = await supabase
      .from('messages')
      .insert({
        conversation_id: conversationId,
        role: 'user',
        content: text,
        message_type: 'TEXT'
      });
    
    if (!error) {
      await supabase
        .from('conversations')
        .update({ last_message_at: new Date().toISOString(), status: 'open' })
        .eq('id', conversationId);
    }
    
    return !error;
  },

  async generateInboxDraft(conversationId: string) {
    try {
      // Note: This relies on global tenant config for now as we don't have tenant_id in arguments easily without refactor
      // For deeper integration, pass user context here too.
      const conversationRes = await supabase.from('conversations').select('contacts(name, private_notes), tenant_id').eq('id', conversationId).single();
      const tenantId = conversationRes.data?.tenant_id;
      
      const [aiConfig, messages] = await Promise.all([
        tenantId ? getTenantConfig(tenantId) : Promise.resolve({}),
        this.getInboxMessages(conversationId)
      ]);

      const config = aiConfig as any;

      const contact = conversationRes.data?.contacts || { name: 'Customer', private_notes: '' };
      const msgs = messages || [];
      const thread = msgs.map((m: any) => `${m.role}: ${m.content}`).join('\n');

      const prompt = `
        Draft a reply for customer support.
        Context: ${thread}
        Entity: ${contact.name} (${contact.private_notes || ''})
      `;

      // Use AI Service for draft (Fast model)
      const response = await aiService.generate(prompt, {
        model: MODELS.FLASH,
        provider: 'gemini', // Force cheaper model for drafts
        context: {
          company_info: config.company_info,
          tone: config.tone,
          language: config.language || 'pt-PT'
        }
      });
      
      return response.text || "Draft failed.";
    } catch (e) {
      console.error("Draft Gen Error", e);
      return "Draft failed.";
    }
  },

  async queryLogisticsLocation(query: string, location?: any) {
    return { text: "Map features require specific tool implementation in the new architecture." };
  }
};
