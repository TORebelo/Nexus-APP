
import { GoogleGenAI } from "@google/genai";
import { AIGenerateOptions, AIResponse, AIProvider } from '../types';

export class GeminiProvider implements AIProvider {
  name = 'gemini' as const;
  private client: GoogleGenAI;

  constructor() {
    this.client = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async isAvailable(): Promise<boolean> {
    return !!process.env.API_KEY;
  }

  async generate(prompt: string, options: AIGenerateOptions): Promise<AIResponse> {
    const model = options.model || 'gemini-3-pro-preview';
    
    // Build config
    const config: any = {
      systemInstruction: options.systemPrompt,
      temperature: options.temperature
    };

    // Build history
    const history = options.history?.map(h => ({
      role: h.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: h.content }]
    })) || [];

    // Generate
    const chat = this.client.chats.create({ model, config, history });
    const result = await chat.sendMessage({ message: prompt });

    return {
      text: result.text || '',
      provider: 'gemini',
      model,
      tokens: {
        prompt: result.usageMetadata?.promptTokenCount || 0,
        completion: result.usageMetadata?.candidatesTokenCount || 0,
        total: result.usageMetadata?.totalTokenCount || 0
      },
      cost: this.estimateCost(result.usageMetadata?.totalTokenCount || 0, model)
    };
  }

  async* generateStream(prompt: string, options: AIGenerateOptions): AsyncIterable<string> {
    const model = options.model || 'gemini-3-flash-preview';
    
    const config: any = {
      systemInstruction: options.systemPrompt,
      temperature: options.temperature
    };

    const history = options.history?.map(h => ({
      role: h.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: h.content }]
    })) || [];

    const chat = this.client.chats.create({ model, config, history });
    const result = await chat.sendMessageStream({ message: prompt });

    for await (const chunk of result) {
      yield chunk.text || '';
    }
  }

  private estimateCost(tokens: number, model: string): number {
    // Approximate public pricing (Input/Output blended for simplicity)
    const pricePerMillion = model.includes('flash') ? 0.10 : 1.25; 
    return (tokens / 1_000_000) * pricePerMillion;
  }
}
