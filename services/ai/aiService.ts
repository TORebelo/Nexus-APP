
import { GeminiProvider } from './providers/gemini';
import { OpenAIProvider } from './providers/openai';
import { AnthropicProvider } from './providers/anthropic';
import { AIGenerateOptions, AIResponse, AIProvider, AIProviderName } from './types';
import { supabase } from '../../lib/supabase';

class AIService {
  private providers: Map<string, AIProvider> = new Map();
  private defaultProvider: string = 'gemini';

  constructor() {
    // Register providers
    this.providers.set('gemini', new GeminiProvider());
    this.providers.set('openai', new OpenAIProvider());
    this.providers.set('anthropic', new AnthropicProvider());
  }

  /**
   * Intelligent model routing based on task type, cost, and availability
   */
  private async selectProvider(options: AIGenerateOptions): Promise<AIProvider> {
    // 1. If provider specified, use it
    if (options.provider && this.providers.has(options.provider)) {
      const p = this.providers.get(options.provider)!;
      if (await p.isAvailable()) return p;
    }

    // 2. Get tenant preferences (from ai_config)
    try {
      const { data: tenantData } = await supabase
        .from('tenants')
        .select('ai_config')
        .maybeSingle(); // Use maybeSingle to avoid 406 errors if multiple or none
      
      const preferredProvider = tenantData?.ai_config?.preferred_provider;
      if (preferredProvider && this.providers.has(preferredProvider)) {
        const provider = this.providers.get(preferredProvider)!;
        if (await provider.isAvailable()) {
          return provider;
        }
      }
    } catch (e) {
      // Fallback
    }

    // 3. Fallback to default
    return this.providers.get(this.defaultProvider)!;
  }

  /**
   * Generate AI response (unified interface)
   */
  async generate(prompt: string, options: AIGenerateOptions = {}): Promise<AIResponse> {
    const provider = await this.selectProvider(options);
    
    // Auto-inject context if available
    if (options.context) {
      const contextPrompt = this.buildContextPrompt(options.context);
      if (options.systemPrompt) {
        options.systemPrompt += `\n\n${contextPrompt}`;
      } else {
        options.systemPrompt = contextPrompt;
      }
    }

    // Generate
    const response = await provider.generate(prompt, options);

    // Log usage (audit)
    await this.logUsage(response);

    return response;
  }

  /**
   * Generate with streaming (for real-time UX)
   */
  async* generateStream(prompt: string, options: AIGenerateOptions = {}): AsyncIterable<string> {
    const provider = await this.selectProvider(options);
    
    if (options.context) {
      const contextPrompt = this.buildContextPrompt(options.context);
      if (options.systemPrompt) {
        options.systemPrompt += `\n\n${contextPrompt}`;
      } else {
        options.systemPrompt = contextPrompt;
      }
    }

    yield* provider.generateStream(prompt, options);
  }

  /**
   * Ensemble: ask multiple models and compare (for critical decisions)
   */
  async generateEnsemble(
    prompt: string, 
    providers: AIProviderName[], 
    options: AIGenerateOptions = {}
  ): Promise<AIResponse[]> {
    const responses = await Promise.all(
      providers.map(p => {
        const provider = this.providers.get(p);
        return provider && provider.isAvailable() ? provider.generate(prompt, options) : null;
      })
    );

    return responses.filter(r => r !== null) as AIResponse[];
  }

  /**
   * Build context injection prompt
   */
  private buildContextPrompt(context: NonNullable<AIGenerateOptions['context']>): string {
    const parts: string[] = [];
    
    // --- CRITICAL CONFIGURATION ---
    if (context.language) {
      parts.push(`### LANGUAGE REQUIREMENT\n**IMPORTANT**: You must respond in **${context.language}**.\nIf the query is in another language, translate your strategic advice to ${context.language} unless explicitly asked otherwise.`);
    }
    
    if (context.tone) {
      parts.push(`Communication Tone: ${context.tone}`);
    }

    // --- STRATEGIC CONTEXT ---
    if (context.company_info) {
      parts.push(`Company Profile: ${context.company_info}`);
    }
    if (context.strategic_focus) {
      parts.push(`Strategic Priority: ${context.strategic_focus}`);
    }
    if (context.personal_info) {
      parts.push(`User Context: ${context.personal_info}`);
    }
    if (context.entity_notes) {
      parts.push(`Entity Specific Context: ${context.entity_notes}`);
    }

    return parts.length > 0 
      ? `## KNOWLEDGE GRAPH (INTERNAL DATA)\nThe following is the ACTIVE configuration and context for the user's entity. If the user asks about their focus, company, or settings, use this data as the source of truth.\n\n${parts.join('\n')}`
      : '';
  }

  /**
   * Log AI usage for billing/analytics
   */
  private async logUsage(response: AIResponse) {
    try {
      // Intentionally omitting 'await' to not block the UI response
      supabase.from('audit_logs').insert({
        action: 'AI_GENERATION',
        details: {
          provider: response.provider,
          model: response.model,
          tokens: response.tokens.total,
          cost: response.cost,
          timestamp: new Date().toISOString()
        }
      }).then(() => {});
    } catch (e) {
      console.warn('Failed to log AI usage:', e);
    }
  }
}

export const aiService = new AIService();
