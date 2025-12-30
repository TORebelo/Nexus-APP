
import Anthropic from '@anthropic-ai/sdk';
import { AIGenerateOptions, AIResponse, AIProvider } from '../types';

export class AnthropicProvider implements AIProvider {
  name = 'anthropic' as const;
  private client: Anthropic | null = null;

  constructor() {
    if (process.env.ANTHROPIC_API_KEY) {
      this.client = new Anthropic({ 
        apiKey: process.env.ANTHROPIC_API_KEY,
        // In a real browser app, this should be proxied to avoid exposing keys
        // dangerouslyAllowBrowser: true 
      });
    }
  }

  async isAvailable(): Promise<boolean> {
    return !!this.client;
  }

  async generate(prompt: string, options: AIGenerateOptions): Promise<AIResponse> {
    if (!this.client) throw new Error("Anthropic not configured");

    const model = options.model || 'claude-3-5-sonnet-latest';
    
    const messages: any[] = [];
    
    if (options.history) {
      messages.push(...options.history.map(h => ({
        role: h.role === 'user' ? 'user' : 'assistant',
        content: h.content
      })));
    }
    
    messages.push({ role: 'user', content: prompt });

    const response = await this.client.messages.create({
      model,
      messages,
      system: options.systemPrompt,
      max_tokens: options.maxTokens || 1024,
      temperature: options.temperature,
    });

    // Handle ContentBlock
    const text = response.content[0].type === 'text' ? response.content[0].text : '';

    return {
      text,
      provider: 'anthropic',
      model,
      tokens: {
        prompt: response.usage.input_tokens,
        completion: response.usage.output_tokens,
        total: response.usage.input_tokens + response.usage.output_tokens
      },
      cost: this.estimateCost(response.usage.input_tokens + response.usage.output_tokens, model)
    };
  }

  async* generateStream(prompt: string, options: AIGenerateOptions): AsyncIterable<string> {
    if (!this.client) throw new Error("Anthropic not configured");
    // Placeholder: Anthropic streaming implementation requires complex handling of event streams
    // For now, we fallback to non-streaming or throw
    const res = await this.generate(prompt, options);
    yield res.text; 
  }

  private estimateCost(tokens: number, model: string): number {
    return (tokens / 1_000_000) * 3.00;
  }
}
