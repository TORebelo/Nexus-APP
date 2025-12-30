
import OpenAI from 'openai';
import { AIGenerateOptions, AIResponse, AIProvider } from '../types';

export class OpenAIProvider implements AIProvider {
  name = 'openai' as const;
  private client: OpenAI | null = null;

  constructor() {
    if (process.env.OPENAI_API_KEY) {
      this.client = new OpenAI({ 
        apiKey: process.env.OPENAI_API_KEY, 
        dangerouslyAllowBrowser: true 
      });
    }
  }

  async isAvailable(): Promise<boolean> {
    return !!this.client;
  }

  async generate(prompt: string, options: AIGenerateOptions): Promise<AIResponse> {
    if (!this.client) throw new Error("OpenAI not configured");

    const model = options.model || 'gpt-4o';
    
    const messages: any[] = [];
    
    if (options.systemPrompt) {
      messages.push({ role: 'system', content: options.systemPrompt });
    }
    
    if (options.history) {
      messages.push(...options.history.map(h => ({
        role: h.role,
        content: h.content
      })));
    }
    
    messages.push({ role: 'user', content: prompt });

    const response = await this.client.chat.completions.create({
      model,
      messages,
      temperature: options.temperature,
      max_tokens: options.maxTokens
    });

    const text = response.choices[0].message.content || '';
    
    return {
      text,
      provider: 'openai',
      model,
      tokens: {
        prompt: response.usage?.prompt_tokens || 0,
        completion: response.usage?.completion_tokens || 0,
        total: response.usage?.total_tokens || 0
      },
      cost: this.estimateCost(response.usage?.total_tokens || 0, model)
    };
  }

  async* generateStream(prompt: string, options: AIGenerateOptions): AsyncIterable<string> {
    if (!this.client) throw new Error("OpenAI not configured");

    const model = options.model || 'gpt-4o-mini';
    
    const messages: any[] = [];
    if (options.systemPrompt) {
      messages.push({ role: 'system', content: options.systemPrompt });
    }
    if (options.history) {
      messages.push(...options.history);
    }
    messages.push({ role: 'user', content: prompt });

    const stream = await this.client.chat.completions.create({
      model,
      messages,
      stream: true
    });

    for await (const chunk of stream) {
      yield chunk.choices[0]?.delta?.content || '';
    }
  }

  private estimateCost(tokens: number, model: string): number {
    const pricePerMillion = model.includes('gpt-4') ? 5.00 : 0.15;
    return (tokens / 1_000_000) * pricePerMillion;
  }
}
