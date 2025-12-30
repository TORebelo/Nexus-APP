
export type AIProviderName = 'gemini' | 'openai' | 'anthropic' | 'local';

export interface AIMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  metadata?: {
    tokens?: number;
    model?: string;
    finish_reason?: string;
  };
}

export interface AIGenerateOptions {
  model?: string;                    // Specific model (e.g., "gpt-4", "gemini-3-pro")
  provider?: AIProviderName;         // Force provider
  temperature?: number;
  maxTokens?: number;
  systemPrompt?: string;
  history?: AIMessage[];
  context?: {                        // Auto-injected tenant context
    company_info?: string;
    strategic_focus?: string;
    personal_info?: string;
    entity_notes?: string;
    language?: string;               // New: Enforce response language
    tone?: string;                   // New: Enforce communication tone
  };
  stream?: boolean;
}

export interface AIResponse {
  text: string;
  provider: AIProviderName;
  model: string;
  tokens: {
    prompt: number;
    completion: number;
    total: number;
  };
  cost?: number;                     // Estimated cost in EUR
  metadata?: any;
}

export interface AIProvider {
  name: AIProviderName;
  isAvailable(): Promise<boolean>;
  generate(prompt: string, options: AIGenerateOptions): Promise<AIResponse>;
  generateStream(prompt: string, options: AIGenerateOptions): AsyncIterable<string>;
}
